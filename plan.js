/* «Весь план» и «Маршруты»: громкие полосы самой первой версии (ekrany/SecPlan.html, SecRoutes.html), выбор пользователя 31.12.2026.
   Узкие заглавные буквы во всю ширину, у каждой полосы своя краска, краски в plan.css. Книги «Предмет» лежат в Git, 8620e253.
   Меры в точках экрана шириной 390. hran, esc, skl, D, kan, dan, nr в других файлах */
const imya=r=>{const m=r.name.match(/^(\S+) (.+)$/);return `<b>${m[1]}</b> <small>${m[2]}</small>`};
const vp=(r,kl='')=>`<span class="vp ${kl}">${imya(r)}</span>`;
const mera=t=>{kan.font='900 100px "Sofia Sans Extra Condensed","Arial Narrow",sans-serif'; const m=kan.measureText(t); return {l:m.actualBoundingBoxLeft,w:m.actualBoundingBoxLeft+m.actualBoundingBoxRight,z:kan.measureText('Н').actualBoundingBoxAscent}};
const slova1=(T,x,y,kx,ky)=>`<text font-size="100" transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${kx.toFixed(4)} ${ky.toFixed(4)})">${esc(T)}</text>`;
const holst=(h,v)=>`<svg viewBox="0 0 390 ${h.toFixed(1)}" preserveAspectRatio="none" aria-hidden="true">${v}</svg>`;
const KRPL=['roz cher','gol kras','cher zhel','zhel cher','zel bel','krem kras','oran cher','bel cher','ser cher','kras bel','gol cher'], kr=x=>{const [f,b]=x.split(' ');return `f-${f} b-${b}`};
const plan=()=>`<div class="polosy">${D.razdely.map((r,i)=>{
  const T=r.name.toUpperCase(), m=mera(T), k=362/m.w, z=m.z*k*1.35, h=z+23.6; // буквы вытянуты вверх в 1,35 раза, как в первой версии
  return `<a class="po ${kr(KRPL[i])}" href="#razdel-${r.n}" aria-label="${r.name}" style="--h:${(h/3.9).toFixed(2)}">${holst(h,slova1(T,14+m.l*k,11.6+z,k,k*1.35))}</a>`}).join('')}</div>`;

/* Маршруты. У сквозных нитей слово показывает свой смысл: порог это ступенька, свет и тень делят полосу пополам, время уходит */
const tx=(t,x,y,w,fs,sy,kl='')=>`<text${kl&&` class="${kl}"`} transform="translate(${x} ${y}) scale(1 ${sy})" textLength="${w}" lengthAdjust="spacingAndGlyphs" font-size="${fs}">${t}</text>`;
const pol=(x,v)=>`<svg x="${x}" y="0" width="195" height="108.5" viewBox="${x} 0 195 108.5" style="inset:auto;width:195px;height:108.5px;overflow:hidden">${v}</svg>`;
const NITI={
  'n-1':['krem cher',tx('ПАУЗА',14,92,190,84,1.36),'<i style="left:70.4cqw;top:16.9cqw">и тишина</i>'],
  'n-2':['svro kras','<path class="ch" d="M0 109V94H150V62H390V109Z"/>'+tx('ПО',16,94,124,92,1.22)+tx('РОГ',164,62,210,92,.84,'ch'),''],
  'n-3':['zhel cher','<rect class="ch" x="195" width="195" height="109"/>'+pol(0,tx('СВЕТ И ТЕНЬ',14,91,362,87,1.32))+pol(195,tx('СВЕТ И ТЕНЬ',14,91,362,87,1.32,'fo')),''],
  'n-4':['gol kras',tx('МАСКА',14,90,142,57,1.9)+tx('ЛИЦО',252,90,124,57,1.9),'<img src="img/maska.webp" alt="" style="left:41cqw;top:-4.1cqw;width:22.6cqw;height:37.2cqw;filter:drop-shadow(0 6px 8px rgb(16 40 60/.45))">'],
  'n-5':['oran cher',tx('ПРЕДМЕТ',14,86,252,79,1.3),'<img src="img/bashmaki.webp" alt="" style="left:70.8cqw;top:-1.5cqw;width:27.2cqw;height:32cqw;transform:rotate(6deg)">'],
  'n-6':['zel bel',[['В',14,92,1.32],['Р',113,76,1.06],['Е',196,66,.84],['М',269,62,.64],['Я',338,44,.46]].map(([b,x,w,s])=>tx(b,x,98,w,100,s)).join(''),'']};
const KRMR={'c-japan':'kras bel','c-japan2':'cher zhel','c-russia':'gol kras','c-antiquity':'ser cher','k-1':'zhel cher','k-2':'svro cher','k-3':'zel bel','k-4':'oran cher','history-japan':'gol cher','p-loss':'cher bel'};
const MR=Object.fromEntries(MARSHRUTY.map(m=>[m.id,m])), imyaM=m=>m.n.replace(/^Под проект: (.)/,(_,b)=>b.toUpperCase());
function polM(m){ // полоса маршрута: [краски, рисунок, высота]
  if(NITI[m.id]){const [k,v,e]=NITI[m.id];return [k,holst(108.5,v)+e,108.5]}
  const n=imyaM(m), g=n.match(/^(.+?)(?:: | · )(.+)$/)||(/^(Ритм|Мизансцена) /.test(n)&&n.match(/^(\S+) (.+)$/)), T=(g?g[1]:n).toUpperCase(), M=mera(T), est=g?g[2]:'';
  let ky=58/M.z, kx=est?ky/1.22:Math.min(362/M.w,ky*1.5), niz=est&&M.w*kx>258; if(niz||M.w*kx>362){kx=362/M.w;ky=Math.min(ky,kx*1.45)}
  const z=M.z*ky, h=niz?z+50:z+26; // длинное слово во всю ширину, остаток под ним
  return [KRMR[m.id],holst(h,slova1(T,14+M.l*kx,13+z,kx,ky))+(est?`<i class="${niz?'pod':'sb'}" style="${niz?'':`left:${((14+M.w*kx+12)/3.9).toFixed(1)}cqw`}">${est}</i>`:''),h];
}
const VIDY=[['thread','По сквозным нитям'],['culture','По культуре'],['craft','По ремеслу'],['history','По истории искусства'],['project','Под проект']];
const polosaM=(m,t='a',at='')=>{const [k,v,h]=polM(m);return `<${t} class="po ${kr(k)}" ${at} aria-label="${esc(imyaM(m))}" style="height:${(h/3.9).toFixed(2)}cqw">${v}</${t}>`};
const marshruty=()=>`<div class="mar">${VIDY.map(([v,t],i)=>`<section>${i?`<h2>${t}</h2>`:`<h2 class="skr">${t}</h2>`}${MARSHRUTY.filter(m=>m.vid===v).map(m=>polosaM(m,'a',`href="#marshrut-${m.id}"`)).join('')}</section>`).join('')}</div>`;
/* Один маршрут: сверху его полоса, ниже остановки по порядку. Статья открывает обложку, остальные темы свою карточку */
function marshrut(id){
  const m=MR[id], s=$('#e-mar'); if(s.dataset.id===id)return; s.dataset.id=id;
  const st=m.st.filter(x=>x.o||x.j!=null), got=st.filter(x=>x.o).length, sub={}; for(const r of D.razdely)for(const u of r.sub)sub[u.n]=u;
  const gde=id=>{for(const n in sub){const j=sub[n].topics.findIndex(t=>PO_TEME[t.replace(/^✓ /,'')]===id);if(j>=0)return [n,j]}};
  const ryad=x=>{
    if(x.h)return `<li class="ser">${esc(x.h)}</li>`; if(x.z)return `<li class="fin"><small>В конце сравнить</small>${esc(x.z)}</li>`; if(x.j==null&&!x.o)return `<li class="net">${esc(x.t)}</li>`;
    const [p,j]=x.o?gde(x.o):[x.p,x.j], u=sub[p], q=dan(u,j), k=x.o?OBL[x.o].k:KRASKI[(j+ +p.split('.')[1])%8];
    return `<li><a class="os${x.o?' est':''}" ${x.o?`href="#oblozhka-${x.o}"`:`href="#razdel-${p.split('.')[0]}" data-p="${p}" data-j="${j}"`} aria-label="${esc(q.t)}${x.o?', можно читать':''}"><span class="os-t ${k}"><span class="ris${q.kl}">${q.d}</span></span><span class="os-i"><b>${esc(q.n)}</b><small>${esc(u.name.split(':')[0])}</small></span>${x.o?'<i>Читать</i>':''}</a></li>`};
  s.innerHTML=`<div class="verh"><a href="#marshruty">‹\u00a0Маршруты</a>${knProba}</div>${polosaM(m,'h1','tabindex="-1"')}
  <p class="mr-d">${st.length}\u00a0${skl(st.length,'статья','статьи','статей')}${got===st.length?', все можно читать':got?`, ${got} можно читать`:', пока все в плане'}.${m.d&&!/:$/.test(m.d)&&m.id!=='c-japan'?' '+esc(m.d):''}</p><ol class="mr">${m.st.map(ryad).join('')}</ol>`; s.scrollTop=0;
}
/* Имя раздела в шапке всегда в одну строку, длинное лучше в две, чем мелко */
function vpisat(){
  for(const e of $$('.rz .vp')){const p=e.parentElement; if(!p.offsetWidth)continue; e.style.fontSize=''; e.classList.remove('dv'); const c=getComputedStyle(p), w=p.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight); let k=w/e.offsetWidth;
    if(k<.88&&!e.matches('.vo')){e.classList.add('dv');k=w/e.offsetWidth}
    const f=parseFloat(getComputedStyle(e).fontSize);
    if(k<1||e.classList.contains('vo'))e.style.fontSize=Math.min(f*k*.99,+(e.dataset.max||200)).toFixed(2)+'px'}
}
