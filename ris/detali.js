/* Общие детали рисунков к темам: голова, глаз, человек, маска, книга, пламя. Рисунки разделов лежат рядом: 1.js, 2.js… Раздел 4 в risunki.js.
   Поле 100 на 100, краски берутся у карточки: a буквы, c полутон, e тёмный, w бумага, f фон, k чёрный, n красный, y жёлтый */
const Z=(()=>{
  const o=n=>+(+n).toFixed(1), KR=' stroke-linecap="round" stroke-linejoin="round"';
  const lk=(c,w,d,x='')=>ln(c,w,d,KR+x); // линия с круглыми концами
  const PUN=(a=6,b=5)=>` stroke-dasharray="${a} ${b}"`;
  const gs=(x,y,sx,sy,v,a=0)=>`<g transform="translate(${x} ${y})${a?` rotate(${a})`:''} scale(${sx} ${sy})">${v}</g>`;
  const vr=(a,x,y,v)=>`<g transform="rotate(${a} ${x} ${y})">${v}</g>`;
  const cv=(kr,...d)=>`<path style="fill:${kr}" d="${d.join('')}"/>`; // своя краска, где тема о цвете
  const el=(x,y,rx,ry)=>`M${o(x-rx)} ${y}a${rx} ${ry} 0 1 0 ${2*rx} 0a${rx} ${ry} 0 1 0 ${-2*rx} 0Z`;
  const kv=(x,y,w,h,r)=>`M${x+r} ${y}h${o(w-2*r)}a${r} ${r} 0 0 1 ${r} ${r}v${o(h-2*r)}a${r} ${r} 0 0 1 ${-r} ${r}h${o(2*r-w)}a${r} ${r} 0 0 1 ${-r} ${-r}v${o(2*r-h)}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
  const PROF='M-17 44V26C-29 17 -33 5 -33 -8C-33 -30 -17 -43 2 -43C19 -43 28 -32 28 -18C28 -13 27 -11 28 -8L35 4C36 7 34 8 30 9L31 14L28 17L30 21C30 28 26 31 20 31H12V44Z';
  const prof=(x,y,m,c='a',levo)=>gs(x,y,levo?-m:m,m,zl(c,PROF));
  const oko=(x,y,w,c='a',dx=0,dy=0)=>{const d=`M${o(x-w/2)} ${y}Q${x} ${o(y-w*.56)} ${o(x+w/2)} ${y}Q${x} ${o(y+w*.56)} ${o(x-w/2)} ${y}Z`;return zl('w',d)+ln(c,o(w*.075),d,' stroke-linejoin="round"')+zl(c,rk(o(x+dx),o(y+dy),o(w*.17)))+zl('k',rk(o(x+dx),o(y+dy),o(w*.075)))};
  const chel=(x,y,h,c='a')=>{const r=h*.14,w=h*.4;return zl(c,rk(o(x),o(y-h+r),o(r)),`M${o(x-w/2)} ${y}V${o(y-h*.48)}C${o(x-w/2)} ${o(y-h*.76)} ${o(x+w/2)} ${o(y-h*.76)} ${o(x+w/2)} ${o(y-h*.48)}V${y}Z`)};
  const rozha=(x,y,r,c,t,l='w')=>{const p=(a,b)=>`${o(x+r*a)} ${o(y+r*b)}`;return zl(c,rk(x,y,r))+zl(l,rk(o(x-r*.36),o(y-r*.14),o(r*.12)),rk(o(x+r*.36),o(y-r*.14),o(r*.12)))+({u:lk(l,o(r*.15),`M${p(-.48,.24)}Q${p(0,.86)} ${p(.48,.24)}`),n:lk(l,o(r*.15),`M${p(-.4,.62)}Q${p(0,.1)} ${p(.4,.62)}`),o:zl(l,rk(x,o(y+r*.44),o(r*.22))),z:lk(l,o(r*.14),`M${p(-.36,.5)}H${o(x+r*.36)}M${p(-.62,-.56)}L${p(-.16,-.32)}M${p(.62,-.56)}L${p(.16,-.32)}`),r:lk(l,o(r*.15),`M${p(-.36,.46)}H${o(x+r*.36)}`)})[t]};
  const MASKA='M-27 -30C-10 -23 10 -23 27 -30C32 2 23 30 0 40C-23 30 -32 2 -27 -30Z';
  const mask=(x,y,m,c,ul,a=0,d='f')=>gr(x,y,a,zl(c,MASKA)+zl(d,'M-20 -8Q-12 -17 -4 -8Q-12 -3 -20 -8Z','M20 -8Q12 -17 4 -8Q12 -3 20 -8Z',ul>0?'M-15 10Q0 19 15 10Q9 29 0 29Q-9 29 -15 10Z':'M-13 26Q0 6 13 26Q0 18 -13 26Z'),m);
  const knig=(x,y,m,c='a',w='w')=>gr(x,y,0,zl(c,'M-47 -14V28C-30 21 -14 22 0 31C14 22 30 21 47 28V-14Z')+zl(w,'M0 -14C-12 -24 -30 -25 -42 -19V20C-30 14 -12 14 0 24C12 14 30 14 42 20V-19C30 -25 12 -24 0 -14Z')+ln(c,2.6,'M0 -14V25'),m);
  const PLAM='M1 -26C11 -12 15 -3 15 7C15 18 8 25 0 25S-15 18 -15 7C-15 -1 -7 -6 -6 -16C-2 -13 1 -17 1 -26Z';
  const ogon=(x,y,m,c='n',s='y')=>gr(x,y,0,zl(c,PLAM)+zl(s,'M0 -4C6 4 8 8 8 13C8 19 4 22 0 22S-8 19 -8 13C-8 8 -3 4 0 -4Z'),m);
  const KAP='M0 -14C7 -3 9.5 1 9.5 5.5A9.5 9.5 0 0 1 -9.5 5.5C-9.5 1 -7 -3 0 -14Z';
  const kap=(x,y,m,c='n')=>gr(x,y,0,zl(c,KAP),m);
  const nota=(x,y,m,c='a',hv=1)=>gr(x,y,0,gr(0,0,-22,zl(c,el(0,0,12,9)))+zl(c,hv?'M7.6 -4V-58H12.6C14 -47 29 -41 25 -22C22 -31 17 -34 12.6 -35V-4Z':'M7.6 -4V-58H12.6V-4Z'),m);
  const nak=(x,y,a,r,c)=>gr(x,y,a,zl(c,`M0 0L${-r} ${o(-r*.66)}V${o(r*.66)}Z`)); // остриё стрелки, смотрит вправо
  const zs=(c,...d)=>d.map(x=>zl(c,x)).join(''); // те же фигуры по одной: там, где они перекрываются
  const puz=(x,y,w,h,c='a',hv=-1)=>zl(c,kv(x,y,w,h,o(Math.min(w,h)*.32)))+(hv?zl(c,(q=>`M${q(.2)} ${o(y+h-3)}L${q(.12)} ${o(y+h*1.36)}L${q(.5)} ${o(y+h-3)}Z`)(k=>o(hv<0?x+w*k:x+w*(1-k)))):''); // реплика
  const oblako=(x,y,m,c)=>gr(x,y,0,zl(c,'M-32 18A15.5 15.5 0 0 1 -31 -13A20 20 0 0 1 5 -24A17 17 0 0 1 33 -10A14.2 14.2 0 0 1 32 18Z'),m);
  const derevo=(x,y,m,c='a',s='e')=>gr(x,y,0,zl(s,'M-4 0L-3 -34H3L4 0Z')+zl(c,rk(0,-52,22),rk(-17,-38,14),rk(17,-38,14)),m);
  const ladon=(x,y,m,c='a',a=0)=>gr(x,y,a,lk(c,10,'M-13 -8L-18 -30M-4.5 -12L-6 -39M5 -12L7 -38M14 -7L20 -28M-14 14L-31 1')+zl(c,kv(-18.5,-14,37,40,13)),m);
  const stul=(x,y,m,c='a',levo)=>gs(x,y,levo?-m:m,m,zl(c,'M-17 -46H-10V-4H17V4H16V30H9V4H-10V30H-17Z'));
  const svecha=(x,y,h,w,c='w')=>zl(c,rp(o(x-w/2),y,w,h))+gr(x,o(y-w*.9),0,zl('n',PLAM)+zl('y','M0 -4C6 4 8 8 8 13C8 19 4 22 0 22S-8 19 -8 13C-8 8 -3 4 0 -4Z'),o(w*.036));
  const volny=(c,w,y,h=9,s=25)=>{let d=`M0 ${y}Q${s/2} ${y-h} ${s} ${y}`;for(let x=2*s;x<=100;x+=s)d+=`T${x} ${y}`;return ln(c,w,d)};
  const krugi=(c,w,x,y,...r)=>ln(c,w,r.map(q=>rk(x,y,q)).join(''));
  const tochki=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const krug=(x,y,R,n,i,s=-90)=>{const a=(s+i*360/n)*Math.PI/180;return [o(x+R*Math.cos(a)),o(y+R*Math.sin(a))]}; // точка на окружности
  const LIST='M0 0C-9 -7 -10 -21 0 -32C10 -21 9 -7 0 0Z';
  const YAB='M0 -9C7 -15 18 -11 18 1C18 12 9 20 4 19C2 18 -2 18 -4 19C-9 20 -18 12 -18 1C-18 -11 -7 -15 0 -9Z';
  const PRIZRAK='M-12 24V-6A12 12 0 0 1 12 -6V24L6 18L0 24L-6 18Z';
  const mesyac=(x,y,m,c='y',a=0)=>gr(x,y,a,zl(c,'M4 -26A26 26 0 1 0 26 10A21 21 0 1 1 4 -26Z'),m);
  const zo=(c,op,...d)=>`<path class="${c}" style="opacity:${op}" d="${d.join('')}"/>`; // полупрозрачное: туман, свечение, мягкий край
  const sekt=(x,y,R,r,a0,a1)=>{const p=(q,a)=>{const t=(a-90)*Math.PI/180;return `${o(x+q*Math.cos(t))} ${o(y+q*Math.sin(t))}`},b=a1-a0>180?1:0;return `M${p(R,a0)}A${R} ${R} 0 ${b} 1 ${p(R,a1)}L${p(r,a1)}A${r} ${r} 0 ${b} 0 ${p(r,a0)}Z`}; // доля кольца
  const T=(x,y,m,c,ruki,nogi='M0 0L-10 32M0 0L10 32')=>gr(x,y,0,zl(c,rk(0,-40,8.5))+lk(c,9,`M0 -26V0${nogi}`)+lk(c,6.4,ruki),m); // человек в движении, точка опоры у бёдер
  const BUT='M-8 44V-2C-8 -13 -3.4 -16 -3.4 -26V-40H3.4V-26C3.4 -16 8 -13 8 -2V44Z';
  const CHEREP='M50 6C78 6 91 25 89 48C88 60 81 64 77 70V84H23V70C19 64 12 60 11 48C9 25 22 6 50 6Z';
  const cherep=(x,y,m,c='w',d='k')=>gr(x,y,0,`<g transform="translate(-50 -46)">${zl(c,CHEREP)+zl(d,el(34,48,10,11),el(66,48,10,11),'M50 58L56 68H44Z')+ln(d,3.4,'M37 72V84M50 72V84M63 72V84')}</g>`,m);
  const kist=(x,y,a,m,c='e',t='k')=>gr(x,y,a,zl(c,kv(-4,-48,8,50,3))+zl(t,'M-6 2H6C10 16 5 28 0 38C-5 28 -10 16 -6 2Z'),m); // кисть, остриё вниз
  const ptica=(x,y,c,levo,m=1)=>gs(x,y,levo?-m:m,m,zl(c,'M-9 -4C-8 -14 6 -16 9 -7L14 -5L9 -3C7 6 -3 8 -8 3L-17 6L-12 -2Z')+zl('w',rk(5,-8,1.6)));
  const UHO='M28 44C22 16 42 3 58 5C80 8 90 28 83 46C78 60 67 64 63 78C59 94 42 100 32 92C24 85 28 74 34 68C38 62 30 56 28 44Z';
  const okno=(x,y,w,h,v)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}" style="width:${w}px;height:${h}px;overflow:hidden">${v}</svg>`; // рисунок, обрезанный рамой
  const RYBA='M-21 0C-13 -11 5 -11 13 -2L22 -9V9L13 2C5 11 -13 11 -21 0Z', SERDCE='M0 -5C5 -14 17 -8 11 3C8 9 3 12 0 15C-3 12 -8 9 -11 3C-17 -8 -5 -14 0 -5Z';
  const ramka=(c,w,x=4,y=4,a=92,b=92)=>ln(c,w,rp(x,y,a,b));
  return {ptica,UHO,okno,RYBA,SERDCE,zo,sekt,T,BUT,cherep,kist,ramka,o,lk,zs,PUN,gs,vr,cv,el,kv,prof,oko,chel,rozha,mask,knig,PLAM,ogon,KAP,kap,nota,nak,puz,oblako,derevo,ladon,stul,svecha,volny,krugi,tochki,krug,LIST,YAB,PRIZRAK,mesyac};
})();
