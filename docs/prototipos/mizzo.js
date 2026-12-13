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
// Una sola geometría; cada estilo suma sus propias capas (.solo-moderno / .solo-antiguo).
const ORILLA_N='M0,452 C180,430 300,520 500,492 S820,410 1000,440';
const ORILLA_S='M1000,560 C840,540 660,620 500,604 S200,560 0,590';
const CERRO={x:742,y:158};
function mapaSVG(){
  let mz='',piscinas='',casas='',i=0;
  const fila=(y0,y1)=>{for(let y=y0;y<y1;y+=64)for(let x=12;x<1000;x+=76){i++;
    if(x>600&&x<870&&y>40&&y<260)continue;
    if(x>120&&x<200&&y>300&&y<400)continue;
    const w=62-(i*7%11),h=50-(i*5%9),X=x+7,Y=y+7;
    mz+=`<rect class="mz" x="${X}" y="${Y}" width="${w}" height="${h}" rx="3"/>`;
    if(i%3===0)piscinas+=`<rect x="${X+w-19}" y="${Y+6}" width="13" height="9" rx="2.5"/>`;
    // Huellas de casas en el estilo antiguo: dos o tres rectángulos de tinta por manzana.
    const n=2+i%2;for(let k=0;k<n;k++){const cw=10+(i+k*5)%7,ch=8+(i*3+k)%6;
      casas+=`<rect x="${X+5+k*(w-12)/n}" y="${Y+(k%2?h-ch-5:5)}" width="${cw}" height="${ch}"/>`;}
  }};
  fila(16,430);fila(616,700);

  // Palmeras a lo largo de la playa (moderno).
  const palmas=[[40,442],[130,434],[250,463],[352,486],[560,478],[655,452],[770,428],[880,420],[965,428],
    [960,566],[860,560],[652,112],[846,120],[700,226],[818,214],[150,336],[186,384],[700,598],[600,616],[350,590],[210,574],[80,594]]
    .map(([x,y],k)=>`<g transform="translate(${x},${y}) scale(${.9+k%3*.15})"><path d="M0 0q${k%2?2:-2}-7 1-15"/><path d="M1-15q-7-4-12 1M1-15q7-4 12 1M1-15q-4-6-10-6M1-15q4-6 10-6M1-15q-1-6 2-9"/></g>`).join('');

  // Cerro: curvas de nivel y sombreado a plumilla del lado sur-este (antiguo).
  let curvas='',plumilla='';
  for(let r=0;r<4;r++){const rx=112-r*24,ry=76-r*16;
    curvas+=`<ellipse cx="${CERRO.x+r*3}" cy="${CERRO.y-r*4}" rx="${rx}" ry="${ry}" transform="rotate(${-6+r*3} ${CERRO.x} ${CERRO.y})"/>`;}
  for(let k=0;k<64;k++){const a=k/64*Math.PI*2,lado=Math.cos(a-.9);if(lado<-.2)continue;
    const r1=.52+(k%3)*.04,r2=r1+.16+lado*.14;
    plumilla+=`M${(CERRO.x+Math.cos(a)*100*r1).toFixed(1)},${(CERRO.y+Math.sin(a)*66*r1).toFixed(1)}L${(CERRO.x+Math.cos(a)*100*r2).toFixed(1)},${(CERRO.y+Math.sin(a)*66*r2).toFixed(1)}`;}

  // Árboles sueltos alrededor del cerro (antiguo).
  const arboles=[[628,96],[646,226],[700,244],[842,226],[860,110],[812,72],[668,70],[618,170],[852,170]]
    .map(([x,y])=>`<g transform="translate(${x},${y})"><path d="M-6 2c-3-6 2-12 6-12s9 6 6 12z"/><path d="M0 2v5"/></g>`).join('');

  return `<svg class="mapa-svg" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">
<defs>
 <pattern id="arboles" width="22" height="20" patternUnits="userSpaceOnUse"><rect width="22" height="20" fill="#c9c497"/><path d="M5 13c-3-5 1-10 5-10s8 5 5 10z" fill="#aaa978" stroke="#4d4228" stroke-width=".9"/><path d="M10 13v4" stroke="#4d4228" stroke-width=".9"/></pattern>
 <filter id="tinta" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.5"/></filter>
 <filter id="acuarela" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".02 .05" numOctaves="3" seed="9"/><feDisplacementMap in="SourceGraphic" scale="9"/><feGaussianBlur stdDeviation="1.2"/></filter>
 <filter id="grano" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="2"/><feColorMatrix values="0 0 0 0 .32  0 0 0 0 .23  0 0 0 0 .12  0 0 0 -.9 .62"/></filter>
 <filter id="manchas" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".006" numOctaves="4" seed="7"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .32  0 0 0 0 .16  0 0 0 -1.6 .95"/></filter>
 <filter id="brillo" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <radialGradient id="vineta" cx="50%" cy="48%" r="72%"><stop offset=".55" stop-color="#5b3e1f" stop-opacity="0"/><stop offset="1" stop-color="#4a3018" stop-opacity=".55"/></radialGradient>
 <linearGradient id="mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1fc8c8"/><stop offset=".55" stop-color="#1590b0"/><stop offset="1" stop-color="#155a92"/></linearGradient>
 <radialGradient id="ocaso" cx="88%" cy="0%" r="80%"><stop offset="0" stop-color="#ff4f8b" stop-opacity=".30"/><stop offset=".5" stop-color="#ff7a45" stop-opacity=".08"/><stop offset="1" stop-color="#ff7a45" stop-opacity="0"/></radialGradient>
 <path id="curso-rio" d="M0,524 C180,500 300,548 500,550 S820,478 1000,502"/>
</defs>
<rect class="fondo" width="1000" height="700"/>
<rect class="solo-antiguo" width="1000" height="700" filter="url(#manchas)"/>

<g class="trazo">
 <g class="manzanas">${mz}</g>
 <g class="solo-antiguo casas">${casas}</g>
 <g class="solo-moderno piscinas">${piscinas}</g>

 <path class="solo-moderno arena" d="${ORILLA_N} M${ORILLA_S.slice(1)}"/>
 <path class="agua" d="${ORILLA_N} L1000,560 ${ORILLA_S.replace('M1000,560 ','')} Z"/>
 <g class="solo-antiguo ondas">
  <path d="${ORILLA_N}" transform="translate(0,9)"/><path d="${ORILLA_N}" transform="translate(0,19)" opacity=".6"/><path d="${ORILLA_N}" transform="translate(0,31)" opacity=".3"/>
  <path d="${ORILLA_S}" transform="translate(0,-9)"/><path d="${ORILLA_S}" transform="translate(0,-19)" opacity=".6"/>
 </g>
 <path class="orilla" d="${ORILLA_N} M${ORILLA_S.slice(1)}"/>
 <g class="solo-moderno destellos"><path d="M90,520h18M300,540h12M560,560h22M720,520h14M880,500h18M640,540h10M200,548h10"/></g>

 <path class="parque" d="M618,72 C700,50 800,60 858,84 L866,236 C780,262 690,256 626,240 Z"/>
 <path class="parque" d="M128,314 C160,300 196,306 206,320 L202,392 C180,404 140,402 126,390 Z"/>
 <g class="solo-antiguo curvas">${curvas}</g>
 <path class="solo-antiguo plumilla" d="${plumilla}"/>
 <g class="solo-antiguo arbol">${arboles}</g>
 <g class="solo-moderno palmas">${palmas}</g>

 <path class="solo-antiguo sendero" d="M698,262 C724,236 690,214 718,192 S770,150 748,118"/>
 <path class="solo-antiguo sendero" d="M0,330 C60,320 90,346 128,350"/>

 <rect class="puente" x="424" y="470" width="50" height="150" rx="4"/>
 <path class="av" d="M0,262 C260,246 560,284 1000,238"/><path class="av2" d="M0,262 C260,246 560,284 1000,238"/>
 <path class="av" d="M452,0 C440,180 470,360 448,700"/><path class="av2" d="M452,0 C440,180 470,360 448,700"/>
 <path class="av" d="M0,96 C200,120 300,220 452,262"/><path class="av2" d="M0,96 C200,120 300,220 452,262"/>
 <path class="solo-antiguo baranda" d="M424,478v134M474,478v134M424,490h-8M424,600h-8M474,490h8M474,600h8"/>
</g>

<rect class="solo-moderno" width="1000" height="700" fill="url(#ocaso)" pointer-events="none"/>

<g class="rotulos">
 <text class="rot" x="96" y="236">Avenida Central</text>
 <text class="rot" x="472" y="40">Calle Larga</text>
 <text class="rot" x="664" y="240">Parque del cerro</text>
 <text class="rot agua-t solo-moderno" x="140" y="536">Río Claro</text>
 <text class="rot agua-t solo-antiguo"><textPath href="#curso-rio" startOffset="8%">Río Claro</textPath></text>
 <text class="rot agua-t solo-antiguo" style="font-size:13px"><textPath href="#curso-rio" startOffset="64%">Río Claro</textPath></text>
</g>

<g class="solo-antiguo adornos">
 <g class="rosa" transform="translate(888,384)">
  <circle class="fondo-rosa" r="58"/><circle r="40"/><circle r="33"/>
  <path class="oscura" d="M0-54L6-6 0 0ZM54 0L6 6 0 0ZM0 54L-6 6 0 0ZM-54 0L-6-6 0 0Z"/>
  <path class="clara" d="M0-54L-6-6 0 0ZM54 0L6-6 0 0ZM0 54L6 6 0 0ZM-54 0L-6 6 0 0Z"/>
  <path class="oscura" d="M24-24L3-3 0 0ZM24 24L3 3 0 0ZM-24 24L-3 3 0 0ZM-24-24L-3-3 0 0Z" transform="rotate(8)"/>
  <text x="0" y="-60" text-anchor="middle">N</text>
 </g>
 <g class="cartela" transform="translate(150,28)">
  <rect width="250" height="58"/><rect x="4" y="4" width="242" height="50"/>
  <text x="125" y="27" text-anchor="middle">Barrio de ejemplo</text>
  <path d="M30,42h120M30,39v6M60,40v4M90,39v6M120,40v4M150,39v6"/>
  <text class="chico" x="160" y="46">un paseo</text>
 </g>
 <circle class="mancha" cx="128" cy="190" r="44"/><circle class="mancha" cx="590" cy="660" r="30"/>
</g>
<rect class="solo-antiguo" width="1000" height="700" filter="url(#grano)" pointer-events="none"/>
<rect class="solo-antiguo" width="1000" height="700" fill="url(#vineta)" pointer-events="none"/>
<g class="solo-antiguo marco"><rect x="6" y="6" width="988" height="688"/><rect x="12" y="12" width="976" height="676"/></g>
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
