// M2-02: três objetos que levam do concreto ao abstrato. O primeiro, as engrenagens de Papert,
// abre o modal "Engrenagens da minha infância" (trechos do prefácio de Mindstorms).
const NS='http://www.w3.org/2000/svg';

function gear(cx,cy,rb,rt,teeth,rot,color,hole){
  const h=Math.max(8,rb*.34),w=rt-rb+4;
  let out='';
  for(let i=0;i<teeth;i++){
    out+=`<rect x="${rb-2}" y="${-h/2}" width="${w}" height="${h}" rx="2" fill="${color}" transform="translate(${cx} ${cy}) rotate(${rot+i*360/teeth})"/>`;
  }
  return out+`<circle cx="${cx}" cy="${cy}" r="${rb}" fill="${color}"/><circle cx="${cx}" cy="${cy}" r="${rb*.35}" fill="${hole}"/>`;
}

const GEARS=`${gear(96,110,36,50,10,0,'#D75930','#e3f1e4')}${gear(166,56,26,38,8,18,'#E9BF49','#e3f1e4')}${gear(222,112,20,30,7,10,'#2A4687','#e3f1e4')}`;
const CODE=`<rect width="300" height="34" fill="#eceaf6"/><circle cx="20" cy="17" r="6" fill="#A53237"/><circle cx="38" cy="17" r="6" fill="#E9BF49"/><circle cx="56" cy="17" r="6" fill="#50A554"/>
<rect x="28" y="54" width="120" height="16" rx="8" fill="#2A4687"/><rect x="48" y="80" width="170" height="16" rx="8" fill="#D75930"/><rect x="48" y="106" width="110" height="16" rx="8" fill="#50A554"/><rect x="28" y="132" width="90" height="16" rx="8" fill="#2A4687"/><rect x="196" y="128" width="70" height="40" rx="10" fill="#E9BF49"/>`;
const NOTE=`<g stroke="#e5cf86" stroke-width="2"><line x1="20" y1="58" x2="280" y2="58"/><line x1="20" y1="92" x2="280" y2="92"/><line x1="20" y1="126" x2="280" y2="126"/><line x1="20" y1="160" x2="280" y2="160"/></g><rect x="36" width="3" height="190" fill="#e8a9a4"/>
<text x="50" y="50" font-family="Rubik,sans-serif" font-size="15" font-weight="500" fill="#3a3a3b">E se eu trocar o 3 por 5?</text><text x="50" y="118" font-family="Rubik,sans-serif" font-size="15" fill="#3a3a3b">testar de novo</text>
<circle cx="256" cy="148" r="20" fill="#D75930"/><text x="256" y="157" text-anchor="middle" font-family="Rubik,sans-serif" font-size="24" font-weight="600" fill="#fff">?</text>`;

function drawing(inner,cls){
  const svg=document.createElementNS(NS,'svg');
  svg.setAttribute('viewBox','0 0 300 190');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.setAttribute('class','m2o-svg');
  svg.innerHTML=inner;
  const card=document.createElement('span');card.className='m2o-card '+cls;card.append(svg);return card;
}
function label(title,caption){
  const wrap=document.createElement('span');wrap.className='m2o-label';
  const t=document.createElement('strong');t.textContent=title;
  const c=document.createElement('small');c.textContent=caption;
  wrap.append(t,c);return wrap;
}
function thread(){const s=document.createElement('span');s.className='m2o-thread';s.setAttribute('aria-hidden','true');return s;}

export function composeM2Objects(body){
  const [heading,intro,quote,closing]=body.children;
  if(body.children.length!==4||heading?.tagName!=='H1'||!quote?.querySelector('p')||closing?.tagName!=='P')throw Error('A tela M2-02 precisa ser conferida com a fonte.');
  quote.querySelector('[data-name="bolinha de canto"]')?.remove();
  quote.classList.add('m2o-quote');intro.classList.add('m2o-intro');closing.classList.add('m2o-closing');

  const gears=document.createElement('button');
  gears.type='button';gears.className='plain m2o-item m2o-gears';gears.setAttribute('aria-haspopup','dialog');
  gears.append(drawing(GEARS,'m2o-gears-card'),label('Engrenagens de Papert','o objeto da infância dele'));
  gears.querySelector('.m2o-label strong').classList.add('m2o-link');
  const hint=document.createElement('span');hint.className='m2o-hint';hint.textContent='ler o trecho';hint.setAttribute('aria-hidden','true');
  gears.append(hint);
  gears.addEventListener('click',()=>document.dispatchEvent(new CustomEvent('clic:open-modal',{detail:{key:'engrenagens',trigger:gears}})));

  const code=document.createElement('div');code.className='m2o-item';
  code.append(drawing(CODE,'m2o-code-card'),label('Código na tela','o personagem em movimento'));
  const note=document.createElement('div');note.className='m2o-item';
  note.append(drawing(NOTE,'m2o-note-card'),label('Hipóteses no caderno','o raciocínio escrito'));

  const row=document.createElement('div');row.className='m2o-row';
  row.append(gears,thread(),code,thread(),note);
  quote.after(row);
  body.classList.add('m2o-screen');
  return true;
}
