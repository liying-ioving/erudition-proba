'use strict';
const D=window.DANNYE, $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app'), nav=$('.nav'), sh=$('#sh'), foto=$('#foto');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const skl=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c;
const minut=n=>`${n}\u00a0${skl(n,'минута','минуты','минут')}`;
const tiho=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Записи остаются в этом браузере */
const zapas={}, KL='proba8-';
const hran={
  get(k,d){try{const v=localStorage.getItem(KL+k);return v===null?(k in zapas?zapas[k]:d):JSON.parse(v)}catch{return k in zapas?zapas[k]:d}},
  set(k,v){zapas[k]=v;try{localStorage.setItem(KL+k,JSON.stringify(v))}catch{}}
};

/* Тексты статей лежат в stati/ и загружаются, когда открыта обложка */
const STATI=window.STATI??={}, zagr={};
const gruz=id=>STATI[id]?Promise.resolve():zagr[id]??=new Promise((ok,net)=>{const q=document.createElement('script'); q.src=`stati/${id}.js`; q.onload=()=>STATI[id]?ok():net(); q.onerror=net; document.head.append(q)}).catch(e=>{delete zagr[id];throw e});

/* Обложки. Ключ совпадает с именем статьи. n слова имени, k краски, r раздел плана, iz снимок статьи, из которого сделана обложка.
   p вырезанный предмет: ug наклон, levo стоит у левого края, shir широкий, rost во весь рост от верха экрана, pravo у правого края, vetka от левого края, tush рисунок тушью, sh высота в шапке */
const VEER='M98 150L186.7 125.5L180.6 109.6Z M98 150L170.1 92.9L158.4 80.6Z M98 150L142.2 69.3L126.6 62.5Z M98 150L107.3 58.5L90.3 58.3Z M98 150L70.9 62.1L55.2 68.6Z M98 150L38.8 79.6L26.8 91.7Z M98 150L16.0 108.2L9.8 124.0Z';
const VEER2='M98 150L180.0 108.3L171.0 94.0Z M98 150L157.3 79.7L143.4 70.0Z M98 150L125.3 62.1L108.6 58.6Z M98 150L88.9 58.5L72.2 61.7Z M98 150L54.0 69.2L39.9 78.7Z M98 150L26.0 92.8L16.7 107.0Z';
const veer=`<svg viewBox="8 57 181 94" aria-hidden="true"><path d="${VEER}" fill="var(--b)"/><path d="${VEER2}" fill="var(--v2)"/></svg>`;
const maBukvy='<svg viewBox="6 0 184 146" preserveAspectRatio="none" aria-hidden="true"><text transform="translate(10 142) scale(1 2.1)" textLength="72" lengthAdjust="spacingAndGlyphs" font-size="80">М</text><text transform="translate(136 142) scale(1 2.1)" textLength="50" lengthAdjust="spacingAndGlyphs" font-size="80">а</text></svg>';
/* Кисётэнкэцу: четыре слога, четыре части рассказа. Третья, «поворот», повёрнута */
const kiBukvy='<svg viewBox="0 0 372 548" preserveAspectRatio="none" aria-hidden="true"><text transform="translate(0 116) scale(1 1.12)" textLength="190" lengthAdjust="spacingAndGlyphs" font-size="140">Ки</text><text transform="translate(0 246) scale(1 1.12)" textLength="190" lengthAdjust="spacingAndGlyphs" font-size="140">сё</text><text class="pov" transform="translate(150 398) rotate(-24) scale(1 1.12)" textLength="232" lengthAdjust="spacingAndGlyphs" font-size="140">тэн</text><text transform="translate(0 512) scale(1 1.12)" textLength="372" lengthAdjust="spacingAndGlyphs" font-size="140">кэцу</text></svg>';
const kiPlitka='<svg viewBox="0 0 360 158" aria-hidden="true"><text y="72" textLength="196" lengthAdjust="spacingAndGlyphs" font-size="92">Кисё</text><text class="pov" transform="translate(212 106) rotate(-19)" textLength="150" lengthAdjust="spacingAndGlyphs" font-size="92">тэн</text><text y="146" textLength="212" lengthAdjust="spacingAndGlyphs" font-size="92">кэцу</text></svg>';
const SVOYA={ma:maBukvy,rakugo:veer,kishotenketsu:kiBukvy}, bukvami=o=>o.svoya==='ma'||o.svoya==='kishotenketsu'; // имя уже нарисовано буквами
const OBL={
  omisoka:{n:['Омисока'],sy:1.14,k:'k-ma',r:8,pod:'Праздники и календарь',vop:'Почему никто не протянул руку за своим золотом?',iz:'om-koban',
    p:{src:'img/koban.webp',w:626,h:1146,ug:-15,alt:'Золотой кобан, овальная монета с рядами насечек'},t:{w:35,x:32.5,y:3.5,ug:-77}},
  haiku:{n:['Хайку','и киго'],odna:'Хайку и киго',sy:1,k:'k-vabi',r:4,pod:'Поэзия малых форм',vop:'Почему из множества слов времени года поэт выбрал это?',iz:'ha-hurma',
    p:{src:'img/hurma.webp',w:870,h:1476,levo:1,alt:'Две фигуры тянутся через красную изгородь к ветке с хурмой. Гравюра Судзуки Харунобу'},t:{w:62,x:0,y:9}},
  noh:{n:['Театр Но'],sy:1,k:'k-no',r:2,pod:'Маска, ритуал и условность',vop:'Показать на сцене призрак или хватит его голоса?',kr:'<a href="https://commons.wikimedia.org/wiki/File:Zo%27onna_Noh_Mask,_Edo_period,_18th_century,_wood_with_polychromy_-_Tokyo_National_Museum_-_DSC06166.JPG">Daderot · CC0 · Wikimedia Commons</a>',
    p:{src:'img/maska.webp',w:610,h:1000,alt:'Маска театра Но дзо-онна'},t:{w:30.5,x:9.75,y:9.8}},
  bashmaki:{n:['Башмаки'],sy:1.12,k:'k-bash',r:5,pod:'Натюрморт и вещь',vop:'Как предмет рассказывает о\u00a0человеке?',
    p:{src:'img/bashmaki.webp',w:1048,h:1240,shir:1,alt:'Пара старых башмаков с жёлтыми шнурками. Винсент Ван Гог, 1888 год'}},
  ma:{n:['Ма'],k:'k-ma',r:9,pod:'Эстетика Востока',vop:'Почему реплика звучит сильнее, если перед ней промолчать?',svoya:'ma'},
  yugen:{n:['Югэн'],sy:1,k:'k-yug',r:9,pod:'Эстетика Востока',vop:'Где граница между тайной и туманом?',kr:'<a href="https://commons.wikimedia.org/wiki/File:Hasegawa_Tohaku,_Pine_Trees_-_low_resolution.jpg">Хасэгава Тохаку · общественное достояние · Wikimedia Commons</a>',kart:{src:'img/sosny.jpg',alt:'Сосны в тумане. Хасэгава Тохаку'}},
  'wabi-sabi':{n:['Ваби-саби'],sy:1.2,k:'k-vabi',r:9,pod:'Эстетика Востока',vop:'Почему Дзюко возмутился, когда новички поставили на чай грубую посуду?',iz:'raku',
    p:{src:'img/chasha.webp',w:521,h:524,alt:'Чёрная чаша раку'},t:{w:28,x:11,y:13.8}},
  hokusai:{n:['Хокусай'],sy:1.1,k:'k-hok',r:5,pod:'Серия и точка зрения',vop:'Зачем рисовать одну и ту же гору столько раз?',iz:'wave',kart:{src:'img/volna.jpg',alt:'Кацусика Хокусай, «Большая волна в Канагаве»'}},
  rakugo:{n:['Ракуго'],sy:1.1,k:'k-rak',r:2,pod:'Рассказчик и устная традиция',vop:'Как один человек без декораций заставляет зал увидеть ночную улицу и призрака?',svoya:'rakugo'},
  'mono-no-aware':{n:['Моно-но','аварэ'],odna:'Моно-но аварэ',sy:1,k:'k-ma',r:9,pod:'Эстетика Востока',vop:'Почему Мурасаки больно видеть радость Гэндзи?',iz:'hagi',
    p:{src:'img/hagi.webp',w:1000,h:752,vetka:1,sh:54,alt:'Цветущая ветка хаги'},t:{w:39,x:0,y:16.5}},
  chado:{n:['Чайная','церемония'],odna:'Чайная церемония',sy:1,k:'k-no',r:8,pod:'Пути (до)',vop:'Почему простое действие иногда говорит больше любой реплики?',iz:'hanaire',
    p:{src:'img/vaza.webp',w:553,h:1188,nah:.12,alt:'Бамбуковая ваза с белой камелией'},t:{w:20.4,x:72,y:1.2,pr:32}},
  'sumi-e':{n:['Суми-э'],sy:1.1,k:'k-muz',r:5,pod:'Пустота и линия: тушь',vop:'Как одной чёрной краской показать туман, глубину и скорость?',iz:'daruma',
    p:{src:'img/daruma.webp',w:1000,h:1559,pravo:1,tush:1,sh:60,alt:'Дарума, рисунок тушью. Хакуин Экаку'},t:{w:36,x:14,y:8}},
  'jo-ha-kyu':{n:['Дзё-ха-кю'],sy:1.3,k:'k-muz',r:3,pod:'Другие архитектуры сюжета',vop:'Почему сцена, которая с первой секунды идёт на пике, утомляет быстрее?',iz:'archer',
    p:{src:'img/luchnik.webp',w:813,h:1358,rost:1,alt:'Лучник натянул лук до предела. Раскрашенная фотография Раймунда фон Штильфрида'},t:{w:40,x:5,y:-1}},
  kishotenketsu:{n:['Кисётэнкэцу'],sy:1,k:'k-bash',r:3,pod:'Другие архитектуры сюжета',vop:'Может ли история двигаться не столкновением, а поворотом в сторону?',svoya:'kishotenketsu'}
};
/* «Можно читать»: только написанные статьи, 1 широкая плитка */
const PLITKI=[['omisoka',1],['noh'],['sumi-e'],['haiku',1],['ma'],['yugen'],['hokusai',1],['jo-ha-kyu'],['mono-no-aware'],['chado',1],['wabi-sabi'],['rakugo'],['kishotenketsu',1]];
const PO_TEME={'Омисока':'omisoka','Хайку и киго':'haiku','Театр Но':'noh','Ван Гог: «Башмаки»':'bashmaki','Ма':'ma','Югэн':'yugen','Ваби-саби':'wabi-sabi','Хокусай':'hokusai','Ракуго':'rakugo','Моно-но аварэ':'mono-no-aware','Чайная церемония':'chado','Суми-э':'sumi-e','Дзё-ха-кю':'jo-ha-kyu','Кисётэнкэцу':'kishotenketsu'};

/* Слово во всю ширину: рамка рисунка снимается с самих букв */
const kan=document.createElement('canvas').getContext('2d');
function risuy(el,sy){
  const t=el.dataset.w; kan.font='900 200px "Playfair Display",Didot,Georgia,serif';
  const m=kan.measureText(t), l=m.actualBoundingBoxLeft, w=l+m.actualBoundingBoxRight, a=m.actualBoundingBoxAscent*sy, h=a+m.actualBoundingBoxDescent*sy;
  el.innerHTML=`<svg viewBox="${-l} ${-a} ${w} ${h}" aria-hidden="true"><text transform="scale(1 ${sy})">${esc(t)}</text></svg>`;
  return h/w;
}
const slovo=t=>`<span class="w" data-w="${esc(t)}"></span>`;
const knProba='<button type="button" data-d="proba">Проба</button>';
const polzunki='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.5h9M18 7.5h3M3 16.5h3M12 16.5h9" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="15" cy="7.5" r="2.8" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="9" cy="16.5" r="2.8" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>';

function oblozhka(s,id,doma){
  const o=OBL[id], a=D.stati[id]; s.dataset.id=id; if(a)gruz(id).catch(()=>{}); s.className=`ekran obl ${o.k}${s.classList.contains('on')?' on':''}`;
  s.innerHTML=`<div class="fon"></div><div class="verh">${doma?'<span>31 декабря</span>':'<a href="#biblioteka">‹\u00a0Библиотека</a>'}${knProba}</div>
  <h1 class="imya" tabindex="-1" aria-label="${o.n.join(' ')}">${bukvami(o)?'':o.n.map(slovo).join('')}</h1>
  ${o.p?`<img class="pred${o.p.tush?' tush':''}" src="${o.p.src}" alt="${esc(o.p.alt)}">`:''}${o.kart?`<div class="kart"><img src="${o.kart.src}" alt="${esc(o.kart.alt)}"></div>`:''}${o.svoya?`<div class="svoya">${SVOYA[o.svoya]}</div>`:''}
  <div class="hrup"></div>
  <div class="niz"><p class="vopros${o.vop.length>52?' dl':''}">${nr(o.vop)}</p>${a?`<a class="krug" href="#${id}">Читать<br>${minut(a.read)}</a>`:'<p class="netu">Этой статьи в\u00a0пробе нет</p>'}</div>
  <div class="ssylki">${doma?'<a href="#muzyka"><span>Болеро, Равель</span></a>':`<a href="#razdel-${o.r}"><span>${o.pod}</span></a>`}<button type="button" data-d="mysl">Записать мысль</button></div>`;
  raskl(s);
}
/* Предмет занимает всё место между буквами и вопросом, на низком экране он меньше */
function raskl(s){
  const o=OBL[s.dataset.id]; if(!o)return;
  const W=s.clientWidth, H=s.clientHeight-58, im=$('.imya',s), ws=$$('.w',im), sir=W-18;
  let nizBukv=im.offsetTop, posl=0;
  if(ws.length){
    const dolya=H*(ws.length>1?.35:.185), kk=ws.map(w=>risuy(w,o.sy)), h=kk.reduce((v,k)=>v+k*sir+6,0), z=Math.min(1,dolya/h), sy=Math.max(.76,z);
    im.style.width=sir*Math.min(1,z/sy)+'px';
    if(sy<1)ws.forEach(w=>risuy(w,o.sy*sy));
    posl=ws.at(-1).offsetHeight; nizBukv=im.offsetTop+im.offsetHeight-6;
  }
  const niz=$('.niz',s).offsetTop, img=$('.pred',s), kart=$('.kart',s), sv=$('.svoya',s);
  if(img&&(o.p.rost||o.p.pravo||o.p.vetka)){
    const p=o.p; let k, x, y;
    if(p.rost){k=(niz-4)/p.h;y=0;x=p.w*k>W-12?-2:(W-p.w*k)/2} // лук уходит за верхний край экрана
    else if(p.pravo){const top=nizBukv-posl*.5;k=Math.min((niz+8-top)/p.h,W/p.w);x=W-p.w*k;y=niz+8-p.h*k}
    else{k=Math.min(W*1.16/p.w,(niz-nizBukv+posl*.4)/p.h);x=Math.min(0,W*.99-p.w*k);y=nizBukv-posl*.4+(niz-nizBukv+posl*.4-p.h*k)*.5}
    Object.assign(img.style,{width:p.w*k+'px',height:p.h*k+'px',left:x+'px',top:y+'px',transform:''});
  }else if(img){
    const p=o.p, u=(p.ug||0)*Math.PI/180, a=p.w/2, b=p.h/2, st=2.7; // рамка наклонённой монеты считается по овалу
    let bw=p.w, bh=p.h;
    if(u){bw=0;bh=0;for(let i=0;i<90;i++){const f=i*Math.PI/45,c=Math.cos(f),n=Math.sin(f),x=a*Math.sign(c)*Math.abs(c)**(2/st),y=b*Math.sign(n)*Math.abs(n)**(2/st);bw=Math.max(bw,2*Math.abs(x*Math.cos(u)-y*Math.sin(u)));bh=Math.max(bh,2*Math.abs(x*Math.sin(u)+y*Math.cos(u)))}}
    const top=nizBukv-posl*(p.nah??(p.levo?1.06:.44)), bot=niz+(p.ug?8:p.levo?-8:-4), k=Math.min((bot-top)/bh,(p.levo?W*.8:W-(p.shir?8:30))/bw), w=p.w*k, h=p.h*k;
    const cx=p.levo?w/2:W/2+(p.ug?W*.022:0), cy=top+bh*k/2+Math.max(0,bot-top-bh*k)*.4;
    Object.assign(img.style,{width:w+'px',height:h+'px',left:cx-w/2+'px',top:cy-h/2+'px',transform:p.ug?`rotate(${p.ug}deg)`:''});
  }
  if(kart){const t=nizBukv-posl*.5; Object.assign(kart.style,{top:t+'px',height:H-t+'px'}); kart.style.setProperty('--nz',((niz-t)/(H-t)*100).toFixed(1)+'%')}
  if(sv){
    if(bukvami(o))Object.assign(sv.style,{top:im.offsetTop+6+'px',height:niz-im.offsetTop-26+'px'});
    else{const h=Math.min((W-18)*94/181,niz-nizBukv-20);Object.assign(sv.style,{top:nizBukv+(niz-nizBukv-h)*.5+'px',height:h+'px'})}
  }
}

/* Статья целиком. Уроки новых статей: у картинки может быть второй снимок, круг с подсказкой или пустой лист для записи по памяти */
const golyy=t=>esc(t.replace(/<[^>]+>/g,''));
const snimok=(x,alt,j,vn='')=>`<div class="ram"${j?' hidden':''}><img src="images/${x.n}" alt="${esc(alt)}" width="${x.w}" height="${x.h}" data-foto>${vn}</div>`;
const abz=t=>{const i=t.indexOf('<blockquote'); return i<0?`<p>${t}</p>`:`<p>${t.slice(0,i)}</p>${t.slice(i)}`}; /* стихи в рамке стоят после абзаца, а не внутри него */
function urok(s,L,id){
  const im=s.imgs||[], kr=L.ring?`<i class="kolco" style="left:${L.ring[0]}%;top:${L.ring[1]}%;width:${L.ring[2]}%"></i>`:'', zap=hran.get('pamyat-'+id,'');
  return `<div class="urok"${L.memo?' data-list="1"':''}><p class="met">${L.k}</p><p class="vp">${s.q}</p>${im.length?`<figure>${im.map((x,j)=>snimok(x,L.alt?.[j]||x.c.replace(/<[^>]+>/g,''),j,kr)).join('')}${L.memo?`<textarea class="pole-t pam" hidden data-pam="${id}" aria-label="Что запомнилось?" placeholder="Что запомнилось? Можно записать здесь, можно на бумаге.">${esc(zap)}</textarea>`:im.map((x,j)=>`<figcaption${j?' hidden':''}>${x.c}</figcaption>`).join('')}</figure>`:''}${L.turn?`<button type="button" class="btn" data-d="povorot" data-a="${esc(L.turn[0])}" data-b="${esc(L.turn[1])}">${L.turn[0]}</button>`:''}${L.memo?`<p class="zapomn">${esc(zap)}</p>`:''}
  <details><summary>${L.open}</summary>${abz(s.a)}${L.memo?`<p class="kred">${im[0].c}</p>`:''}${im.length?`<p class="kred">${im.map(x=>x.cr).join(' · ')}</p>`:''}</details></div>`;
}
/* Остановки прежних статей: те же слова, что в приложении, когда статья открыта целиком */
const STL={predict:'прогноз',apply:'примените',link:'свяжите части',own:'своими словами',compare:'сравните',look:'сначала посмотрите',sort:'разложите'};
function ostanovka(s){
  const met=`<p class="met">Остановка${s.type?' · '+STL[s.type]:''}</p>`, vp=`<p class="vp">${s.q}</p>`, sp=v=>`<ul class="var">${v.join('')}</ul>`, ot=(z,t)=>`<details><summary>${z}</summary>${t}</details>`, ok=s.ok||[]; let t;
  if(s.cards)t=met+vp+sp(s.cards.map(c=>`<li>${c.t}</li>`))+ot('Показать ответы',sp(s.cards.map(c=>`<li><b>${c.a}.</b> ${c.fb}</li>`))+`<p>${s.a}</p>`);
  else if(s.imgs)t=met+s.imgs.map((x,i)=>`<figure><p class="met">Картина ${i+1}</p>${snimok(x,'Картина '+(i+1))}</figure>`).join('')+vp+ot('Подписи',s.imgs.map((x,i)=>`<p><b>Картина ${i+1}.</b> ${x.c}</p>`).join('')+(s.a?`<p>${s.a}</p>`:'')+`<p class="kred">${s.imgs.map(x=>x.cr).join(' · ')}</p>`);
  else{
    const fb=s.fb?sp(s.opts.map((o,j)=>s.fb[j]?`<li>${ok.length?`<b>${ok.includes(j)?'Да':'Нет'}:</b> `:''}${o} — ${s.fb[j]}</li>`:'')):'';
    t=met+vp+(s.opts.length?sp(s.opts.map(o=>`<li>${o}</li>`)):'')+(s.a||fb?ot('Показать ответ',fb+(s.a?`<p>${s.a}</p>`:'')):'');
  }
  return `<div class="urok">${t}</div>${s.dq?`<div class="urok"><p class="met">Вопрос посложнее · по желанию</p><p class="vp">${s.dq}</p>${s.da?ot('Подумайте, потом откройте разбор',`<p>${s.da}</p>`):''}</div>`:''}`;
}
/* Нить: как статья по частям отвечает на свой вопрос */
function nit(a,i){
  const moi=a.parts[i].th||[], do_=a.parts.slice(0,i).flatMap(p=>p.th||[]), vsego=a.parts.reduce((n,p)=>n+(p.th||[]).length,0); if(!moi.length)return '';
  return `<div class="nit"><p class="met">Ответ на вопрос статьи · ${do_.length+moi.length} из ${vsego}</p>${moi.map(x=>`<p>${x}</p>`).join('')}${do_.length?`<details><summary>Как мы к этому пришли</summary><ol>${do_.map(x=>`<li>${x}</li>`).join('')}</ol></details>`:''}</div>`;
}
/* Откуда взят предмет на обложке: подпись того же снимка в статье */
function naOblozhke(id,t){const o=OBL[id], i=o.iz?t.indexOf(`images/${o.iz}.`):-1, m=o.kr||(i<0?'':(t.slice(i).match(/<small>(.*?)<\/small>/s)||[])[1]); return m?`<p class="melk oblv">На обложке: ${m}</p>`:''}
const DLINA=[['short','Короче'],['ok','В самый раз'],['long','Длиннее']], INTER=[['meh','Мимо'],['fine','Нормально'],['wow','Зацепило']];
const vyb=(kl,sp,v)=>`<div class="vyb" data-kl="${kl}">${sp.map(([z,t])=>`<button type="button" data-z="${z}" aria-pressed="${String(v)===z}">${t}</button>`).join('')}</div>`;
const nitUrok=(a,p,id)=>!p.stop?'':a.lessons?urok(p.stop,a.lessons[a.parts.filter(x=>x.stop).indexOf(p)],id):ostanovka(p.stop);
function sdelat(id){
  const a=STATI[id], tekst=a.parts.map((p,i)=>p.h+nitUrok(a,p,id)+nit(a,i)).join(''), est=a.parts.some(p=>p.th?.length);
  const l=document.createElement('div'); l.className='list'; l.dataset.id=id; l.tabIndex=0; l.setAttribute('aria-label',`«${a.title}», страница прокручивается`);
  l.innerHTML=`<article class="bum"><div class="osn">${est||!/^\s*<h2/.test(tekst)?`<h2>${a.sub}</h2>`:''}${est?`<div class="urok"><p class="met">Вопрос статьи</p><p class="vp">${a.pre}</p></div>`:''}${tekst}${a.summary?'<h2>Итог</h2>'+a.summary:''}${a.take?`<div class="nit"><p class="met">Что взять режиссёру</p><p>${a.take}</p></div>`:''}</div>
  <div class="dop">${a.craft?(/^\s*<h2/.test(a.craft)?'':'<h2>Что из этого взять в своё ремесло</h2>')+a.craft:''}${a.master?`<h2>Слово мастеру</h2>${a.master}`:''}${a.tasks.length?`<h2>${a.tasks.length>1?'Задания':'Задание'}</h2><ul>${a.tasks.map(t=>`<li><b class="disp">${t.t}.</b> ${t.d}</li>`).join('')}</ul>`:''}${a.qs?.length?`<h2>Вопросы статьи</h2>${a.qs.map(q=>`<details><summary>${q.q}</summary><div><p>${q.p.join(' ')}</p></div></details>`).join('')}`:''}${a.margin?`<h2>На полях</h2>${a.margin}`:''}${a.more.length?`<h2>Куда копнуть дальше</h2><ul>${a.more.map(m=>`<li>${m}</li>`).join('')}</ul>`:''}
  <h2>Источники</h2><p class="melk" style="margin-top:10px">Номера в тексте тоже открывают источник.</p>${naOblozhke(id,tekst)}
  <details data-e="slovar"><summary>Словарь статьи: ${a.gloss.length}\u00a0${skl(a.gloss.length,'слово','слова','слов')}</summary><div><dl class="slv" style="margin:0">${a.gloss.map(g=>`<dt>${g.t}</dt><dd><span class="yap">${[g.kj,g.rd].filter(Boolean).join(', ')}</span><br>${g.d.join('<br>')}</dd>`).join('')}</dl></div></details>
  <details data-e="istochniki"><summary>Все источники: ${a.fn.length}</summary><div><ol class="srcs">${a.fn.map(f=>`<li>${f.h}</li>`).join('')}</ol></div></details>
  ${a.check?`<details data-e="proverka"><summary>Что не удалось проверить</summary><div>${a.check}</div></details>`:''}
  <h2><label for="note-${id}">Что меня тронуло</label></h2><textarea class="pole-t" id="note-${id}" data-zam="${id}" placeholder="Мысль, образ, идея">${esc(hran.get('note-'+id,''))}</textarea><p class="melk">Сохраняется само и остаётся только в этом браузере.</p>
  <h2>Как вам статья?</h2>${vyb('len-'+id,DLINA,hran.get('len-'+id,''))}${vyb('mood-'+id,INTER,hran.get('mood-'+id,''))}</div>
  <div class="konec"><button type="button" class="btn pol" data-d="nazad">К обложке</button><button type="button" class="btn" data-d="nachalo">В начало статьи</button></div></article>`;
  const hod_=document.createTreeWalker(l,NodeFilter.SHOW_TEXT); for(let x;x=hod_.nextNode();)if(x.data.includes(' '))x.data=x.data.replace(/(^|[\s(«„])([А-Яа-яЁё]{1,2}) (?=\S)/g,'$1$2\u00a0').replace(/(^|[\s(«„\u00a0])([А-Яа-яЁё]{1,2}) (?=\S)/g,'$1$2\u00a0');
  for(const i of $$('figure>img',l)){const r=document.createElement('div');r.className='ram';i.before(r);r.append(i);i.dataset.foto=''}
  for(const b of $$('.course>b:first-child',l))if(/^\s*Вывод курса[.:]/.test(b.nextSibling?.textContent||''))b.className='povtor'; // в прежних статьях метка иногда повторяется в самом тексте
  for(const s of $$('.fn',l)){s.setAttribute('role','button');s.tabIndex=0;s.setAttribute('aria-label','Источник '+s.textContent)}
  for(const s of $$('.term',l)){s.setAttribute('role','button');s.tabIndex=0}
  let zhdet=0; l.addEventListener('scroll',()=>{if(!zhdet)zhdet=requestAnimationFrame(()=>{zhdet=0;if(l.classList.contains('on'))hod(l)})},{passive:true});
  l.addEventListener('scrollend',()=>mesto(l)); 
  $('#e-stat').append(l); zagolovki(l); return l;
}
const listy={}, list=id=>listy[id]||=sdelat(id);
function zagolovki(l){ // длинное слово не рвётся, заголовок становится мельче
  for(const h of $$('.bum h2',l)){h.style.fontSize=''; const c=getComputedStyle(h), k=parseFloat(c.fontSize); kan.font=`900 ${k}px "Playfair Display",Didot,Georgia,serif`; const w=Math.max(...h.textContent.split(/[\s\u00a0]+|(?<=-)/).map(x=>kan.measureText(x).width)); if(w>h.clientWidth-2)h.style.fontSize=(k*(h.clientWidth-2)/w).toFixed(1)+'px'}
}
/* Красная линия растёт по мере чтения. Место, где остановились, запоминается */
function hod(l){
  const o=$('.osn',l), kon=o.offsetTop+o.offsetHeight-l.clientHeight*.9, d=Math.max(0,Math.min(1,l.scrollTop/kon));
  $('.linia').style.setProperty('--pr',d);
  clearTimeout(l.t); l.t=setTimeout(()=>mesto(l),500);
}
const bloki=l=>$$('.osn>*,.dop>*',l);
function mesto(l){
  if(l.hidden||!l.classList.contains('on'))return; const y=l.scrollTop+80, b=bloki(l); let i=b.findIndex(e=>e.offsetTop+e.offsetHeight>y); if(i<0)i=b.length-1;
  hran.set('mesto-'+l.dataset.id,l.scrollTop<40?null:[i,(y-b[i].offsetTop)/(b[i].offsetHeight||1)]);
}
function naMesto(l){const m=hran.get('mesto-'+l.dataset.id,null); if(!m)return; const e=bloki(l)[m[0]]; if(e)l.scrollTop=e.offsetTop+e.offsetHeight*m[1]-80}

/* Шапка статьи: те же буквы и тот же предмет, что на обложке, только маленькие */
function shapka(id){
  const o=OBL[id], s=$('#e-stat'), p=o.p, W=app.clientWidth, uz=W<=380;
  s.className=`ekran stat ${o.k}${s.classList.contains('on')?' on':''}`; s.dataset.id=id;
  const n=$('.nazad'), znk=p?`<img class="mal${p.tush?' tush':''}" src="${p.src}" alt="">`:o.kart?`<span class="mal kart"><img src="${o.kart.src}" alt=""></span>`:bukvami(o)?'':`<span class="mal svoya">${SVOYA[o.svoya]}</span>`;
  n.setAttribute('aria-label',`Назад к обложке «${o.n.join(' ')}»`); n.innerHTML=znk+o.n.map(slovo).join('');
  $('.ost').innerHTML=polzunki;
  const m=$$('.imya .w',$('.obl[data-id="'+id+'"]')||document), ws=$$('.w',n), sleva=znk?uz?62:68:18, mesto=$('.ost').offsetLeft-sleva-8-(ws.length-1)*7;
  ws.forEach((w,i)=>{const v=m[i]&&$('svg',m[i]); if(v)w.innerHTML=v.outerHTML; else risuy(w,(o.sy||1)*(bukvami(o)?1.15:1))});
  const vb=ws.map(w=>$('svg',w).viewBox.baseVal), kegl=Math.min(W<340?.104:W<380?.12:.13,mesto/vb.reduce((a,v)=>a+v.width,0));
  ws.forEach((w,i)=>{w.style.width=vb[i].width*kegl+'px'; w.style.marginTop=(kegl<.1?37:40)+vb[i].y*kegl+'px'}); n.style.paddingLeft=sleva+'px';
  if(p){const h=Math.min(p.sh||(p.levo?80:74),p.vetka?99:58*p.h/p.w), w=h*p.w/p.h; Object.assign($('.mal',n).style,{width:w+'px',height:h+'px',left:p.vetka?0:36-w/2+(p.levo?-6:0)+'px',top:(p.levo||p.sh?5:4)+'px',transform:p.ug?`rotate(${p.ug}deg)`:''})}
}

/* Переход: обложка сжимается в шапку статьи, 0,64 с */
const KR='cubic-bezier(.45,.05,.2,1)', PL='cubic-bezier(.2,.75,.15,1)';
async function pereliv(o,s,l,nazad){ // o обложка, s статья
  const A=app.getBoundingClientRect(), an=[], r=e=>{const q=e.getBoundingClientRect();return{x:q.left-A.left,y:q.top-A.top,w:q.width,h:q.height}};
  const dv=(e,a,b,duration=640,delay=0,easing=KR)=>an.push(e.animate(nazad?[b,a]:[a,b],{duration,delay,easing,fill:'both'}));
  o.classList.add('on'); s.classList.add('on'); l.classList.add('on');
  const n=$('.nazad',s), O=OBL[o.dataset.id], ug=O.p?.ug||0;
  dv($('.fon',o),{transform:'scaleY(1)'},{transform:`scaleY(${64/o.clientHeight})`});
  const v=$$('.w',n); $$('.imya .w',o).forEach((w,i)=>{const a=r(w),b=r(v[i]);dv(w,{transform:'translate(0,0) scale(1)'},{transform:`translate(${b.x-a.x}px,${b.y-a.y}px) scale(${b.w/a.w})`})});
  const p=$('.pred',o), q=$('.mal',n), f=$('.kart',o)||$('.svoya',o);
  if(!p&&f&&(O.kart||O.svoya==='kishotenketsu'))dv(f,{opacity:1},{opacity:0},260,nazad?380:0,'linear'); // картина и буквы в четыре строки просто гаснут
  else if(!p&&f){const a=r($('svg',f)), b=r(O.svoya==='ma'?v[0]:$('svg',q)); f.style.transformOrigin='0 0'; dv(f,{transform:'none'},{transform:`translate(${b.x-a.x}px,${b.y-a.y}px) scale(${b.w/a.w},${b.h/a.h})`})}
  if(p){const a=r(p), b=r(q); dv(p,{transform:`translate(0,0) rotate(${ug}deg) scale(1)`},{transform:`translate(${b.x+b.w/2-a.x-a.w/2}px,${b.y+b.h/2-a.y-a.h/2}px) rotate(${ug}deg) scale(${q.offsetHeight/p.offsetHeight})`})}
  for(const e of [...$$('.verh,.niz,.ssylki',o),nav])dv(e,{opacity:1},{opacity:0},150,nazad?490:0,'linear');
  dv(l,{opacity:0,transform:'translateY(46px)'},{opacity:1,transform:'none'},nazad?360:420,nazad?0:230,PL);
  $('.shapka',s).style.visibility='hidden'; nav.classList.remove('net');
  await Promise.all(an.map(x=>x.finished.catch(()=>{})));
  $('.shapka',s).style.visibility=''; 
  (nazad?s:o).classList.remove('on'); if(nazad)l.classList.remove('on'); else nav.classList.add('net');
  an.forEach(x=>x.cancel());
  if(!nazad)for(const e of [...$$('.ost,.linia',s),...O.p||O.svoya==='rakugo'?[]:O.svoya==='kishotenketsu'?$$('.nazad',s):$$('.mal',s)])e.animate([{opacity:0},{opacity:1}],{duration:200});
}
/* При «Уменьшении движения» обложка и статья тихо сменяют друг друга */
async function smena(o,s,l,nazad){
  if(!tiho())return pereliv(o,s,l,nazad);
  for(const e of [o,s,l])e.classList.add('on'); nav.classList.remove('net');
  const x=nav.animate([{opacity:nazad?0:1},{opacity:nazad?1:0}],{duration:280,fill:'both'}); await rastvor(nazad?s:o,nazad?o:s,280);
  (nazad?s:o).classList.remove('on'); if(nazad)l.classList.remove('on'); else nav.classList.add('net'); x.cancel();
}
async function rastvor(iz,v,ms=tiho()?280:190){ // тихая смена экрана
  v.style.zIndex=5; const x=v.animate([{opacity:0},{opacity:1}],{duration:ms,easing:'ease-out'});
  await x.finished.catch(()=>{}); v.style.zIndex='';
}

/* Карточка разрастается в обложку за те же 0,64 с, а по пути назад сжимается в неё же. Приём тот же, что в pereliv: фон, имя и предмет не сменяются, а переезжают.
   k плитка «Можно читать» (.pl), карточка в папке (.kt) или квадрат в маршруте (.os-t) */
const nayti=(s,id)=>{ // та самая карточка, если она сейчас на виду
  const g=app.getBoundingClientRect(), sh=$('.bh',s)?0:$('.nh',s)?.offsetHeight||0;
  for(const a of $$(`a[href="#oblozhka-${id}"]`,s)){const k=$('.os-t',a)||a, q=k.getBoundingClientRect(), x=Math.min(q.right,g.right)-Math.max(q.left,g.left), y=Math.min(q.bottom,g.bottom-58)-Math.max(q.top,g.top+sh); if(x>q.width*.45&&y>q.height*.4)return k}
};
async function raskryt(k,o,nazad){
  const A=app.getBoundingClientRect(), an=[], O=OBL[o.dataset.id], pl=k.matches('.pl'), W=o.clientWidth, H=o.clientHeight, w=k.offsetWidth, h=k.offsetHeight, vsego=640;
  const r=e=>{const q=e.getBoundingClientRect(), x=q.left-A.left, y=q.top-A.top;return{x,y,w:q.width,h:q.height,cx:x+q.width/2,cy:y+q.height/2}};
  const dv=(e,a,b,d=vsego,z=0,easing=KR)=>e&&an.push(e.animate(nazad?[b,a]:[a,b],{duration:d,delay:nazad?vsego-d-z:z,easing,fill:'both'}));
  const kr=(e,z=0,d=170)=>dv(e,{opacity:0},{opacity:1},d,z,'linear');
  const q=r(k), ug=parseFloat(k.style.getPropertyValue('--u'))||0, ck=getComputedStyle(k), rad=parseFloat(ck.borderTopLeftRadius)||0, fon=$('.fon',o);
  dv(fon,{transform:`translate(${q.cx}px,${q.cy}px) rotate(${ug}deg) translate(${-w/2}px,${-h/2}px) scale(${w/W},${h/H})`,backgroundColor:ck.backgroundColor,borderRadius:`${rad*W/w}px / ${rad*H/h}px`},
    {transform:`translate(${W/2}px,${H/2}px) rotate(0deg) translate(${-W/2}px,${-H/2}px) scale(1,1)`,backgroundColor:getComputedStyle(fon).backgroundColor,borderRadius:'0px / 0px'});
  if(!pl||O.kart||O.svoya==='kishotenketsu')kr(fon,0,120); // картинка на карточке другая, чем на обложке: одна проступает поверх другой
  if(pl)dv(o,{clipPath:`inset(${q.y}px ${W-q.x-q.w}px ${H-q.y-q.h}px ${q.x}px)`},{clipPath:'inset(0px 0px 0px 0px)'}); // предмет на плитке срезан её краем, пусть и растёт в том же окне
  // имя
  const ws=$$('.imya .w',o), kw=pl?$$('.w',k):[], T=kw[0]?.dataset.w||'';
  if(kw.length&&ws.length){let ot=0; ws.forEach((x,i)=>{
    const b=r(x), odno=kw.length<ws.length, a=r(kw[odno?0:i]); let ax=a.x, m=a.w/b.w, ay=a.y;
    if(odno){ // на плитке имя в одну строку, на обложке в две: каждая часть вылетает со своего места
      const t=x.dataset.w, j=Math.max(0,T.toLowerCase().indexOf(t.toLowerCase(),ot)), M=$('svg',kw[0]).viewBox.baseVal, V=$('svg',x).viewBox.baseVal, z=a.w/M.width; ot=j+t.length;
      kan.font='900 200px "Playfair Display",Didot,Georgia,serif'; m=V.width*z/b.w; ax=a.x+(kan.measureText(T.slice(0,j)).width+V.x-M.x)*z; ay=a.y+(V.y-M.y)*z}
    dv(x,{transform:`translate(${ax-b.x}px,${ay-b.y}px) scale(${m})`},{transform:'translate(0,0) scale(1)'})})}
  else if(ws.length){ // в папке имя набрано другими буквами: новые проступают на месте прежних и растут
    const im=$('.imya',o), a=r($('b',k)||$('b',k.closest('.os'))), b=r(im), m=Math.min(a.w/b.w,a.h/b.h,1); im.style.transformOrigin='0 0';
    dv(im,{transform:`translate(${a.cx-b.w*m/2-b.x}px,${a.cy-b.h*m/2-b.y}px) rotate(${ug}deg) scale(${m})`},{transform:'translate(0,0) rotate(0deg) scale(1)'}); kr(im)}
  // предмет, картина или рисунок из кода
  const p=$('.pred',o), kart=$('.kart',o), sv=$('.svoya',o), ris=$('.ris',k);
  if(p){const kp=pl?$('.pred',k):$('img',ris), b=r(p); if(kp){const a=r(kp), m=(pl?kp.offsetWidth:Math.min(kp.clientWidth/O.p.w,kp.clientHeight/O.p.h)*O.p.w)/p.offsetWidth;
    dv(p,{transform:`translate(${a.cx-b.cx}px,${a.cy-b.cy}px) rotate(${pl?O.t?.ug||0:ug}deg) scale(${m})`},{transform:`translate(0px,0px) rotate(${O.p.ug||0}deg) scale(1)`})} if(!kp||!pl)kr(p)}
  if(kart){const a=r(pl?$('.kart',k):ris), b=r(kart), m=a.w/b.w; kart.style.transformOrigin='0 0';
    dv(kart,{transform:`translate(${a.x-b.x}px,${a.y-b.y}px) scale(${m})`,clipPath:`inset(0 0 ${Math.max(0,100-a.h/b.h/m*100)}% 0)`},{transform:'translate(0,0) scale(1)',clipPath:'inset(0 0 0% 0)'}); kr(kart,0,pl?120:220)}
  if(sv){const s1=$('svg',sv), a=r($('svg',pl?$('.svoya',k):ris)||ris), b=r(s1); s1.style.transformOrigin='0 0'; const odna=O.svoya==='kishotenketsu', mx=a.w/b.w, my=odna?mx:a.h/b.h;
    dv(s1,{transform:`translate(${a.x-b.x}px,${a.y-b.y}px) scale(${mx},${my})`},{transform:'translate(0,0) scale(1,1)'}); if(odna||!pl)kr(s1,0,pl?120:220)}
  for(const e of $$('.verh,.niz,.ssylki',o))kr(e,420,220);
  if(nazad){o.style.zIndex=5}
  await Promise.all(an.map(x=>x.finished.catch(()=>{}))); return ()=>{an.forEach(x=>x.cancel());o.style.zIndex=''};
}

/* Библиотека */
function plitka([id,sir]){
  const o=OBL[id], t=o.t, dve=o.odna&&(!sir||t?.pr), im=bukvami(o)&&!sir?[]:dve?o.n:[o.odna||o.n[0]]; let v='';
  if(o.p)v=`<img class="pred${o.p.tush?' tush':''}" src="${o.p.src}" alt="" style="left:${t.x}cqw;top:${t.y}cqw;width:${t.w}cqw;height:${t.w*o.p.h/o.p.w}cqw;${t.ug?`transform:rotate(${t.ug}deg)`:''}">`;
  if(o.kart)v=`<span class="kart"><img src="${o.kart.src}" alt=""></span>`;
  if(o.svoya)v=`<span class="svoya sv-${o.svoya}">${o.svoya==='kishotenketsu'?kiPlitka:SVOYA[o.svoya]}</span>`;
  return `<a class="pl ${o.k}${sir?' sir':''}" href="#oblozhka-${id}" aria-label="${o.n.join(' ')}">${o.svoya&&bukvami(o)?'':`<span class="ims"${t?.pr?` style="right:${t.pr}cqw"`:''}>${im.map(x=>`<span class="w" data-w="${x}" data-sy="${sir?.92:1}"></span>`).join('')}</span>`}${v}</a>`;
}
const VKL=[['biblioteka','Можно читать'],['plan','Весь план'],['marshruty','Маршруты']];
function biblioteka(m){
  const s=$('#e-bib'); s.classList.toggle('gr',m==='plan');
  s.innerHTML=`<header class="bh"><div class="bh-v"><h1 class="zag" tabindex="-1">Библиотека</h1><button type="button" class="lupa" data-d="poisk" aria-label="Найти тему"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 3.5A7 7 0 1 0 10.5 17.5A7 7 0 1 0 10.5 3.5M15.6 15.6L21 21" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button><button type="button" class="lupa" data-d="proba" aria-label="Свет и буквы">${polzunki}</button></div>
  <div class="vkl">${VKL.map(([a,t])=>`<a href="#${a}"${a===m?' aria-current="page"':''}>${t}</a>`).join('')}</div></header>
  ${m==='plan'?plan():m==='marshruty'?marshruty():`<div class="plitki">${PLITKI.map(plitka).join('')}</div>`}`;
  $$('.pl .w',s).forEach(w=>risuy(w,+w.dataset.sy));
}
const KRASKI=['k-bash','k-rak','k-muz','k-no','k-ma','k-vabi','k-hok','k-yug'];
const zagl=s=>s[0].toUpperCase()+s.slice(1);
const tema=x=>esc(x.replace(/^✓ /,'')).replace(/\*\((.+?)\)\*/g,'<i>($1)</i>');
/* Раздел. Папки рисует raskrytie.js. У «Истории искусства» тем нет, там хронология карточками */
function razdel(n,podt){
  const r=D.razdely[n-1], s=$('#e-raz'), kl=''+n; if(s.dataset.n===kl&&!podt)return; s.dataset.n=kl;
  if(r.sub.length){raskrytie(r,s,podt);return}
  s.className=`ekran prok${s.classList.contains('on')?' on':''}`; s.style.background='var(--str)';
  s.innerHTML=`<header class="rh r${n}"><div class="verh"><a href="#plan">‹\u00a0Весь план</a>${knProba}</div><h1 class="zag rz" tabindex="-1">${r.name.replace(/^(\S+) (.+)$/,'<span class="vp vo" data-max="104">$1</span> <small>$2</small>')}</h1><p>Хронология, ${D.eras.length}\u00a0${skl(D.eras.length,'период','периода','периодов')}</p></header>
  <div class="rt r${n}" style="--rz:var(--ink)">${D.eras.map((e,i)=>`<details${i?'':' open'}><summary><span><b>${e.period}</b><q>${e.title}</q></span></summary><div class="era"><p><em>${e.intro}</em></p>${e.ex.map(x=>`<h3>${x.culture}. ${x.title}</h3><p>${x.text}</p><small><a href="${esc(x.url)}" target="_blank" rel="noopener">${x.source}</a></small>`).join('')}</div></details>`).join('')}</div>`;
  s.scrollTop=0; vpisat();
}

/* Дневник */
const den=t=>new Date(t).toLocaleDateString('ru-RU',{day:'numeric',month:'long'});
const verh=(l,p)=>`<div class="verh" style="padding:0;height:44px">${l}${p||knProba}</div>`;
const klass=(s,k)=>{s.className=`ekran prok ${k}${s.classList.contains('on')?' on':''}`;return s};
function znak(o,i){ // цветной квадрат темы
  const id=i||Object.keys(OBL).find(i=>OBL[i].n.join(' ')===o), q=OBL[id];
  return `<span class="znak ${q?q.k:'k-muz'}">${q?.p?`<img${q.p.tush?' class="tush"':''} src="${q.p.src}" alt="">`:q?.kart?`<img class="vse" src="${q.kart.src}" alt="">`:`<b>${esc((o||'М')[0])}</b>`}</span>`;
}
function dnevnik(){
  const s=klass($('#e-dnev'),'k-str'), z=hran.get('mysli',[]), zam=Object.keys(D.stati).map(i=>[i,hran.get('note-'+i,'')]).filter(x=>x[1].trim());
  s.innerHTML=`<div class="pust">${verh('<span></span>')}<h1 class="zag" tabindex="-1">Дневник</h1><p class="melk">Записи этой пробы остаются только в этом браузере, в настоящий дневник они не попадают.</p>
  <div class="zapisi">${z.length+zam.length?'':'<p class="nichego">Здесь соберутся мысли, которые вы запишете на обложке, под музыкой или в конце статьи.</p>'}${z.map((x,i)=>`<article class="zap">${znak(x.o)}<div><p class="kogda">${den(x.k)}${x.o?`, ${esc(x.o)}`:''}</p><p class="mysl">${esc(x.t)}</p><button type="button" data-d="ubrat" data-i="${i}">Убрать</button></div></article>`).reverse().join('')}${zam.map(([i,t])=>`<article class="zap">${znak(D.stati[i].title,i)}<div><p class="kogda">Что меня тронуло, ${D.stati[i].title}</p><p class="mysl">${esc(t)}</p><a href="#${i}">К статье</a></div></article>`).join('')}</div>
  <button type="button" class="krug" data-d="mysl">Новая<br>мысль</button></div>`;
}

/* Музыка дня. Имя записи набрано буквами разной высоты, у «Болеро» они растут, как сама музыка */
const VYS={'Болеро':[1.7,2.3,3.1,4.1,5.3,6.8],'Sodade':[3.1,4.9,6.8,5.8,3.9,2.6]}, VOLNA=[3.4,5.4,4.2,6.8,4.8,6,3.6,5.2,4.4];
const nr=t=>t.replace(/[А-Яа-яЁё]+(?:-[А-Яа-яЁё]+)+/g,m=>m.length<16?`<span class="nr">${m}</span>`:m);
const korotko=t=>t.replace(/ · .*$/,'').replace(/^(?:[А-ЯЁ][а-яё]+ ?){1,2}\. /,'');
function bukvy(t){
  if(!/\s/.test(t)&&t.length<10)return `<svg viewBox="0 0 ${t.length*62} 372" preserveAspectRatio="none" aria-hidden="true">${[...t.toUpperCase()].map((b,i)=>`<text transform="translate(${i*62+3} 366) scale(1 ${(VYS[t]||VOLNA)[i]})" textLength="56" lengthAdjust="spacingAndGlyphs" font-size="74">${esc(b)}</text>`).join('')}</svg>`;
  const v=[]; for(const s of t.split(' ')){const p=v.at(-1); if(p&&(p+' '+s).length<=9)v[v.length-1]=p+' '+s; else v.push(s)}
  return v.map(slovo).join('');
}
function muzyka(n){
  const x=D.muzyka.find(q=>q.id===n)||D.muzyka[5], s=$('#e-muz'), k=korotko(x.title); s.className=`ekran mz k-muz${s.classList.contains('on')?' on':''}`; s.dataset.den=x.id;
  s.innerHTML=`<div class="verh"><span>День ${+x.id}</span><a href="#muzyka-mesyac">Весь месяц</a></div><h1 class="mz-i" tabindex="-1" aria-label="${esc(x.title)}">${bukvy(k)}</h1>
  <p class="mz-a${(x.artist||'').length>26?' dl':''}">${x.artist?(k===x.title.replace(/ · .*$/,'')?'':x.title.split('. ')[0]+'. ')+x.artist:x.title===k?'':x.title}</p>
  <div class="niz"><p class="vopros${x.question.length>80?' dl2':x.question.length>52?' dl':''}">${nr(x.question)}</p>${x.apple?`<a class="krug" href="${x.apple}" target="_blank" rel="noopener">Слушать<br>${x.duration}</a>`:''}</div>
  <div class="ssylki"><button type="button" class="sj" data-d="istoriya"><span>${x.heading}</span></button><button type="button" data-d="mysl">Записать</button></div>`;
  mzRaskl();
}
function mzRaskl(){
  const s=$('#e-muz'), im=$('.mz-i',s); if(!im)return; const ws=$$('.w',im), h=im.clientHeight-8*ws.length; if(!ws.length)return;
  const est=ws.map(w=>risuy(w,1)*im.clientWidth), sy=Math.min(2.6,h/est.reduce((a,b)=>a+b)); im.style.setProperty('--sh',sy<.8?sy/.8:1); ws.forEach(w=>risuy(w,Math.max(.8,sy)));
}
function mesyac(){
  const s=klass($('#e-mes'),'k-muz'), t=$('#e-muz').dataset.den||'06';
  s.innerHTML=`<div class="pust">${verh('<a href="#muzyka">‹\u00a0День</a>')}<h1 class="zag" tabindex="-1">Первый месяц</h1></div><ol class="mes">${D.muzyka.map(x=>`<li><a href="#muzyka-${x.id}"${x.id===t?' aria-current="true"':''}><i>${x.id}</i><span>${esc(x.title)}</span></a></li>`).join('')}</ol>`;
}

/* Мастерская: упражнения по времени */
const VREMYA=[['2','2','минуты','k-rak'],['10','10','минут','k-bash'],['30','30','минут','k-muz'],['','дни','','r3']];
function masterskaya(){
  const s=klass($('#e-mast'),'k-str'), dr=x=>VREMYA.some(v=>v[0]&&v[0]===x.time);
  s.innerHTML=`<div class="pust" style="padding-bottom:14px">${verh('<span></span>')}<h1 class="zag" tabindex="-1">Мастерская</h1></div>${VREMYA.map(([k,n,p,c])=>{const v=D.praktika.filter(x=>k?x.time===k:!dr(x));return v.length?`<section class="ms ${c}"><p class="ms-n">${n}<small>${p}</small></p><ul>${v.map(x=>`<li><button type="button" data-d="upr" data-i="${x.id}">${nr(x.title)}</button></li>`).join('')}</ul></section>`:''}).join('')}`;
}

/* Окна */
let otkuda=null;
function okno(h,imya,vid){sh.className='sh '+(vid||''); $('#sh-v').innerHTML=h; sh.setAttribute('aria-label',imya); otkuda=document.activeElement; if(!sh.open)sh.showModal(); sh.scrollTop=0}
sh.addEventListener('close',()=>{if(sh.open)return;$('#sh-v').innerHTML='';otkuda?.focus?.({preventScroll:true})});
for(const d of [sh,foto])d.addEventListener('click',e=>{if(e.target===d&&d===sh)d.close()});
const DEYSTV={
  tema:b=>naTemu(b),'tema-zakr':()=>zakrytTemu(),str:b=>naStr(b.dataset.p),
  zakr:()=>sh.close(),
  proba:()=>okno(`<h2>Проба</h2><h3>Свет</h3>${vyb('svet',[['avto','Как в телефоне'],['den','День'],['vecher','Вечер']],hran.get('svet','avto'))}<h3>Буквы с оборота страницы</h3>${vyb('prosvet',[['da','Чуть-чуть'],['net','Нет']],hran.get('prosvet','da'))}<h3>Текст статьи</h3>${vyb('kegl',[['0.9','Меньше'],['1','Обычный'],['1.15','Крупнее'],['1.3','Крупный']],hran.get('kegl','1'))}<p class="melk" style="margin:20px 0 0">Это проба нового вида, она живёт отдельно от приложения. Мысли и место чтения остаются только в этом браузере.</p>`,'Проба'),
  mysl:b=>{const s=$('.ekran.on'), d=s?.id==='e-muz'&&D.muzyka.find(x=>x.id===s.dataset.den), o=b?.dataset.o||(d?korotko(d.title):OBL[s?.dataset.id]?.n.join(' '))||''; okno(`<h2><label for="mysl">Что заметили?</label></h2><textarea id="mysl" placeholder="Мысль, образ, идея">${esc(hran.get('chernovik',''))}</textarea>${o?`<p class="ktem">К теме <b>${esc(o)}</b></p>`:''}<button type="button" class="sohr" data-d="sohr" data-o="${esc(o)}">Сохранить</button><p class="melk">Запись останется только в этом браузере.</p>`,'Новая запись','novaya k-muz'); $('#mysl').focus()},
  istoriya:()=>{const x=D.muzyka.find(q=>q.id===$('#e-muz').dataset.den); okno(`<h2>${x.heading}</h2><div class="txt"><p>${x.story}</p><p class="melk"><a href="${esc(x.url)}" target="_blank" rel="noopener">${x.source}</a></p></div>`,x.heading)},
  upr:b=>{const x=D.praktika.find(q=>q.id===b.dataset.i); okno(`<p class="melk" style="margin:0">${x.kind}</p><h2>${x.title}</h2><div class="txt"><p><i>${x.ask}</i></p><ol class="shagi">${x.steps.map(q=>`<li>${q}</li>`).join('')}</ol><h3>Изменить условие</h3><p style="margin-top:4px">${x.change}</p></div><button type="button" class="btn pol" data-d="mysl" data-o="${esc(x.title)}">Записать, что вышло</button>`,x.title)},
  sohr:b=>{const t=$('#mysl').value.trim(); if(!t){$('#mysl').focus();return} hran.set('mysli',[...hran.get('mysli',[]),{t,k:Date.now(),o:b.dataset.o}]); hran.set('chernovik',''); if(marsh()==='dnevnik'){dnevnik();sh.close()}else okno('<h2>Записано</h2><p style="margin:10px 0 0">Мысль ждёт в дневнике.</p><a class="btn" href="#dnevnik">Открыть дневник</a>','Записано')},
  ubrat:b=>{if(!b.dataset.t){b.dataset.t=1;b.textContent='Точно убрать';return} hran.set('mysli',hran.get('mysli',[]).filter((x,i)=>i!==+b.dataset.i)); dnevnik()},
  povorot:b=>{const f=b.parentElement, on=b.textContent===b.dataset.a; b.textContent=on?b.dataset.b:b.dataset.a;
    if(f.dataset.list){const p=$('.pam',f); $('.ram',f).hidden=on; p.hidden=!on; if(on)p.focus({preventScroll:true}); else $('.zapomn',f).textContent=p.value.trim(); return} // лист убран, вместо него место для записи
    for(const q of ['.ram','figcaption'])$$(q,f).forEach((e,i)=>e.hidden=on?!i:!!i)},
  nazad:()=>{location.hash=dom($('#e-stat').dataset.id)},
  nachalo:()=>$('.list.on')?.scrollTo({top:0,behavior:tiho()?'auto':'smooth'}),
  'foto-zakr':()=>foto.close(),
  'foto-kr':b=>{b.textContent=foto.classList.toggle('kr')?'Целиком':'Крупнее'; const v=$('.foto-v'); v.scrollLeft=(v.scrollWidth-v.clientWidth)/2},
  poisk:()=>{okno('<h2><label for="iskat">Найти тему</label></h2><input class="poisk" id="iskat" type="search" autocomplete="off" placeholder="Например, свет"><ul class="nash"></ul>','Найти тему'); $('#iskat').focus()}
};
function iskat(q){
  q=q.trim().toLowerCase(); const v=[];
  if(q.length>1)for(const r of D.razdely)for(const u of r.sub){if(u.name.toLowerCase().includes(q))v.unshift([u.name,r.name,`razdel-${r.n}`,u.n]);for(const x of u.topics)if(x.toLowerCase().includes(q)){const o=PO_TEME[x.replace(/^✓ /,'')];v.push([x,u.name,o?`oblozhka-${o}`:`razdel-${r.n}`,u.n])}}
  $('.nash').innerHTML=q.length<2?'':v.length?v.slice(0,40).map(([t,g,h,p])=>`<li><a href="#${h}" data-p="${p}">${tema(t)}<small>${g}</small></a></li>`).join(''):'<li class="melk">Такой темы в плане нет.</li>';
}
const nazhat=(e,t)=>{
  let b;
  if(b=t.closest('.fn')){const a=STATI[b.closest('.list')?.dataset.id||$('#e-stat').dataset.id], f=a.fn.find(x=>x.id===b.dataset.fn); if(f)okno(`<h2>Источник ${f.n}</h2><div class="txt" style="margin-top:12px;font-size:17px">${f.h}</div>`,'Источник');return 1}
  if(b=t.closest('.term')){const a=STATI[$('#e-stat').dataset.id], g=a.gloss.find(x=>x.k===b.dataset.t); if(g)okno(`<h2>${g.t}</h2><p class="yap" style="margin:4px 0 0">${[g.kj,g.rd].filter(Boolean).join(', ')}</p><div class="txt">${g.d.map(x=>`<p>${x}</p>`).join('')}${g.img?`<figure><img src="images/${g.img.n}" alt="${esc(g.img.c)}" width="${g.img.w}" height="${g.img.h}" data-foto><figcaption>${g.img.c}<small>${g.img.cr}</small></figcaption></figure>`:''}${g.dir?`<p>${g.dir}</p>`:''}${g.src.length?`<small>${g.src.join('<br>')}</small>`:''}</div>`,g.t);return 1}
  if(b=t.closest('[data-foto]')){const i=$('img',foto); i.src=b.currentSrc||b.src; i.alt=b.alt; foto.classList.remove('kr'); $('[data-d=foto-kr]').textContent='Крупнее'; foto.showModal();return 1}
};
document.addEventListener('click',e=>{
  if(!(e.target instanceof Element))return;
  const v=e.target.closest('.vyb button');
  if(v){const kl=v.parentElement.dataset.kl, bylo=v.getAttribute('aria-pressed')==='true', otz=/^(len|mood)-/.test(kl); $$('button',v.parentElement).forEach(x=>x.setAttribute('aria-pressed',String(x===v&&!(otz&&bylo)))); hran.set(kl,otz&&bylo?'':v.dataset.z); if(!otz)svet(kl==='kegl');return}
  if(e.target.closest('.nazad')){DEYSTV.nazad();return}
  const k=e.target.closest('.po[href]');
  if(k&&!e.metaKey&&!e.ctrlKey){e.preventDefault(); if(k.classList.contains('vyd'))return; k.classList.add('vyd'); setTimeout(()=>location.hash=k.getAttribute('href'),tiho()?0:190);return}
  const os=e.target.closest('.os[data-j]'); if(os){podtema=os.dataset.p; temaIz=[+os.dataset.j,teper]}
  const n=e.target.closest('.nash a'); if(n){podtema=n.dataset.p; sh.close(); if(location.hash===n.getAttribute('href'))put(1);return}
  const d=e.target.closest('[data-d]'); if(d){DEYSTV[d.dataset.d]?.(d);return}
  const a=e.target.closest('#sh a[href^="#"]'); if(a)sh.close();
  if(nazhat(e,e.target))e.preventDefault();
});
// Рамка вокруг выбранного нужна клавиатуре, пальцу она мешает
addEventListener('pointerdown',()=>document.body.classList.add('pal'),true); addEventListener('keydown',()=>document.body.classList.remove('pal'),true);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('.fn,.term')){e.preventDefault();nazhat(e,e.target)}});
document.addEventListener('input',e=>{const t=e.target; if(t.id==='mysl')hran.set('chernovik',t.value); else if(t.dataset.zam)hran.set('note-'+t.dataset.zam,t.value); else if(t.dataset.pam)hran.set('pamyat-'+t.dataset.pam,t.value); else if(t.id==='iskat')iskat(t.value)});

/* День и вечер: по телефону или вручную */
const temno=matchMedia('(prefers-color-scheme: dark)');
function svet(kegl){
  const v=hran.get('svet','avto'), t=document.documentElement.dataset.theme;
  document.body.classList.toggle('v',v==='vecher'||v==='avto'&&(t?t==='dark':temno.matches));
  document.body.classList.toggle('np',hran.get('prosvet','da')==='net');
  document.body.style.setProperty('--rs',hran.get('kegl','1'));
  document.body.style.setProperty('--v2',document.body.classList.contains('v')?'#F4E7BD':'#F7F9FA');
  const l=$('.list.on'); if(kegl&&l)naMesto(l);
}
temno.addEventListener('change',()=>svet()); new MutationObserver(()=>svet()).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

/* Адреса: #segodnya, #omisoka, #haiku, #oblozhka-…, #biblioteka, #plan, #razdel-1, #muzyka, #masterskaya, #dnevnik */
const goden=h=>{let x;return !!(D.stati[h]||/^(segodnya|biblioteka|plan|marshruty|muzyka|masterskaya|dnevnik)$/.test(h)||/^muzyka-(mesyac|[0-3]\d)$/.test(h)||(x=h.match(/^oblozhka-([\w-]+)$/))&&OBL[x[1]]||(x=h.match(/^razdel-(\d+)$/))&&D.razdely[x[1]-1]||(x=h.match(/^marshrut-([\w-]+)$/))&&MR[x[1]])};
const marsh=()=>{const h=location.hash.slice(1);return goden(h)?h:'segodnya'};
const domoy={omisoka:'segodnya'}, dom=id=>domoy[id]||'oblozhka-'+id;
const imyaEkrana=m=>m==='biblioteka'?'Библиотека':VKL.find(x=>x[0]===m)?.[1]||(/^marshrut-/.test(m)?imyaM(MR[m.slice(9)]):D.razdely[m.slice(7)-1].name);
let teper=null, ekran=null, zanyat=false, podtema=null, temaIz=null;
async function put(snova){
  if(zanyat)return; let m=marsh();
  if(m===teper&&!snova)return;
  if(D.stati[m]&&!STATI[m]){ // текст ещё в пути: кнопка на обложке ждёт вместе с нами
    const k=$('.ekran.on .krug'), t=setTimeout(()=>k?.classList.add('zhdet'),250); let est=1;
    try{await Promise.race([gruz(m),new Promise((_,net)=>setTimeout(net,20000))])}catch{est=0} clearTimeout(t); k?.classList.remove('zhdet');
    if(marsh()!==m||zanyat)return put();
    if(!est){okno('<h2>Статья не загрузилась</h2><p style="margin:10px 0 0">Проверьте связь и нажмите «Читать» ещё раз.</p>','Статья не загрузилась'); location.hash=teper&&teper!==m?teper:dom(m); return}
  }
  const bylo=teper, iz=ekran; if(iz?.id==='e-bib')iz['y'+bylo]=iz.scrollTop; let v, x, st=null, pun=1, ob=null, vern=null;
  if(D.stati[m]){v=$('#e-stat');st=m;ob=dom(m)}
  else if((x=m.match(/^oblozhka-([\w-]+)$/))&&OBL[x[1]]){v=$('#e-obl');if(v.dataset.id!==x[1])oblozhka(v,x[1]);
    if(/^(razdel|biblio|plan|marshrut)/.test(bylo||'')){const a=$('.verh a',v);a.hash=bylo;a.textContent='‹\u00a0'+imyaEkrana(bylo)}}
  else if(/^(biblioteka|plan|marshruty)$/.test(m)){v=$('#e-bib');vern=v['y'+m]||0;biblioteka(m)}
  else if(x=m.match(/^marshrut-(.+)$/)){v=$('#e-mar');marshrut(x[1])}
  else if((x=m.match(/^razdel-(\d+)$/))&&D.razdely[x[1]-1]){v=$('#e-raz');if(bylo==='plan'&&raskr.t!=null&&!snova)zakrytTemu(1);razdel(+x[1],podtema);
    const a=$('.verh a',v), iM=temaIz?.[1]; if(iM)otkrytTemu(podtema,temaIz[0],1); temaIz=null; if(iM||!/^oblozhka/.test(bylo||'')){raskr.iz=iM;a.hash=iM||'plan';a.textContent='‹\u00a0'+(iM?imyaEkrana(iM):'Весь план')} if(iM&&$('.oz',v))$('.oz',v).textContent='‹\u00a0'+imyaEkrana(iM)}
  else if(m==='muzyka-mesyac'){v=$('#e-mes');pun=2;mesyac()}
  else if(/^muzyka/.test(m)){v=$('#e-muz');pun=2;muzyka(m.slice(7)||v.dataset.den||'06')}
  else if(m==='masterskaya'){v=$('#e-mast');pun=3;masterskaya()}
  else if(m==='dnevnik'){v=$('#e-dnev');pun=4;dnevnik()}
  else{m='segodnya';v=$('#e-seg');pun=0}
  podtema=null; teper=m; zanyat=true; app.classList.add('zan');
  const iO=iz?.classList.contains('obl'), vO=v.classList.contains('obl');
  if(vern!=null)v.scrollTop=vern;
  if(st){
    if(iO&&iz.dataset.id===st)domoy[st]=ob=bylo;
    const o=ob==='segodnya'?$('#e-seg'):$('#e-obl'); if(o.dataset.id!==st)oblozhka(o,st);
    shapka(st); const l=list(st), pervyy=!l.classList.contains('byl'); $$('.list').forEach(q=>q.classList.toggle('on',q===l));
    if(pervyy){l.classList.add('byl');naMesto(l)} hod(l);
    if(iz===o)await smena(o,v,l,false); else{v.classList.add('on');if(iz&&iz!==v)await rastvor(iz,v);if(iz&&iz!==v)iz.classList.remove('on');nav.classList.add('net')}
    l.focus({preventScroll:true}); setTimeout(()=>$$('img[loading=lazy]',l).forEach(i=>i.loading='eager'),1500);
  }else{
    const cvet=getComputedStyle(nav).backgroundColor;
    nav.className='nav '+(vO?OBL[v.dataset.id].k:pun===2||pun===3||pun===4?v.className.match(/k-\w+/)[0]:'k-str');
    $$('a',nav).forEach((a,i)=>i===pun?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    if(vO)raskl(v); if(v.id==='e-muz')mzRaskl();
    const l=$('.list.on'), kar=!tiho()&&iz&&iz!==v&&(vO&&/^e-(bib|raz|mar)$/.test(iz.id)?nayti(iz,v.dataset.id):iz.id==='e-obl'&&/^e-(bib|raz|mar)$/.test(v.id)?nayti(v,iz.dataset.id):null);
    if(iz?.id==='e-stat'&&vO&&v.dataset.id===iz.dataset.id){mesto(l);await smena(v,iz,l,true)}
    else if(kar){v.classList.add('on'); const n1=getComputedStyle(nav), n2=[n1.backgroundColor,n1.color]; nav.animate([{backgroundColor:cvet},{backgroundColor:n2[0]}],{duration:640,easing:KR}); const ubr=await raskryt(kar,vO?v:iz,!vO); iz.classList.remove('on'); ubr()}
    else{v.classList.add('on');if(iz&&iz!==v){await rastvor(iz,v);iz.classList.remove('on')}}
    if(iz)(kar&&!vO&&kar.closest('a')||$('h1',v))?.focus({preventScroll:true});
  }
  ekran=v; zanyat=false; app.classList.remove('zan'); if(marsh()!==teper)put();
}
addEventListener('hashchange',()=>put());
let rz; const peremer=()=>{for(const s of $$('.obl'))if(s.dataset.id)raskl(s); $$('.pl .w').forEach(w=>risuy(w,+w.dataset.sy)); vpisat(); if($('#e-raz.nz')){const o=$('#e-raz .ot'); razlozhit($('#e-raz')); slova($('#e-raz'));if(o)umestit(o);naStr(raskr.p,1)} mzRaskl(); if($('#e-stat').dataset.id&&ekran?.id==='e-stat'){const l=$('.list.on');zagolovki(l);shapka($('#e-stat').dataset.id);hod(l)}};
let shir=0; new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(()=>{if(zanyat)return;const w=app.clientWidth,l=$('.list.on');peremer();if(l&&shir&&w!==shir)naMesto(l);shir=w},80)}).observe(app);

/* Начало: сначала шрифты, чтобы имя не прыгало */
svet();
const shrift=['900 90px "Playfair Display"','italic 700 22px "Playfair Display"','800 18px Manrope','900 18px "Sofia Sans Extra Condensed"','400 20px Playfair'];
Promise.race([Promise.all(shrift.map(f=>document.fonts.load(f,'Омисока и хайку'))),new Promise(r=>setTimeout(r,2600))]).catch(()=>{}).then(async()=>{
  oblozhka($('#e-seg'),'omisoka',true);
  await Promise.race([$('#e-seg .pred').decode().catch(()=>{}),new Promise(r=>setTimeout(r,1500))]);
  await put(); app.classList.remove('zhdem');
  document.fonts.addEventListener('loadingdone',peremer);
  setTimeout(()=>{gruz('omisoka').then(()=>list('omisoka'),()=>{});for(const [i] of PLITKI)if(OBL[i].p)new Image().src=OBL[i].p.src},700);
});
window.proba={list,put,gruz,D,STATI,OBL,zanyat:()=>zanyat};
