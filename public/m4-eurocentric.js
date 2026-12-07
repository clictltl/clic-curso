// M4-02: linha do tempo eurocêntrica da Idade Média e pergunta final sem caixa.
// Os textos originais de curso.json são preservados integralmente.
const el=(tag,attrs={},...kids)=>{
  const node=document.createElement(tag);
  for(const [key,value]of Object.entries(attrs))node.setAttribute(key,String(value));
  node.append(...kids.flat().filter(kid=>kid!=null));
  return node;
};

const SVG_NS='http://www.w3.org/2000/svg';
const svgEl=(tag,attrs={},...kids)=>{
  const node=document.createElementNS(SVG_NS,tag);
  for(const [key,value]of Object.entries(attrs))node.setAttribute(key,String(value));
  node.append(...kids.flat().filter(kid=>kid!=null));
  return node;
};

const MARKS=[
  {date:'476',label:'Queda do Império Romano do Ocidente'},
  {date:'Séc. VIII a IX',label:'Consolidação do feudalismo (feudos e castelos)'},
  {date:'1095',label:'Início das Cruzadas'},
  {date:'1347',label:'Peste bubônica'},
  {date:'1453',label:'Queda de Constantinopla'}
];

function arrowHead(direction){
  const isDown=direction==='down';
  const path=isDown?'M3 3 L10 11 L17 3':'M3 3 L11 10 L3 17';
  return svgEl('svg',{
    class:`m4e-arrow m4e-arrow-${direction}`,
    viewBox:isDown?'0 0 20 14':'0 0 14 20',
    width:isDown?20:14,
    height:isDown?14:20,
    'aria-hidden':'true',
    focusable:'false'
  },svgEl('path',{
    d:path,
    fill:'none',
    stroke:'currentColor',
    'stroke-width':'2.8',
    'stroke-linecap':'round',
    'stroke-linejoin':'round'
  }));
}

function buildTimeline(){
  const list=el('ol',{class:'m4e-track'},...MARKS.map((mark,index)=>{
    const axis=el('div',{class:'m4e-axis','aria-hidden':'true'},
      el('span',{class:'m4e-dot'}),
      index===MARKS.length-1?arrowHead('right'):null
    );
    return el('li',{class:'m4e-mark'},
      el('span',{class:'m4e-date'},mark.date),
      axis,
      el('span',{class:'m4e-label'},mark.label)
    );
  }));
  list.append(arrowHead('down'));
  return el('figure',{
    class:'m4e-timeline',
    role:'group',
    'aria-label':'Linha do tempo linear tradicional da Idade Média europeia, de 476 a 1453'
  },list);
}

export function composeM4Eurocentric(body,screen){
  if(screen.code!=='M4-02'||body.classList.contains('m4-eurocentric-screen'))return false;
  const heading=body.querySelector('h1');
  const intro=body.querySelector(':scope > p');
  const highlight=body.querySelector('[data-name="Frase em destaque (compacta)"]');
  const questionText=highlight?.querySelector('p')?.textContent.trim();
  if(!heading||!intro||!questionText)return false;

  heading.classList.add('m4e-heading');
  intro.classList.add('m4e-intro');
  const timeline=buildTimeline();
  const question=el('p',{class:'m4e-question'},questionText);

  body.classList.add('m4-eurocentric-screen');
  body.replaceChildren(heading,intro,timeline,question);
  return true;
}
