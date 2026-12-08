import {asset} from './base.js';
// M4-05: fio ondulado com cinco bolotas coloridas; cada bolota e seu texto levam ao passo.
// Os títulos e as frases vêm de curso.json; as legendas de aula são texto novo aprovado no estudo.
const el=(tag,attrs={},...kids)=>{
  const node=document.createElement(tag);
  for(const [key,value]of Object.entries(attrs))node.setAttribute(key,String(value));
  node.append(...kids.flat().filter(kid=>kid!=null));
  return node;
};
const SVG_NS='http://www.w3.org/2000/svg';
const svgEl=(tag,attrs={})=>{
  const node=document.createElementNS(SVG_NS,tag);
  for(const [key,value]of Object.entries(attrs))node.setAttribute(key,String(value));
  return node;
};

const STEPS=[
  {aula:'Aula 1',bolota:asset('/assets/composicao/bolota-vermelha.svg'),path:'/modulo-4/passo-1-cotidiano-do-estudante/',y:82,w:50},
  {aula:'Aula 2',bolota:asset('/assets/composicao/bolota-azul.svg'),path:'/modulo-4/passo-2-pesquisa/',y:34,w:48},
  {aula:'Aula 3',bolota:asset('/assets/figma-97b0291f-45b5-4396-a6df-c07a223a4d7d.svg'),path:'/modulo-4/passo-3-incomodos-revisitados/',y:106,w:50},
  {aula:'Aulas 4 e 5',bolota:asset('/assets/composicao/bolota-amarela.svg'),path:'/modulo-4/usar-editar-criar/',y:38,w:52},
  {aula:'Aulas 5 e 6',bolota:asset('/assets/composicao/bolota-laranja.svg'),path:'/modulo-4/avaliacao-autentica/',y:92,w:50}
];
const VIEW_W=1000,VIEW_H=150,START_Y=108,END_Y=68;

// Curva suave (Catmull-Rom convertida em Bézier) passando pelo centro das cinco bolotas.
function wavePath(){
  const pts=[[0,START_Y],...STEPS.map((step,i)=>[100+i*200,step.y+0]),[VIEW_W,END_Y]];
  let d=`M${pts[0][0]},${pts[0][1]}`;
  for(let i=0;i<pts.length-1;i++){
    const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
    const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6];
    const c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];
    d+=` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
  }
  return d;
}

export function composeM4FiveSteps(body,screen){
  if(screen.code!=='M4-05'||body.classList.contains('m4-steps-screen'))return false;
  const heading=body.querySelector('h1');
  const intro=body.querySelector(':scope > p');
  const items=[...body.querySelectorAll('[data-name="Item com bolota"]')];
  if(!heading||!intro||items.length!==STEPS.length)return false;
  const texts=items.map(item=>[...item.querySelectorAll('[data-name="texto"] > p')].map(p=>p.textContent.trim()));
  if(texts.some(pair=>pair.length!==2))return false;

  heading.classList.add('m4s-heading');
  intro.classList.add('m4s-intro');

  const wave=svgEl('svg',{class:'m4s-wave',viewBox:`0 0 ${VIEW_W} ${VIEW_H}`,preserveAspectRatio:'none','aria-hidden':'true',focusable:'false'});
  wave.append(svgEl('path',{d:wavePath(),fill:'none',stroke:'currentColor','stroke-width':'3','stroke-linecap':'round','stroke-linejoin':'round','vector-effect':'non-scaling-stroke'}));

  const list=el('ol',{class:'m4s-track'},...STEPS.map((step,i)=>{
    const [title,phrase]=texts[i];
    const bolota=el('span',{class:'m4s-bolota',style:`--y:${(step.y/VIEW_H*100).toFixed(2)}%;--w:${step.w}px`},
      el('img',{src:step.bolota,alt:'',width:step.w,draggable:'false','data-invite':'',style:`--invite-delay:${(i*.35).toFixed(2)}s`}));
    const link=el('a',{class:'m4s-link',href:step.path,'data-route':''},
      bolota,
      el('span',{class:'m4s-text'},
        el('span',{class:'m4s-aula'},step.aula),
        el('strong',{class:'m4s-title'},title),
        el('span',{class:'m4s-phrase'},phrase)));
    return el('li',{class:'m4s-step'},link);
  }));

  const figure=el('div',{class:'m4s-figure'},wave,list);
  body.classList.add('m4-steps-screen');
  body.replaceChildren(heading,intro,figure);
  return true;
}
