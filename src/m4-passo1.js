import {asset} from './base.js';
// M4-06: tela-passo do Passo 1, com quatro partes percorridas por Continuar e Voltar (modelo de M3-09).
// Reúne as antigas M4-06 e M4-07 (esta com o ofício do historiador, antes M4-08). O texto vem do curso.json,
// sem reescrita; só os nomes das partes, a legenda "Aula 1" e os rótulos "vestígios" e "narrativa" são novos (aprovados).
const SVG_NS='http://www.w3.org/2000/svg';
const ASSETS=asset('/assets/composicao/');
const GREEN=asset('/assets/figma-97b0291f-45b5-4396-a6df-c07a223a4d7d.svg');
// Vermelho, azul, verde, amarelo e laranja, na ordem do percurso dos cinco passos.
export const BOLOTAS=[
  {src:ASSETS+'bolota-vermelha.svg',w:22,h:19},
  {src:ASSETS+'bolota-azul.svg',w:22,h:19},
  {src:GREEN,w:21,h:22},
  {src:ASSETS+'bolota-amarela.svg',w:22,h:19},
  {src:ASSETS+'bolota-laranja.svg',w:22,h:19}
];
const PARTS=['O princípio','A primeira aula','Reações da turma','O ofício do historiador'];
const BACK_KEY='clic-avamec:m4-voltou';
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

export const el=(tag,attrs={},...kids)=>{
  const node=document.createElement(tag);
  for(const [key,value] of Object.entries(attrs))node.setAttribute(key,String(value));
  node.append(...kids.flat().filter(kid=>kid!=null));
  return node;
};
export const svg=(tag,attrs={},...kids)=>{
  const node=document.createElementNS(SVG_NS,tag);
  for(const [key,value] of Object.entries(attrs))node.setAttribute(key,String(value));
  node.append(...kids.flat(2).filter(kid=>kid!=null));
  return node;
};
export const bolota=(index,className='m4p1-bolota')=>{
  const b=BOLOTAS[index];
  return el('img',{class:className,src:b.src,alt:'',width:b.w,height:b.h,draggable:'false'});
};
// Trecho com destaque em um pedaço do texto, preservando o resto sem alteração.
export const emphasize=(text,phrases,className)=>{
  const parts=[text];
  for(const phrase of phrases){
    const at=parts.findIndex(part=>typeof part==='string'&&part.includes(phrase));
    if(at<0)continue;
    const raw=parts[at],cut=raw.indexOf(phrase);
    parts.splice(at,1,raw.slice(0,cut),el('strong',{class:className},phrase),raw.slice(cut+phrase.length));
  }
  return parts.filter(part=>part!=='');
};
const arrow=(direction)=>{
  // Seta de traço: horizontal para a direita (curta ou longa), vertical para baixo ou para cima.
  const spec={
    right:['0 0 50 18','M1,9 H47 M40,2 L48,9 L40,16','2','right'],
    wide:['0 0 96 34','M2,17 H91 M77,4 L92,17 L77,30','3.4','right'],
    down:['0 0 18 50','M9,1 V47 M2,40 L9,48 L16,40','2','down'],
    up:['0 0 18 50','M9,49 V3 M2,10 L9,2 L16,10','2','up']
  }[direction];
  return svg('svg',{class:`m4p1-arrow m4p1-arrow-${spec[3]}`,viewBox:spec[0],'aria-hidden':'true',focusable:'false'},
    svg('path',{d:spec[1],fill:'none',stroke:'currentColor','stroke-width':spec[2],'stroke-linecap':'round','stroke-linejoin':'round'}));
};

// Folha de papel: com linhas numeradas de 1 a 10 ou em branco (a terceira leva a linha do tempo).
function sheet(kind){
  const paper=el('div',{class:`m4p1-sheet m4p1-sheet-${kind}`,'aria-hidden':'true'});
  if(kind==='timeline'){
    const track=el('div',{class:'m4p1-sheet-track'},el('span',{class:'m4p1-thread'}),...BOLOTAS.map((_,i)=>{
      const b=bolota(i,'m4p1-bolota m4p1-sheet-dot');b.style.setProperty('--x',`${17+i*18.5}%`);return b;
    }));
    paper.append(track);
    return paper;
  }
  const color=kind==='mine'?'#c8c8c8':'#b0c4de';
  const lines=Array.from({length:10},(_,i)=>{
    const y=34.5+25*i;
    return [
      svg('text',{x:12.5,y:y-4,'font-size':11,fill:'#a0a0a0','font-family':'Rubik, sans-serif'},String(i+1)),
      svg('rect',{x:36.5,y:y-.75,width:170,height:1.5,fill:color})
    ];
  });
  paper.append(svg('svg',{viewBox:'0 0 230 290',focusable:'false'},lines));
  return paper;
}

// Linha do tempo de cinco marcos (parte 4), com fio e as cinco bolotas coloridas.
const colorTimeline=()=>el('div',{class:'m4p1-line5','aria-hidden':'true'},el('span',{class:'m4p1-thread'}),...BOLOTAS.map((_,i)=>bolota(i,'m4p1-bolota m4p1-line5-dot')));

function partOne(paragraph){
  const sentences=paragraph.split(/(?<=\.)\s+/);
  if(sentences.length!==3)return null;
  const [lead,highlight,close]=sentences;
  return el('div',{class:'m4p1-part m4p1-part-1','data-part':'0',hidden:''},
    el('p',{class:'m4p1-lead'},lead),
    el('div',{class:'m4p1-pull'},el('span',{class:'m4p1-pull-bar','aria-hidden':'true'}),
      el('p',{class:'m4p1-pull-text'},...emphasize(highlight,['real, pessoal e afetivamente próxima'],'m4p1-em'))),
    el('p',{class:'m4p1-close'},close));
}

function partTwo(opening,items,challenge){
  const captions=[
    el('div',{class:'m4p1-caption'},el('strong',{},items[0][0]),el('p',{},items[0][1])),
    el('div',{class:'m4p1-caption'},el('strong',{},items[1][0]),el('p',{},items[1][1])),
    el('div',{class:'m4p1-caption m4p1-caption-plain'},el('p',{},challenge))
  ];
  const step=(kind,caption,withArrow)=>el('div',{class:'m4p1-step'},
    el('div',{class:'m4p1-step-art'},sheet(kind),withArrow?arrow('right'):null),caption);
  return el('div',{class:'m4p1-part m4p1-part-2','data-part':'1',hidden:''},
    el('p',{class:'m4p1-opening'},opening),
    el('div',{class:'m4p1-steps'},step('mine',captions[0],true),step('theirs',captions[1],true),step('timeline',captions[2],false)));
}

function partThree(title,intro,quotes){
  const bubble=(n,text)=>el('blockquote',{class:`m4p1-bubble m4p1-bubble-${n}`},el('p',{},text),
    el('span',{class:`m4p1-face m4p1-face-${n}`,'aria-hidden':'true'},'🤨'));
  const dots=[1,2,3,4,5].map(n=>el('span',{class:'m4p1-mark','aria-hidden':'true',style:`--n:${n}`}));
  return el('div',{class:'m4p1-part m4p1-part-3','data-part':'2',hidden:''},
    el('h2',{class:'m4p1-sub'},title),
    el('p',{class:'m4p1-intro'},intro),
    el('div',{class:'m4p1-react',role:'group','aria-label':'Duas reações à seleção de cinco momentos para uma linha do tempo'},
      el('div',{class:'m4p1-track','aria-hidden':'true'},el('span',{class:'m4p1-react-line'}),...dots),
      bubble(1,quotes[0]),arrow('down'),
      bubble(2,quotes[1]),arrow('up')));
}

function partFour(title,paragraph,closing){
  const circles=[null,0,null,1,2,null,null,3,4,null].map(color=>color==null?el('span',{class:'m4p1-gray'}):bolota(color,'m4p1-bolota m4p1-circle'));
  const drawing=el('div',{class:'m4p1-draw','aria-hidden':'true'},
    el('div',{class:'m4p1-draw-box'},el('span',{class:'m4p1-draw-label'},'vestígios'),el('div',{class:'m4p1-circles'},...circles)),
    arrow('wide'),
    el('div',{class:'m4p1-draw-box m4p1-draw-narr'},colorTimeline(),el('span',{class:'m4p1-draw-label'},'narrativa')));
  return el('div',{class:'m4p1-part m4p1-part-4','data-part':'3',hidden:''},
    el('h2',{class:'m4p1-sub'},title),
    el('div',{class:'m4p1-office'},
      el('p',{class:'m4p1-office-text'},...emphasize(paragraph,['vestígios','escolhas','critérios explícitos','cinco momentos'],'m4p1-em')),
      drawing),
    el('p',{class:'m4p1-final'},...emphasize(closing,['recorte cultural'],'m4p1-em')));
}

export function composeM4Passo1(body,screen){
  if(screen.code!=='M4-06'||body.classList.contains('m4-passo1-screen'))return false;
  const heading=body.querySelector(':scope > h1');
  const paragraphs=[...body.querySelectorAll(':scope > p')];
  const list=body.querySelector(':scope > [data-name="Lista com bolotas"]');
  const subheads=[...body.querySelectorAll(':scope > h1,:scope > h2')];
  const quotes=[...body.querySelectorAll('.reactions-timeline .timeline-quote > p')].map(p=>p.textContent.trim());
  const closing=body.querySelector(':scope > [data-name="Frase em destaque (compacta)"] p');
  const items=list?[...list.querySelectorAll('[data-name="texto"]')].map(box=>[...box.querySelectorAll(':scope > p')].map(p=>p.textContent.trim())):[];
  // p: [conceito, primeira aula, desafio, reações (abertura), ofício]
  if(!heading||paragraphs.length!==5||items.length!==2||items.some(pair=>pair.length!==2)||subheads.length!==3||quotes.length!==2||!closing)return false;
  const [conceito,aula,desafio,abertura,oficio]=paragraphs.map(p=>p.textContent.trim());
  const one=partOne(conceito);
  if(!one)return false;

  const parts=[
    one,
    partTwo(aula,items,desafio),
    partThree(subheads[1].textContent.trim(),abertura,quotes),
    partFour(subheads[2].textContent.trim(),oficio,closing.textContent.trim())
  ];

  return mountStepScreen(body,heading,{names:PARTS,parts,label:'Passo 1',total:'quatro'});
}

// Esqueleto comum das telas-passo (título, partes, índice à direita, barra de progresso e Continuar/Voltar por partes).
// O Passo 2 reaproveita este montador com o modificador 'm4p2'; sem modificador, o resultado é o do Passo 1.
export function mountStepScreen(body,heading,{names,parts,label,total,modifier=''}){
  heading.classList.add('m4p1-heading');
  const head=el('div',{class:'m4p1-head'},heading);
  const buttons=names.map((name,i)=>{
    const b=el('button',{type:'button',class:'plain m4p1-index-item','aria-controls':'m4p1-stage'},
      el('span',{class:'m4p1-dot','aria-hidden':'true'}),el('span',{class:'m4p1-index-label'},name));
    b.addEventListener('click',()=>go(i));
    b.addEventListener('keydown',event=>{
      if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
      const to=event.key==='ArrowDown'?i+1:event.key==='ArrowUp'?i-1:event.key==='Home'?0:event.key==='End'?names.length-1:null;
      if(to==null||to<0||to>=names.length)return;
      event.preventDefault();event.stopPropagation();go(to);buttons[to].firstChild.focus();
    });
    return el('li',{},b);
  });
  const index=el('nav',{class:'m4p1-index','aria-label':`Partes do ${label}`},el('ol',{},...buttons));
  const count=el('p',{class:'m4p1-count','aria-hidden':'true'});
  const stage=el('div',{class:'m4p1-stage',id:'m4p1-stage','aria-live':'polite'},...parts);
  const root=el('section',{class:'m4p1'+(modifier?' '+modifier:''),'aria-label':`${label}, em ${total} partes`},el('div',{class:'m4p1-main'},count,stage),index);

  // A barra de progresso só existe no documento depois da composição; é buscada quando a tela já está montada.
  let progress=null,base=0;
  const updateProgress=()=>{
    if(!progress){progress=root.closest('.reading')?.querySelector('.composition-position progress')||null;if(progress)base=Number(progress.getAttribute('value'));}
    if(progress)progress.value=base-1+(current+1)/parts.length;
  };
  let current=-1;
  function go(next,animate=true){
    if(next<0||next>=parts.length||next===current)return;
    const forward=next>current;
    current=next;
    parts.forEach((part,i)=>{part.hidden=i!==next;});
    buttons.forEach((li,i)=>{
      const b=li.firstChild;
      b.classList.toggle('on',i===next);b.classList.toggle('done',i<next);
      if(i===next)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
    });
    count.textContent=`Parte ${next+1} de ${parts.length}`;
    root.dataset.part=String(next);
    // A barra de progresso do topo avança com as partes: a última equivale à posição da tela.
    updateProgress();
    if(animate&&!reduced())parts[next].animate([{opacity:0,translate:forward?'0 10px':'0 -6px'},{opacity:1,translate:'0 0'}],{duration:220,easing:'ease-out'});
  }
  root.goPart=go;root.partIndex=()=>current;root.partCount=parts.length;
  // Quem chega pelo Voltar da tela seguinte cai na última parte (o marcador vale por poucos segundos).
  const cameBack=Date.now()-Number(sessionStorage.getItem(BACK_KEY)||0)<4000;
  sessionStorage.removeItem(BACK_KEY);
  go(cameBack?parts.length-1:0,false);
  queueMicrotask(updateProgress);

  body.classList.add('m4-passo1-screen');
  if(modifier)body.classList.add(modifier+'-screen');
  body.replaceChildren(head,root);
  return true;
}


// Continuar e Voltar percorrem as partes antes de sair da tela (setas do teclado também).
function holdNavigation(event){
  const root=document.querySelector('.m4p1');
  if(!root||!root.goPart)return;
  const plain=!(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey);
  let direction=0;
  if(event.type==='click'&&plain&&event.button===0){
    if(event.target.closest('.page-nav>a:last-child'))direction=1;
    else if(event.target.closest('.page-nav>a:first-child'))direction=-1;
  }else if(event.type==='keydown'&&plain&&!event.target.closest('input,textarea,button,a,summary,dialog')){
    if(event.key==='ArrowRight')direction=1;else if(event.key==='ArrowLeft')direction=-1;
  }
  if(!direction)return;
  const at=root.partIndex();
  if((direction>0&&at>=root.partCount-1)||(direction<0&&at<=0))return;
  event.preventDefault();event.stopImmediatePropagation();
  root.goPart(at+direction);
}
if(typeof document!=='undefined'){
  document.addEventListener('click',holdNavigation,true);
  document.addEventListener('keydown',holdNavigation,true);
}
// Registra que a pessoa voltou por Voltar (ou pela seta para a esquerda); só chega aqui quando a tela-passo não reteve o gesto.
const markBack=event=>{
  const plain=!(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey);
  const back=event.type==='click'?(plain&&event.button===0&&event.target.closest('.page-nav>a:first-child')):(plain&&event.key==='ArrowLeft'&&!event.target.closest('input,textarea,button,a,summary,dialog'));
  if(back)try{sessionStorage.setItem(BACK_KEY,String(Date.now()));}catch{}
};
if(typeof document!=='undefined'){
  document.addEventListener('click',markBack,true);
  document.addEventListener('keydown',markBack,true);
}
