// Datos de ejemplo y piezas compartidas de los prototipos de Mizzo.
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const P={
  ana:{n:'Ana',c:'#ff5a4e'},
  marcos:{n:'Marcos',c:'#2ec4b6'},
  lucia:{n:'Lucía',c:'#ffc145'},
  pablo:{n:'Pablo',c:'#6f95ff'}
};
const YO='ana';

const ICON={
  compra:'<path d="M3 5h2l2 9h10l2-7H7"/><circle cx="9" cy="19" r="1.4"/><circle cx="16" cy="19" r="1.4"/>',
  paquete:'<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
  pago:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  paseo:'<circle cx="6" cy="10" r="2"/><circle cx="18" cy="10" r="2"/><circle cx="9.5" cy="5" r="2"/><circle cx="14.5" cy="5" r="2"/><path d="M7.5 18c0-3 2-6 4.5-6s4.5 3 4.5 6-2.5 2-4.5 2-4.5 1-4.5-2z"/>',
  herramienta:'<path d="M14.5 5.5a4 4 0 0 0 4.9 4.9L10 19.8 6.2 16l9.4-9.4"/><path d="M14.5 5.5l2-2"/>',
  farmacia:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>',
  reloj:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  lugar:'<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
  casa:'<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
  check:'<path d="M5 12l5 5 9-10"/>'
};
const ico=(k,s=14)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

const BASE={x:235,y:300};
const MISIONES=[
  {id:'m1',t:'Comprar pan y leche',lugar:'Almacén de la esquina',tipo:'compra',de:'ana',para:'ana',x:330,y:196,xp:50,cuando:'Hoy, antes de las 19:00',estado:'activa',
   pasos:[['Ir al almacén',1],['Pan, leche y huevos',0],['Volver a la base',0]],nota:'Si no hay pan integral, el normal sirve.'},
  {id:'m2',t:'Retirar paquete en el correo',lugar:'Oficina de correos',tipo:'paquete',de:'marcos',para:'ana',x:612,y:300,xp:80,cuando:'Mañana, de 10:00 a 13:00',estado:'activa',
   pasos:[['Llevar el carnet',0],['Retirar a nombre de Marcos',0]],nota:'Es el repuesto de la bicicleta. Pesa poco.'},
  {id:'m3',t:'Pagar la cuenta de la luz',lugar:'Caja vecinal',tipo:'pago',de:'lucia',para:'lucia',x:530,y:118,xp:40,cuando:'Vence mañana',estado:'activa',
   pasos:[['Llevar la boleta',0],['Pagar en caja',0]],nota:'La boleta está en el refrigerador.'},
  {id:'m4',t:'Pasear a Toby',lugar:'Parque del cerro',tipo:'paseo',de:'pablo',para:'pablo',x:742,y:160,xp:30,cuando:'Hoy, en la tarde',estado:'activa',
   pasos:[['Dos vueltas al parque',0]],nota:'Llevar bolsitas y agua.'},
  {id:'m5',t:'Devolver el taladro',lugar:'Taller de don Raúl',tipo:'herramienta',de:'ana',para:'pablo',x:820,y:648,xp:60,cuando:'Venció ayer',estado:'atrasada',
   pasos:[['Sacarlo de la bodega',1],['Dejarlo en el taller',0]],nota:'Ya lo pidió dos veces.'},
  {id:'m6',t:'Comprar remedios en la farmacia',lugar:'Farmacia del puente',tipo:'farmacia',de:'lucia',para:'ana',x:478,y:402,xp:70,cuando:'Hoy, antes de cerrar',estado:'nuevo',
   pasos:[['Llevar la receta',0],['Pedir el genérico',0]],nota:'La receta está en el cajón de la entrada.'}
];

// Mapa ilustrado de un barrio de ejemplo (no es un lugar real).
// Una sola geometría para los dos estilos; cada uno suma sus capas (.solo-moderno / .solo-antiguo).
const ORILLA_N='M0,452 C180,430 300,520 500,492 S820,410 1000,440';
const ORILLA_S='M1000,560 C840,540 660,620 500,604 S200,560 0,590';
const AVENIDAS={
  central:'M0,262 C260,246 560,284 1000,238',
  larga:'M452,0 C440,180 470,360 448,700',
  diagonal:'M0,96 C200,120 300,220 452,262'
};
const CERRO={x:742,y:160};

// Generador pseudoaleatorio con semilla: el mapa sale igual cada vez.
function azar(sem){return()=>{sem|=0;sem=sem+0x6D2B79F5|0;let t=Math.imul(sem^sem>>>15,1|sem);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function bezier(p,n=40){const o=[];for(const s of p){for(let k=0;k<=n;k++){const t=k/n,u=1-t;
  o.push([u*u*u*s[0][0]+3*u*u*t*s[1][0]+3*u*t*t*s[2][0]+t*t*t*s[3][0],u*u*u*s[0][1]+3*u*u*t*s[1][1]+3*u*t*t*s[2][1]+t*t*t*s[3][1]]);}}return o;}
const ptsAv=[
  bezier([[[0,262],[260,246],[560,284],[1000,238]]]),
  bezier([[[452,0],[440,180],[470,360],[448,700]]]),
  bezier([[[0,96],[200,120],[300,220],[452,262]]])
].flat();
const orN=bezier([[[0,452],[180,430],[300,520],[500,492]],[[500,492],[700,464],[820,410],[1000,440]]]);
const orS=bezier([[[1000,560],[840,540],[660,620],[500,604]],[[500,604],[340,588],[200,560],[0,590]]]);
const yEn=(pts,x)=>{let m=pts[0];for(const p of pts)if(Math.abs(p[0]-x)<Math.abs(m[0]-x))m=p;return m[1];};

// Calles locales: rectas con una leve inclinación, distinta a cada lado de la avenida.
const V=[[58,66],[138,148],[220,226],[302,308],[380,386],[530,544],[608,620],[688,700],[768,778],[848,856],[928,934]];
const H=[[70,56],[150,138],[330,316],[400,388],[650,640]];
const NOMBRES={v1:'Los Aromos',v3:'El Molino',v8:'Las Acacias',h1:'Los Tilos',h2:'El Roble',h4:'La Ribera'};

function casas(){
  const r=azar(7);let o='';
  const xs=[0,...V.map(v=>v[0]),1000].sort((a,b)=>a-b), ys=[0,70,150,252,330,400,470,600,650,700];
  const enParque=(x,y)=>(x>604&&x<874&&y>46&&y<262)||(x>116&&x<214&&y>296&&y<404);
  const cerca=(x,y)=>ptsAv.some(p=>Math.abs(p[0]-x)<15&&Math.abs(p[1]-y)<15);
  for(let i=0;i<xs.length-1;i++)for(let j=0;j<ys.length-1;j++){
    const x0=xs[i]+7,x1=xs[i+1]-7,y0=ys[j]+7,y1=ys[j+1]-7;
    if(x1-x0<20||y1-y0<20)continue;
    for(const frente of[0,1]){ // fila de casas mirando a la calle de arriba y a la de abajo
      let x=x0+r()*3;
      while(x<x1-8){const w=Math.min(7+r()*r()*22,x1-x),d=8+r()*r()*14,y=(frente?y1-d:y0)+(r()-.5)*2;
        const cx=x+w/2,cy=y+d/2;
        if(r()>.12&&!enParque(cx,cy)&&!cerca(cx,cy)&&cy+d/2<yEn(orN,cx)-4&&!(cy>500&&cy-d/2<yEn(orS,cx)+4)&&!(y1-y0<34&&frente))
          o+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${d.toFixed(1)}"/>`;
        x+=w+1+r()*(r()<.15?14:3);}
    }
  }
  return o;
}

// Curvas de nivel irregulares del cerro y plumilla según la pendiente.
function cerro(){
  const radio=(R,a)=>R*(1+.12*Math.sin(2*a+1)+.07*Math.sin(3*a+2)+.05*Math.sin(5*a+.5));
  const punto=(R,a)=>[CERRO.x+Math.cos(a)*radio(R,a)*1.45,CERRO.y+Math.sin(a)*radio(R,a)];
  const niveles=[62,48,35,23,12];
  const curvas=niveles.map(R=>'M'+Array.from({length:73},(_,k)=>punto(R,k/72*Math.PI*2).map(n=>n.toFixed(1)).join(',')).join('L')).join('');
  const r=azar(3);let plum='';
  for(let n=0;n<niveles.length-1;n++)for(let a=0;a<Math.PI*2;a+=.045+r()*.03){
    const luz=Math.cos(a-.7);if(luz<-.15)continue;           // sombra hacia el sureste
    if(r()>.35+luz*.6)continue;
    const p=punto(niveles[n],a),q=punto(niveles[n+1],a+(r()-.5)*.05),f=.35+luz*.45+r()*.15;
    plum+=`M${p[0].toFixed(1)},${p[1].toFixed(1)}L${(p[0]+(q[0]-p[0])*f).toFixed(1)},${(p[1]+(q[1]-p[1])*f).toFixed(1)}`;
  }
  return {curvas,plum};
}

function mapaSVG(){
  const calles=[...V.map(([a,b],k)=>`<path id="v${k}" d="M${a},0L${b},700"/>`),...H.map(([a,b],k)=>`<path id="h${k}" d="M0,${a}L1000,${b}"/>`)].join('');
  const rotCalles=Object.entries(NOMBRES).map(([id,n])=>`<text class="rot calle"><textPath href="#${id}" startOffset="${id==='v3'?'60%':id[0]==='v'?'7%':'14%'}">${n}</textPath></text>`).join('');
  const {curvas,plum}=cerro();
  const arboles=[[628,100],[650,232],[706,250],[846,228],[860,108],[808,70],[670,72],[622,176],[856,172],[150,320],[190,388],[136,372]]
    .map(([x,y])=>`M${x-5},${y+2}c-2.5-5 1.5-10 5-10s7.5 5 5 10zM${x},${y+2}v4`).join('');
  return `<svg class="mapa-svg" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">
<defs>
 <filter id="tinta" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.2"/></filter>
 <filter id="acuarela" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".02 .05" numOctaves="3" seed="9"/><feDisplacementMap in="SourceGraphic" scale="7"/><feGaussianBlur stdDeviation="1"/></filter>
 <filter id="grano" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="2"/><feColorMatrix values="0 0 0 0 .32  0 0 0 0 .23  0 0 0 0 .12  0 0 0 -.5 .3"/></filter>
 <filter id="manchas" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".005" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .33  0 0 0 0 .17  0 0 0 -1 .5"/></filter>
 <radialGradient id="vineta" cx="50%" cy="50%" r="75%"><stop offset=".6" stop-color="#5b3e1f" stop-opacity="0"/><stop offset="1" stop-color="#5b3e1f" stop-opacity=".28"/></radialGradient>
 <path id="curso-rio" d="M0,524 C180,500 300,548 500,550 S820,478 1000,502"/>
</defs>
<rect class="fondo" width="1000" height="700"/>
<rect class="solo-antiguo" width="1000" height="700" filter="url(#manchas)"/>

<g class="trazo">
 <g class="calles">${calles}</g>
 <g class="casas">${casas()}</g>

 <path class="parque" d="M612,70 C690,46 800,54 862,80 L870,238 C784,266 690,258 620,244 Z"/>
 <path class="parque" d="M124,312 C158,296 198,302 210,318 L206,394 C182,408 138,406 120,392 Z"/>
 <path class="curvas" d="${curvas}"/>
 <path class="solo-antiguo plumilla" d="${plum}"/>
 <path class="solo-antiguo arboles" d="${arboles}"/>
 <path class="solo-antiguo sendero" d="M700,262 C724,238 694,214 720,194 S768,152 750,122"/>

 <path class="agua" d="${ORILLA_N} L1000,560 ${ORILLA_S.replace('M1000,560 ','')} Z"/>
 <g class="solo-antiguo ondas">
  <path d="${ORILLA_N}" transform="translate(0,10)"/><path d="${ORILLA_N}" transform="translate(0,22)" opacity=".5"/>
  <path d="${ORILLA_S}" transform="translate(0,-10)"/>
 </g>
 <path class="orilla" d="${ORILLA_N} M${ORILLA_S.slice(1)}"/>

 <rect class="solo-antiguo puente" x="426" y="474" width="46" height="142" rx="2"/>
 <g class="avenidas">${Object.values(AVENIDAS).map(d=>`<path class="av" d="${d}"/>`).join('')}${Object.values(AVENIDAS).map(d=>`<path class="av2" d="${d}"/>`).join('')}</g>
 <path class="solo-antiguo baranda" d="M426,480v130M472,480v130"/>
</g>

<g class="rotulos">
 ${rotCalles}
 <text class="rot av-t" x="96" y="240">Avenida Central</text>
 <text class="rot av-t" transform="translate(470,120) rotate(88)">Calle Larga</text>
 <text class="rot" x="676" y="40">Parque del cerro</text>
 <text class="rot agua-t"><textPath href="#curso-rio" startOffset="10%">Río Claro</textPath></text>
 <text class="rot agua-t solo-antiguo"><textPath href="#curso-rio" startOffset="66%">Río Claro</textPath></text>
</g>

<g class="solo-antiguo adornos">
 <g class="rosa" transform="translate(944,86)">
  <circle class="fondo-rosa" r="30"/><circle r="22"/>
  <path class="oscura" d="M0-30L5 0H-5Z"/><path class="clara" d="M0 30L5 0H-5Z"/>
  <path d="M-22 0H22"/>
  <text x="0" y="-36" text-anchor="middle">N</text>
 </g>
 <g class="cartela" transform="translate(160,30)">
  <rect class="fondo-cartela" x="-8" y="-4" width="236" height="52"/>
  <text x="110" y="20" text-anchor="middle">Barrio de ejemplo</text>
  <path d="M40,34h120M40,31v6M80,32v4M120,31v6M160,32v4"/>
  <text class="chico" x="170" y="38">un paseo</text>
 </g>
</g>
<rect class="solo-antiguo" width="1000" height="700" filter="url(#grano)" pointer-events="none"/>
<rect class="solo-antiguo" width="1000" height="700" fill="url(#vineta)" pointer-events="none"/>
<rect class="solo-antiguo marco" x="6" y="6" width="988" height="688"/>
</svg>`;
}

// La inicial es la de "la otra persona": quien te lo encargó o a quien se lo encargaste.
const quien=m=>m.para!==YO?m.para:m.de;
function marcadorHTML(m,{animar=false}={}){
  const p=P[quien(m)];
  const ini=m.estado==='hecha'?ico('check',18):esc(p.n[0]);
  return `<button class="mk ${esc(m.estado)}${animar?' soltar':''}" data-id="${esc(m.id)}" style="--c:${p.c};left:${m.x}px;top:${m.y}px" aria-label="${esc(m.t)}, de ${esc(P[m.de].n)} para ${esc(p.n)}">
<span class="mk-pin"><span class="mk-ini">${ini}</span></span>
<span class="mk-ico">${ico(m.tipo)}</span>
${m.estado==='atrasada'?'<span class="mk-alerta">!</span>':''}
${m.estado==='nuevo'?'<span class="mk-pulso"></span>':''}
</button>`;
}

function quienHTML(m){
  const de=P[m.de],para=P[m.para];
  const txt=m.de===m.para?`<b>${esc(de.n)}</b>${m.de===YO?' (tú)':''}`:`<b>${esc(de.n)}</b> → <b>${m.para===YO?'para ti':esc(para.n)}</b>`;
  return `<div class="t-quien"><span class="avatar" style="--c:${de.c}">${esc(de.n[0])}</span><span>${txt}</span></div>`;
}

function tarjetaHTML(m){
  const acc=m.estado==='nuevo'
    ?`<button class="btn prim" data-acc="aceptar">Aceptar encargo</button><button class="btn" data-acc="rechazar">Rechazar</button>`
    :m.estado==='hecha'?`<span class="t-quien">${ico('check')} Cumplida</span>`
    :`<button class="btn prim" data-acc="completar">${ico('check',16)} Completar</button><button class="btn" data-acc="ruta">Trazar ruta</button>`;
  return `${quienHTML(m)}
<h3>${esc(m.t)}</h3>
<div class="t-meta"><span>${ico('lugar')} ${esc(m.lugar)}</span><span>${ico('reloj')} ${esc(m.cuando)}</span><span class="xp">+${m.xp} XP</span></div>
${m.nota?`<p class="t-nota">${esc(m.nota)}</p>`:''}
<ul class="pasos">${m.pasos.map(([s,ok])=>`<li class="${ok?'ok':''}">${esc(s)}</li>`).join('')}</ul>
<div class="acciones">${acc}</div>`;
}

function previaHTML(m){
  return `${quienHTML(m)}<h3 style="font-size:18px">${esc(m.t)}</h3><div class="t-meta" style="margin:4px 0 0"><span>${ico('reloj')} ${esc(m.cuando)}</span><span class="xp">+${m.xp} XP</span></div>${m.nota?`<p class="t-nota" style="margin:6px 0 0">${esc(m.nota)}</p>`:''}`;
}

function chispas(cont,x,y,color){
  for(let k=0;k<14;k++){
    const a=k/14*Math.PI*2,r=40+(k%3)*18,s=document.createElement('span');
    s.className='chispa';s.style.cssText=`left:${x}px;top:${y}px;--c:${color};--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r}px`;
    cont.appendChild(s);setTimeout(()=>s.remove(),800);
  }
}

window.Mizzo={quien,esc,P,YO,ICON,ico,BASE,MISIONES,mapaSVG,marcadorHTML,tarjetaHTML,previaHTML,quienHTML,chispas};
}
