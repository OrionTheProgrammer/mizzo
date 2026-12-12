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
function mapaSVG(){
  let b='',i=0;
  const fila=(y0,y1)=>{for(let y=y0;y<y1;y+=64)for(let x=12;x<1000;x+=76){i++;
    if(x>600&&x<870&&y>40&&y<260)continue;
    if(x>120&&x<200&&y>300&&y<400)continue;
    const w=62-(i*7%11),h=50-(i*5%9);
    b+=`<rect class="mz" x="${x+7}" y="${y+7}" width="${w}" height="${h}" rx="3"/>`;}};
  fila(16,430);fila(616,700);
  return `<svg class="mapa-svg" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">
<defs>
 <pattern id="rayas" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><rect width="9" height="9" fill="#cfbd93"/><path d="M0 4.5h9" stroke="#8d7049" stroke-width="1"/></pattern>
 <pattern id="arboles" width="24" height="22" patternUnits="userSpaceOnUse"><rect width="24" height="22" fill="#d5c495"/><path d="M7 14c-3.5 0-3.5-5.5 0-5.5 0-3.5 6-3.5 6 0 3.5 0 3.5 5.5 0 5.5z" fill="#c7b47f" stroke="#5f4c2c" stroke-width="1"/><path d="M10 14v4" stroke="#5f4c2c"/></pattern>
 <filter id="tinta" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.5"/></filter>
</defs>
<rect class="fondo" width="1000" height="700"/>
<g class="trazo">
 ${b}
 <path class="agua" d="M0,452 C180,430 300,520 500,492 S820,410 1000,440 L1000,560 C840,540 660,620 500,604 S200,560 0,590 Z"/>
 <path class="orilla" d="M0,452 C180,430 300,520 500,492 S820,410 1000,440 M1000,560 C840,540 660,620 500,604 S200,560 0,590"/>
 <path class="parque" d="M618,72 C700,50 800,60 858,84 L866,236 C780,262 690,256 626,240 Z"/>
 <path class="parque" d="M128,314 C160,300 196,306 206,320 L202,392 C180,404 140,402 126,390 Z"/>
 <path class="av" d="M0,262 C260,246 560,284 1000,238"/><path class="av2" d="M0,262 C260,246 560,284 1000,238"/>
 <path class="av" d="M452,0 C440,180 470,360 448,700"/><path class="av2" d="M452,0 C440,180 470,360 448,700"/>
 <path class="av" d="M0,96 C200,120 300,220 452,262"/><path class="av2" d="M0,96 C200,120 300,220 452,262"/>
 <rect class="puente" x="424" y="470" width="50" height="150" rx="4"/>
</g>
<g>
 <text class="rot" x="560" y="232">Avenida Central</text>
 <text class="rot" x="470" y="40">Calle Larga</text>
 <text class="rot" x="664" y="158">Parque del cerro</text>
 <text class="rot agua-t" x="140" y="536">Río Claro</text>
 <g class="solo-antiguo rosa" transform="translate(930,96)"><circle r="34"/><circle r="26"/><path d="M0-44 L7-7 0 0-7-7Z M0 44 L7 7 0 0-7 7Z M-44 0 L-7-7 0 0-7 7Z M44 0 L7-7 0 0 7 7Z"/><text class="rot" x="-7" y="-50">N</text></g>
 <g class="solo-antiguo"><text class="rot" x="560" y="684" style="font-style:italic">Barrio de ejemplo · escala de un paseo</text></g>
</g>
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
