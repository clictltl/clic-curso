import {bankingFigure} from './banking-figure.js';
import {historyTimeline} from './history-timeline.js';
import {composeM2Debugging} from './m2-debugging.js';
import {composeM2Literacy} from './m2-literacy.js';
import {composeM2Agency} from './m2-agency.js';
import {composeM2Objects} from './m2-objects.js';
import {composeM3Anatomy} from './m3-anatomy.js';
import {m3OpeningArt} from './m3-opening.js';
import {m4OpeningArt} from './m4-opening.js';
import {composeM3Bridges} from './m3-bridges.js';
import {composeM3Inspire} from './m3-inspire.js';
import {composeM3Closing} from './m3-closing.js';
import {composeM4Eurocentric} from './m4-eurocentric.js';
import {composeM4WorldTimeline} from './m4-world-timeline.js';
import {composeM4Incomodo} from './m4-incomodo.js';
import {composeM4FiveSteps} from './m4-five-steps.js';
import {composeM4Passo1} from './m4-passo1.js';
import {composeM4Passo2} from './m4-passo2.js';
import {composeM4Passo3} from './m4-passo3.js';
import {composeM4Passo4} from './m4-passo4.js';
import {composeM4Passo5} from './m4-passo5.js';
import {composeCursoFim} from './curso-fim.js';
import {composeM4Viva,composeM4SuaVez,composeM4Bastidores,composeM4Levamos} from './m4-fecho.js';
import {heroGraphArt} from './hero-graph.js';
const ASSETS='/assets/composicao/';
const AXIS_NAMES=['pensamento','mundo','cultura'];
// As mesmas cores do menu lateral de cada módulo (module-layout.css).
const MODULE_COLORS=['#e9eaf8','#fee4e2','#dceff6','#f8eac6'];
if(typeof Image!=='undefined')new Image().src=ASSETS+'abertura.png';

function element(tag,attributes={},...children){
  const node=document.createElement(tag);
  for(const [key,value]of Object.entries(attributes))node.setAttribute(key,String(value));
  for(const child of children.flat())if(child!=null)node.append(child instanceof Node?child:document.createTextNode(String(child)));
  return node;
}

function image(file,alt,width,height,className=''){
  return element('img',{src:ASSETS+file,alt,width,height,class:className,decoding:'async'});
}

function plain(node){
  if(typeof node==='string')return node;
  if(Array.isArray(node))return node.map(plain).join('');
  if(!node||typeof node!=='object')return '';
  return node.tag==='br'?' ':plain(node.children||[]);
}

const TLTL_SITE='https://tltlab.org/',TC_SITE='https://www.tc.columbia.edu/';
const brandLink=(href,label,img)=>element('a',{class:'brand-link',href,target:'_blank',rel:'noopener noreferrer','aria-label':`${label} (abre em nova aba)`},img);

function institutions(){
  return element('div',{class:'composition-institutions'},
    brandLink(TLTL_SITE,'Transformative Learning Technologies Lab',element('img',{src:'/assets/logos/tltl.png',alt:'',width:300,height:79,class:'composition-tltl'})),
    brandLink(TC_SITE,'Teachers College, Columbia University',element('img',{src:'/assets/logos/tc-columbia.svg',alt:'',width:270,height:43,class:'composition-tc'})));
}

export function moduleContext(screen,title,position,total){
  return element('div',{class:'position composition-position'},
    element('div',{class:'composition-heading'},
      element('div',{class:'composition-module-name'},element('p',{},`Módulo ${screen.module}`),element('h2',{},title)),institutions()),
    element('progress',{value:position,max:total,'aria-label':`Posição no módulo ${screen.module}`}));
}

function home(data,resume){
  const next=data.screens.find(screen=>screen.code==='E2');
  const copy=element('div',{class:'hero-copy'},
    element('img',{src:'/assets/logo-clic.svg',alt:'CLIC',width:76,height:46,class:'hero-clic-logo'}),
    element('h1',{},'Como integrar Computação ',element('br'),'ao Currículo'),
    element('h2',{},'Olá! Que bom ter você aqui.'),
    element('p',{},'Nosso objetivo é ajudar você a desmistificar a computação e a enxergá-la como uma aliada concreta da sua prática docente, oferecendo a você um caminho para planejar, adaptar e vivenciar sequências didáticas interdisciplinares alinhadas à BNCC Computação, no ritmo e no contexto da sua sala de aula.'),
    element('div',{class:'hero-actions'},
      resume?element('a',{href:resume.path,'data-route':'',class:'pill hero-start'},'Continuar de onde parei'):null,
      element('a',{href:next.path,'data-route':'',class:resume?'pill secondary':'pill hero-start'},resume?'Começar do início':'Começar o percurso')));
  const credits=element('div',{class:'hero-institutions'},
    element('p',{},element('a',{href:'https://clic.tltlab.org/',target:'_blank',rel:'noopener noreferrer'},'Computação Integrada ao Currículo'),element('br'),
      element('a',{href:'https://tltlab.org/',target:'_blank',rel:'noopener noreferrer'},'Transformative Learning Technologies Lab'),element('br'),'Teachers College, Columbia University'),
    element('div',{class:'hero-institution-marks'},
      brandLink(TLTL_SITE,'Transformative Learning Technologies Lab',element('img',{src:'/assets/logos/tltl.png',alt:'',width:300,height:79,class:'hero-mark-tltl'})),
      brandLink(TC_SITE,'Teachers College, Columbia University',element('img',{src:'/assets/logos/tc-columbia.svg',alt:'',width:270,height:43,class:'hero-mark-tc'}))));
  return element('div',{class:'composition-home'},
    element('div',{class:'hero-main'},copy,heroGraphArt()),credits);
}

function introduction(){
  return element('div',{class:'composition-introduction'},
    element('div',{class:'introduction-lead'},element('h1',{},'O que você ',element('br'),'vai encontrar'),
      element('h2',{},'A computação é uma nova forma de se expressar, de criar e de ler o mundo.')),
    element('div',{class:'introduction-copy'},
      element('p',{},'Acreditamos que a tecnologia na escola vai muito além de ensinar a usar programas ou decorar códigos.'),
      element('p',{},'Ela conversa diretamente com a sua área, seja ela Linguagens, Matemática, Ciências Sociais e Humanas ou da Natureza.'),
      element('p',{},'Tudo o que você verá por aqui nasceu da escuta atenta das nossas formações pelo país, levando em conta a realidade das salas de aula brasileiras, seus desafios do dia a dia e, acima de tudo, a enorme capacidade de transformação que cada docente carrega consigo.')));
}

// Grandes compreensões: lista que abre uma por vez, com o clique sinalizado.
const UNDERSTANDING_MARKERS=['bolota-laranja.svg','bolota-amarela.svg','bolota-vermelha.svg','bolota-lilas.svg','bolota-azul.svg'];

function understandings(screen,data){
  const heading=screen.body.find(node=>node.tag==='h1');
  const lead=screen.body.find(node=>node.tag==='p');
  if(!heading||!lead)throw Error('A tela das grandes compreensões precisa ser conferida com a fonte.');
  const entries=data.understandings.map((item,index)=>{
    const button=element('button',{type:'button',class:'plain understanding-toggle',id:`understanding-button-${index}`,'aria-controls':`understanding-body-${index}`},
      image(UNDERSTANDING_MARKERS[index%UNDERSTANDING_MARKERS.length],'',26,22,'understanding-marker'),
      element('span',{class:'understanding-name'},item.title.replace(/^\d+\.\s*/,'')),
      element('span',{class:'understanding-sign','aria-hidden':'true'}));
    const body=element('div',{class:'understanding-body',id:`understanding-body-${index}`,role:'region','aria-labelledby':`understanding-button-${index}`},element('p',{},item.text));
    return {button,body,node:element('li',{class:'understanding-item'},element('h2',{},button),body)};
  });
  function open(selected){
    entries.forEach(({button,body,node},index)=>{
      const isOpen=index===selected;
      button.setAttribute('aria-expanded',String(isOpen));body.hidden=!isOpen;node.classList.toggle('is-open',isOpen);
    });
  }
  entries.forEach(({button,node},index)=>{
    button.addEventListener('click',()=>open(button.getAttribute('aria-expanded')==='true'?-1:index));
    // Com o quadro aberto, o clique em qualquer parte dele fecha; selecionar texto não fecha.
    node.addEventListener('click',event=>{
      if(button.contains(event.target)||!node.classList.contains('is-open')||String(getSelection()))return;
      open(-1);
    });
  });
  open(0);
  return element('div',{class:'composition-understandings'},
    element('div',{class:'understandings-lead'},element('h1',{},plain(heading)),element('p',{},plain(lead))),
    element('div',{class:'understandings-list'},element('p',{class:'understandings-hint'},'Clique em uma compreensão para ler.'),
      element('ul',{role:'list'},...entries.map(entry=>entry.node))));
}

export const isOpening=code=>/^M\d-00$/.test(code||'');

// Abertura de módulo: tela inteira na cor do módulo, sem o menu lateral.
function opening(screen){
  const heading=plain(screen.body.find(node=>node.tag==='h1'));
  const paragraphs=screen.body.filter(node=>node.tag==='p');
  const split=heading.indexOf(': ');
  if(split<0||!paragraphs.length)throw Error(`A abertura ${screen.code} precisa ser conferida com a fonte.`);
  const container=element('div',{class:'composition-opening'},
    element('div',{class:'opening-brands'},
      element('a',{href:'/boas-vindas/','data-route':'','aria-label':'CLIC, início do curso'},element('img',{src:'/assets/logo-clic.svg',alt:'CLIC',width:140,height:84,class:'opening-logo'})),
      institutions()),
    element('div',{class:'opening-main'},
      element('div',{class:'opening-copy'},
        element('h1',{},element('span',{class:'opening-eyebrow'},heading.slice(0,split)),element('span',{class:'sr-only'},': '),element('span',{class:'opening-title'},heading.slice(split+2))),
        ...paragraphs.map(node=>element('p',{},plain(node)))),
      // Aberturas dos módulos: numeral grande ao fundo acompanhando a composição de cada módulo.
      screen.code==='M2-00'?element('div',{class:'opening-art-wrap opening-art-m2'},element('span',{class:'opening-numeral','aria-hidden':'true'},'2'),image('abertura-m2.svg','Uma figura sendo construída peça por peça.',680,580,'opening-art')):
        screen.code==='M3-00'?null:
        screen.code==='M4-00'?m4OpeningArt():
        element('div',{class:'opening-art-wrap opening-art-m1'},element('span',{class:'opening-numeral','aria-hidden':'true'},'1'),image('abertura.png','Desenho em uma malha, blocos de contagem, lápis e cartões conectados.',600,500,'opening-art')),
      // Fileira de bolotas do celular (escondida no desktop): tamanhos e giros irregulares.
      element('div',{class:'opening-dots','aria-hidden':'true'},...['laranja','amarela','azul','lilas'].map(cor=>element('img',{src:`${ASSETS}bolota-${cor}.svg`,alt:'',width:40,height:36})))));
  // No Módulo 3 o desenho é o fundo da tela, fora da grade do texto.
  if(screen.code==='M3-00')container.append(m3OpeningArt());
  return container;
}

function overview(data){
  const topics=[
    ['Breve história e relações com outras áreas.','Computação na Educação Básica.','BNCC Computação.'],
    ['Objetos para-pensar-com.','Construcionismo e computação.','Computação como letramento.'],
    ['Diálogos com as áreas do conhecimento.','Construção de uma sequência didática interdisciplinar.'],
    ['Vivência guiada de uma sequência didática de Computação e História.']
  ];
  const cards=data.summary.map((group,index)=>{
    const card=element('section',{class:'overview-module','aria-labelledby':`overview-title-${index}`},
      element('span',{class:'overview-number','aria-hidden':'true'},String(index+1)),
      element('h2',{id:`overview-title-${index}`},group.title),...topics[index].map(text=>element('p',{},text)),
      element('a',{class:'pill secondary overview-go',href:`/modulo-${index+1}/abertura/`,'data-route':'','aria-label':`Ir para o Módulo ${index+1}: ${group.title}`},`Ir para o Módulo ${index+1}`));
    card.style.setProperty('--overview-color',MODULE_COLORS[index]);
    return card;
  });
  return element('div',{class:'composition-overview'},element('h1',{},'Estrutura geral'),element('div',{class:'overview-modules'},...cards));
}

function axes(screen,data){
  const compact=screen.code==='M1-12';
  const row=element('div',{class:'axes-study-grid'});
  data.axes.forEach((axis,index)=>{
    const [first,...rest]=axis.title.split(' ');
    const card=element('section',{class:`axis-study-card axis-study-${AXIS_NAMES[index]}`,'aria-labelledby':`axis-title-${index}`},
      element('h2',{id:`axis-title-${index}`},first+' ',element('br'),rest.join(' ')));
    card.style.viewTransitionName=`axis-${AXIS_NAMES[index]}`;
    if(!compact)card.append(element('p',{class:'axis-study-definition'},axis.text));
    row.append(card);
  });
  const paragraphs=screen.body.filter(node=>node.tag==='p');
  const heading=compact?'Eixos juntos, não isolados':'Três eixos';
  const lead=compact?'Esses três eixos tratam a computação como um campo inter-relacional.':plain(paragraphs[0]);
  const wrap=element('div',{class:`axes-study${compact?' axes-study-compact':''}`},
    element('h1',{},heading),element('p',{class:'axes-study-lead'},lead),row,
    element('div',{class:'axes-common','aria-hidden':'true'},element('span'),element('span'),element('span'),element('p',{},'Computação')));
  if(compact){
    const ending=element('div',{class:'axes-study-ending'});
    // A primeira explicação já foi distribuída entre os três quadros.
    const finalTexts=[];
    for(const node of screen.body.slice(2)){
      const text=plain(node).trim();
      if(!text)continue;
      if(finalTexts.at(-1)?.endsWith(':'))finalTexts[finalTexts.length-1]+=' '+text;
      else finalTexts.push(text);
    }
    finalTexts.forEach(text=>ending.append(element('p',{},text)));
    ending.style.viewTransitionName='axes-ending';wrap.append(ending);
  }
  return wrap;
}

export function adaptationParts(screen){
  const blocks=screen.body.filter(node=>node.tag!=='h1').map(plain).map(text=>text.trim()).filter(Boolean);
  const first=blocks[0],second=blocks[1];
  const splitA=first.indexOf(' Uma turma'),splitB=second.indexOf(' Conforme');
  if(splitA<0||splitB<0)throw Error('Os trechos de M4-24 precisam ser conferidos com a fonte.');
  return [first.slice(0,splitA),first.slice(splitA+1),second.slice(0,splitB),second.slice(splitB+1),blocks.slice(2).join(' ')];
}

function adaptation(screen,data){
  const texts=adaptationParts(screen);
  const titles=['Ponto de partida','Interesses da turma','Ferramentas e mediação','Novos caminhos','Planejamento em construção'];
  const files=['adaptacao-ponto-partida.png','adaptacao-interesses.png','adaptacao-mediacao.png','adaptacao-mediacao.png','planejamento-aberto.png'];
  const alternatives=['Notícia, filme e pergunta da turma.','Globo e telescópio.','Quadro, lápis e cartões de papel.','Quadro, lápis e cartões de papel.','Caderno aberto com cartões de ideias.'];
  const title=element('h2',{id:'adaptation-title'}),paragraph=element('p');
  const art=image(files[0],alternatives[0],300,250,'adaptation-art');
  const copy=element('section',{class:'adaptation-copy','aria-labelledby':'adaptation-title'},title,paragraph);
  const prev=element('button',{type:'button',class:'plain adaptation-prev','aria-controls':'adaptation-content'},'Anterior');
  const next=element('button',{type:'button',class:'plain adaptation-next','aria-controls':'adaptation-content'},'Próximo trecho');
  const counter=element('span',{class:'adaptation-count'});
  const status=element('span',{class:'sr-only',role:'status','aria-live':'polite','aria-atomic':'true'});
  const reader=element('section',{class:'adaptation-reader',tabindex:'0','aria-roledescription':'carrossel','aria-label':'Possibilidades de adaptação da sequência'},
    element('div',{id:'adaptation-content',class:'adaptation-content'},copy,art),
    element('nav',{class:'adaptation-controls','aria-label':'Trechos do texto'},prev,counter,next),status);
  let index=0;
  function show(announce=false){
    title.textContent=titles[index];paragraph.textContent=texts[index];art.src=ASSETS+files[index];art.alt=alternatives[index];
    counter.textContent=`Trecho ${index+1} de ${texts.length}`;
    prev.setAttribute('aria-disabled',String(index===0));next.setAttribute('aria-disabled',String(index===texts.length-1));
    if(announce)status.textContent=`${counter.textContent}. ${titles[index]}.`;
  }
  function move(delta){if(index+delta<0||index+delta>=texts.length)return;index+=delta;show(true);}
  prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
  reader.addEventListener('keydown',event=>{
    if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
    if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
    event.preventDefault();event.stopPropagation();move(event.key==='ArrowRight'?1:-1);
  });
  const heading=element('div',{class:'adaptation-page-heading'},element('img',{src:data.markers.orange,alt:'',width:24,height:24}),element('h1',{},'O que pode mudar'));
  show();return element('div',{class:'composition-adaptation'},heading,reader);
}

// Fechamento do módulo: lista com as bolotas do CLIC e ilustração ao lado (estudo 15B).
const CLOSINGS={
  'M2-18':{art:'fechamento-m2-caramelo.svg',alt:'Caramelo, o cachorro em pixels, sentado ao lado de uma sequência de blocos de comando e de pegadas.',width:440,height:520}
};
const CLOSING_MARKERS=['bolota-amarela.svg','bolota-vermelha.svg','bolota-lilas.svg'];

function closing(screen){
  const {art,alt,width,height}=CLOSINGS[screen.code];
  const heading=screen.body.find(node=>node.tag==='h1');
  const list=screen.body.find(node=>node.props?.['data-name']==='Bolotas do módulo');
  const bridge=screen.body.filter(node=>node.tag==='p');
  if(!heading||!list)throw Error(`O fechamento ${screen.code} precisa ser conferido com a fonte.`);
  const items=list.children.map((item,index)=>{
    const [title,text]=item.children.find(child=>child.props?.['data-name']==='texto').children;
    return element('li',{},image(CLOSING_MARKERS[index%CLOSING_MARKERS.length],'',34,30,'closing-marker'),
      element('div',{},element('h2',{},plain(title)),element('p',{},plain(text))));
  });
  return element('div',{class:'composition-closing'},
    element('div',{class:'closing-copy'},element('h1',{},plain(heading)),element('ul',{class:'closing-list',role:'list'},...items),
      ...bridge.map(node=>element('p',{class:'closing-bridge'},plain(node)))),
    image(art,alt,width,height,'closing-art'));
}

// Modelo 4: exemplos à esquerda, ideia central e explicação em um bloco à direita.
function textBlocks(body){
  const [title,intro,examples,quote,explanation]=body.children;
  if(!explanation)throw Error('A tela M1-01 precisa ser conferida com a fonte.');
  body.replaceChildren(element('div',{class:'composition-blocks'},title,
    element('div',{class:'blocks-main'},intro,examples),
    element('div',{class:'blocks-aside'},quote,explanation)));
}

const READER_MARKERS=['bolota-vermelha.svg','bolota-amarela.svg','bolota-lilas.svg'];

// Modelo 6: as opções ficam à vista ao lado do texto escolhido.
function tabbedReader(body,screen,data){
  const box=body.querySelector('.carousel');
  const node=screen.body.find(item=>item.props?.['data-carousel']);
  if(!box||!node)throw Error(`A tela ${screen.code} precisa ser conferida com a fonte.`);
  const find=(item,tag)=>typeof item!=='object'?null:item.tag===tag?item:(item.children||[]).map(child=>find(child,tag)).find(Boolean);
  const tabs=data.variants[node.props['data-carousel']].filter(Boolean).map((slide,index)=>{
    const tab=element('button',{type:'button',class:'reader-tab plain'},
      element('img',{src:ASSETS+(screen.code==='M1-07-A'?['bolota-laranja.svg','bolota-amarela.svg','bolota-lilas.svg','bolota-azul.svg'][index]:READER_MARKERS[index%READER_MARKERS.length]),alt:'',width:28,height:28}),
      element('span',{},plain(find(slide,'h2')||find(slide.children?.[0],'p'))));
    tab.addEventListener('click',()=>box.goTo(index));
    return tab;
  });
  const mark=()=>tabs.forEach((tab,index)=>tab.setAttribute('aria-pressed',String(index===Number(box.dataset.index))));
  box.addEventListener('slidechange',mark);mark();
  const layout=element('div',{class:'composition-reader'},element('div',{class:'reader-tabs',role:'group','aria-label':'Abordagens'},...tabs));
  box.before(layout);layout.append(box);
}

function approachDeck(body,screen,data){
  body.classList.add('approach-deck-screen');
  const box=body.querySelector('.carousel');
  const source=screen.body.find(node=>node.props?.['data-carousel']);
  const slides=data.variants[source.props['data-carousel']].filter(Boolean);
  const titles=slides.map(slide=>plain(slide.children[0].children.find(node=>node.tag==='p'||node.tag==='h2')));
  const controls=box.querySelector('.carousel-controls');
  const [previous,counter,next]=controls.children;
  previous.setAttribute('aria-label','Resposta anterior');next.setAttribute('aria-label','Próxima resposta');
  previous.replaceChildren('←');next.replaceChildren('→');
  previous.classList.add('deck-previous');next.classList.add('deck-next');
  const marker=image('bolota-laranja.svg','',48,44,'deck-marker');
  const preview=element('div',{class:'deck-preview','aria-hidden':'true'});
  const stage=element('div',{class:'approach-deck-stage'},preview,previous,next);
  box.before(stage);stage.append(box);box.append(marker);
  controls.remove();
  const caption=element('p',{class:'approach-deck-caption','aria-live':'polite','aria-atomic':'true'});
  stage.after(caption);
  const colors=['bolota-laranja.svg','bolota-amarela.svg','bolota-lilas.svg','bolota-azul.svg'];
  const surfaces=['#fce8df','#fbf0cc','#eeebf8','#e0f0f5'];
  function sync(){
    const index=Number(box.dataset.index);
    marker.src=ASSETS+colors[index];
    box.style.setProperty('--deck-surface',surfaces[index]);
    preview.style.background=surfaces[(index+1)%surfaces.length];
    caption.textContent=`${index+1} de ${slides.length} · ${titles[index]}`;
    preview.hidden=index===slides.length-1;
  }
  box.addEventListener('slidechange',sync);sync();
  let changing=false;
  async function turn(event,delta){
    event.preventDefault();event.stopImmediatePropagation();
    const index=Number(box.dataset.index),target=index+delta;
    if(changing||target<0||target>=slides.length)return;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){box.goTo(target);return;}
    changing=true;
    const options={duration:220,easing:'ease-in-out',fill:'forwards'};
    const motion=[];
    try{
      motion.push(box.animate([{transform:'translateX(0) rotate(0)',opacity:1},{transform:`translateX(${-delta*70}px) rotate(${-delta*2}deg)`,opacity:0}],options));
      await motion[0].finished;
      if(!box.isConnected)return;
      box.goTo(target);
      motion[0].cancel();
      motion.push(box.animate([{transform:`translateX(${delta*70}px) rotate(${delta*2}deg)`,opacity:0},{transform:'translateX(0) rotate(0)',opacity:1}],{duration:320,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'}));
      motion.push(preview.animate([{transform:'translate(0,0) rotate(0deg)'},{transform:'translate(18px,8px) rotate(2deg)'}],{duration:420,easing:'ease-out'}));
      await motion[1].finished;
    }catch(error){if(error.name!=='AbortError')throw error;}
    finally{motion.forEach(animation=>animation.cancel());changing=false;}
  }
  previous.addEventListener('click',event=>turn(event,-1),{capture:true});
  next.addEventListener('click',event=>turn(event,1),{capture:true});
}

function mixedApproaches(body){
  body.classList.add('mixed-approaches-screen');
  const intro=body.querySelector(':scope>p');
  const labels=['Demanda de mercado','Pensamento computacional','Equidade e justiça social','Letramento computacional'];
  const band=element('div',{class:'mixed-approaches-band','aria-label':'Quatro abordagens que se combinam'},
    ...labels.map((label,index)=>element('div',{class:`mixed-approach mixed-approach-${index}`},element('span',{},label))));
  intro.before(band);
  requestAnimationFrame(()=>{
    if(!band.isConnected||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const cards=[...band.children];
    const midpoint=band.clientWidth/2;
    cards.forEach((card,index)=>{
      const destination=getComputedStyle(card).transform;
      const delta=midpoint-card.offsetLeft-card.offsetWidth/2;
      card.animate([
        {transform:`translate(${delta}px,38px) rotate(-3deg)`,opacity:0},
        {transform:`translate(${delta}px,22px) rotate(-3deg)`,opacity:1,offset:.16},
        {transform:destination==='none'?'translate(0,0)':destination,opacity:1}
      ],{duration:760,delay:index*100,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
    });
  });
  const list=body.querySelector('[data-name="Lista com bolotas"]');
  list.removeAttribute('style');list.className='mixed-examples';
  [...list.children].forEach((item,index)=>{
    const copy=item.querySelector('[data-name="texto"]');
    const [title,text]=copy.children;
    item.removeAttribute('style');item.className=`mixed-example mixed-example-${index}`;
    item.replaceChildren(image(index===0?'bolota-laranja.svg':'bolota-lilas.svg','',48,44,'mixed-marker'),
      element('h2',{},title.textContent),element('p',{},text.textContent));
  });
}

function bankingEducation(body){
  body.classList.add('banking-education-screen');
  const [heading,intro,definition,example,authorship]=[...body.children];
  definition.removeAttribute('style');definition.className='banking-definition';
  const paragraph=definition.querySelector('p');
  paragraph.removeAttribute('style');
  paragraph.replaceChildren('Freire chamava de "educação bancária" o modelo em que o professor ',
    element('strong',{},'deposita conteúdo pronto'),' num ',element('strong',{},'estudante passivo'),', sem espaço para questionamento.');
  definition.replaceChildren(paragraph);
  const figure=bankingFigure();
  figure.node.setAttribute('role','presentation');
  const moments=[['receber','Receber','bolota-lilas.svg',example],['produzir','Produzir','bolota-laranja.svg',authorship]];
  const cards=moments.map(([mode,title,marker,text])=>{
    text.removeAttribute('style');
    const panel=element('div',{class:'banking-panel',id:'banking-'+mode},text);
    const button=element('button',{type:'button',class:'plain banking-toggle','aria-controls':'banking-'+mode},
      image(marker,'',22,19),element('span',{class:'banking-title'},title),element('span',{class:'banking-see'},'Ver'));
    return element('section',{class:'banking-card','data-mode':mode},element('h2',{},button),panel);
  });
  const show=mode=>{
    if(body.dataset.state===mode)return;
    body.dataset.state=mode;
    if(mode==='produzir')body.dataset.seen='1';
    cards.forEach(card=>{
      const open=card.dataset.mode===mode;
      card.classList.toggle('open',open);
      card.querySelector('.banking-toggle').setAttribute('aria-expanded',String(open));
      card.querySelector('.banking-panel').hidden=!open;
    });
    figure.play(mode);
  };
  // O cartão inteiro abre o momento; links e balões internos seguem funcionando.
  cards.forEach(card=>card.addEventListener('click',event=>{
    if(!event.target.closest('a,.term,.modal-link'))show(card.dataset.mode);
  }));
  body.revealOpposite=()=>show('produzir');
  body.replaceChildren(heading,intro,definition,element('div',{class:'banking-moments'},cards),figure.node);
  show('receber');
}

// Em M1-09, o primeiro "Continuar" mostra o oposto antes de avançar.
function holdForOpposite(event){
  const body=document.querySelector('.banking-education-screen[data-state="receber"]');
  if(!body||body.dataset.seen)return;
  const click=event.type==='click'&&event.target.closest('.page-nav>a:last-child')&&!(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey);
  const arrow=event.type==='keydown'&&event.key==='ArrowRight'&&!event.target.closest('input,textarea,button,a,summary,dialog');
  if(!click&&!arrow)return;
  event.preventDefault();event.stopImmediatePropagation();
  body.revealOpposite();
}
if(typeof document!=='undefined'){
  document.addEventListener('click',holdForOpposite,true);
  document.addEventListener('keydown',holdForOpposite,true);
}

function bnccIntroduction(body){
  body.classList.add('bncc-introduction-screen');
  const title=element('h1',{},'O que ensinar de computação?');
  const question=element('div',{class:'bncc-question'},
    element('p',{},'Depois de entender o que é computação e por que ensiná-la, falta responder uma pergunta mais prática:'),
    element('p',{class:'bncc-main-question'},'o que, exatamente, professores devem ensinar?'));
  // A marcação mantém o acionador da fonte no título do documento.
  const sourceTerm=element('span',{style:'text-decoration:underline'},'BNCC Computação');
  const cover=element('section',{class:'bncc-document','aria-label':'BNCC Computação, referência curricular'},
    element('p',{class:'bncc-document-label'},'Referência curricular'),
    element('h2',{},sourceTerm),
    element('span',{class:'bncc-document-rule','aria-hidden':'true'}),
    element('p',{},'No Brasil, essa resposta institucional tem nome: BNCC Computação, que organiza o ensino de computação na Educação Básica.'));
  const composition=element('div',{class:'bncc-document-composition'},
    image('bncc-bolota-laranja.svg','',290,220,'bncc-blob bncc-blob-orange'),
    image('bncc-bolota-amarela.svg','',290,220,'bncc-blob bncc-blob-yellow'),
    element('div',{class:'bncc-document-back','aria-hidden':'true'}),cover);
  body.replaceChildren(title,element('div',{class:'bncc-introduction-columns'},question,composition));
}

function suputar(body){
  body.classList.add('suputar-screen');
  const definition=body.querySelector('[data-name="Citação em destaque"]');
  definition.className='suputar-definition';definition.removeAttribute('style');
  definition.replaceChildren(element('p',{},element('strong',{},'Suputar'),' é calcular, estimar, mensurar, mapear e organizar informação, com ou sem eletrônica.'));
  const examples=body.querySelector('[data-name="Exemplos"]');
  examples.className='suputar-examples';examples.removeAttribute('style');
  const files=['suputar-passos.svg','suputar-colheita.svg','suputar-percurso.svg'];
  [...examples.children].forEach((card,index)=>{
    const text=card.querySelector('p').textContent;
    card.removeAttribute('style');card.className='suputar-example';
    card.replaceChildren(image(files[index],'',160,100,'suputar-art'),element('p',{},text));
  });
  const conclusion=body.lastElementChild;
  const text=conclusion.textContent,emphasis='a humanidade pratica há milênios';
  const at=text.indexOf(emphasis);
  if(at>=0)conclusion.replaceChildren(text.slice(0,at),element('strong',{},emphasis),text.slice(at+emphasis.length));
}

function usingAndProgramming(body){
  body.classList.add('using-programming-screen');
  const heading=body.querySelector('h1');heading.classList.add('using-heading');
  heading.replaceChildren('Por que essa distinção importa ',element('br'),'para sua sala de aula?');
  const cards=body.querySelector('[data-name="Cartões fixos"]');
  cards.classList.add('using-comparison');
  const markers=['bolota-laranja.svg','bolota-amarela.svg'];
  [...cards.children].forEach((card,index)=>{
    const top=card.querySelector('[data-name="topo"]');
    const title=top.querySelector('p').textContent;
    const text=card.lastElementChild.textContent;
    card.removeAttribute('style');card.className='using-card';
    card.replaceChildren(image(markers[index],'',48,44,'using-marker'),element('h2',{},title),element('p',{},text));
  });
  const ending=body.lastElementChild;
  ending.classList.add('using-conclusion');
  const text=ending.textContent,phrase='um espaço de autoria também para os seus estudantes',at=text.indexOf(phrase);
  if(at>=0)ending.replaceChildren(text.slice(0,at),element('strong',{},phrase),text.slice(at+phrase.length));
}

// M1-16: as três ideias do módulo como polaroides, com a legenda na borda branca.
function polaroidClosing(body){
  const heading=body.querySelector('h1');
  const list=body.querySelector('[data-name="Bolotas do módulo"]');
  const bridge=[...body.children].filter(node=>node.tagName==='P');
  const art=['tela','aulas','eixos'];
  const cards=[...list.querySelectorAll('[data-name="texto"]')].map((item,index)=>{
    const [title,text]=item.children;
    return element('li',{class:'polaroid polaroid-'+art[index]},
      element('span',{class:'polaroid-tape','aria-hidden':'true'}),
      element('div',{class:'polaroid-photo'},image(`polaroide-${art[index]}.svg`,'',300,280,'polaroid-art')),
      element('h2',{},title.textContent.trim()),element('p',{},text.textContent.trim()));
  });
  body.classList.add('polaroid-screen');
  body.replaceChildren(heading,element('ul',{class:'polaroid-list',role:'list'},...cards),...bridge);
  bridge.forEach(node=>node.classList.add('polaroid-bridge'));
}

// Módulo 2: composições aprovadas no Figma. Os parágrafos originais são só reposicionados,
// para manter estilos, balões e modais.
function moduleTwo(body,code){
  const art=(file,alt,w,h,cls='')=>image(file,alt,w,h,('m2-art '+cls).trim());
  const labels=(list,cls)=>list.map((text,index)=>element('span',{class:`${cls} ${cls}-${index+1}`},text));
  body.classList.add('m2-screen','m2-'+code.slice(3).toLowerCase());
  if(code==='M2-01'){
    const cards=body.querySelector('[data-name="Cartões"]');
    const [board,groups]=[...cards.children];
    // As bolinhas junto aos títulos saem: o desenho já distingue os dois cartões.
    for(const icon of cards.querySelectorAll('img')){let box=icon;while(box.parentElement&&!box.parentElement.textContent.trim())box=box.parentElement;box.remove();}
    board.prepend(element('div',{class:'m2-blackboard','aria-hidden':'true'},element('span',{},'3 × 4 = 12'),element('i',{})));
    groups.prepend(element('div',{class:'m2-seeds'},art('multiplicacao-grupos.svg','Doze sementes organizadas em três grupos de quatro.',425,288)));
    board.after(element('span',{class:'m2-arrow','aria-hidden':'true'},'→'));
    cards.classList.add('m2-compare');
  }
  if(code==='M2-04'){
    const [,text]=body.children;
    const puzzle=element('div',{class:'m2-puzzle'},art('quebra-cabeca.svg','Quebra-cabeça com quatro peças; a última, compartilhar, está sendo encaixada.',680,520),
      ...labels(['exteriorizar','testar','reorganizar','compartilhar'],'m2-piece'));
    text.classList.add('m2-lead');text.after(puzzle);
  }
  if(code==='M2-11'){
    const [,intro,list]=body.children;
    // Título e pergunta de cada critério passam para o lado da parte correspondente da casa.
    const items=[...list.children].map(item=>[...item.querySelectorAll('p')].map(p=>p.textContent.trim()));
    if(items.length!==3||items.some(item=>item.length<2))throw Error('M2-11 precisa ser conferida com a fonte.');
    const cards=items.map(([title,question],index)=>element('div',{class:'m2-criterion m2-criterion-'+['floor','ceiling','walls'][index]},element('h2',{},title),element('p',{},question)));
    intro.classList.add('m2-intro');
    list.replaceWith(element('div',{class:'m2-house'},art('casa-aberta.svg','Uma casa aberta: o piso com três pessoas entrando, quatro paredes separadas e o teto levantado.',590,640,'m2-house-art'),...cards));
    body.append(element('p',{class:'m2-credit'},'Imagem adaptada da que aparece no vídeo ',element('a',{href:'https://youtu.be/Wilvp-_yEs4',target:'_blank',rel:'noopener noreferrer'},'“Piso baixo, teto alto e paredes amplas”'),', da Rede Brasileira de Aprendizagem Criativa.'));
  }
  if(code==='M2-12'){
    const [,intro,list,closing]=body.children;
    intro.classList.add('m2-intro');list.classList.add('m2-marks');closing.classList.add('m2-note');
    list.after(art('colher-de-cha.svg','Uma colher de chá com um pouco de computação.',390,490,'m2-spoon'));
  }
  if(code==='M2-14'){
    body.append(art('malha-flor.svg','O Caramelo em uma malha quadriculada, pintando uma flor com uma sequência de blocos.',535,625,'m2-grid'));
  }
  if(code==='M2-16b'){
    const [,text]=body.children;
    text.after(element('div',{class:'m2-journey'},art('travessia.svg','Um percurso irregular, com voltas, desvios que não deram certo e a chegada.',1110,250),
      ...labels(['errar','testar','ajustar'],'m2-step')));
  }
}

export function composeScreen(body,screen,data,resume){
  const code=screen.code;
  if(code==='M2-08'){composeM2Debugging(body);return false;}
  if(code==='M2-09'){composeM2Literacy(body,screen);return false;}
  if(code==='M2-13'){composeM2Agency(body,screen);return false;}
  if(code==='M3-05'){composeM3Anatomy(body,screen,data);return false;}
  if(code==='M3-01'){composeM3Bridges(body,screen,data);return false;}
  if(code==='M3-17'){composeM3Inspire(body,screen);return false;}
  if(code==='M3-19'){composeM3Closing(body,screen);return false;}
  if(code==='M4-02'){composeM4Eurocentric(body,screen);return false;}
  if(code==='M4-03'){composeM4WorldTimeline(body,screen,data);return false;}
  if(code==='M4-04'){composeM4Incomodo(body,screen);return false;}
  if(code==='M4-05'){composeM4FiveSteps(body,screen);return false;}
  if(code==='M4-06'){composeM4Passo1(body,screen);return false;}
  if(code==='M4-09'){composeM4Passo2(body,screen);return false;}
  if(code==='M4-12'){composeM4Passo3(body,screen,data);return false;}
  if(code==='M4-15'){composeM4Passo4(body,screen,data);return false;}
  if(code==='M4-18'){composeM4Passo5(body,screen);return false;}
  if(code==='F-01'||code==='F-02'){composeCursoFim(body,screen,data);return false;}
  if(code==='M4-23'){composeM4Viva(body,screen);return false;}
  if(code==='M4-25'){composeM4SuaVez(body,screen);return false;}
  if(code==='M4-30'){composeM4Bastidores(body,screen,data);return false;}
  if(code==='M4-31'){composeM4Levamos(body,screen);return false;}
  // Estes dois modelos reorganizam a tela sem trocar os estilos de texto dos módulos.
  if(code==='M1-04'){suputar(body);return false;}
  if(code==='M1-05'){usingAndProgramming(body);return false;}
  if(code==='M1-08'){mixedApproaches(body);return false;}
  if(code==='M1-09'){bankingEducation(body);return false;}
  if(code==='M1-15-A'){historyTimeline(body,data);return false;}
  if(code==='M1-16'){polaroidClosing(body);return false;}
  if(code==='M1-10'){bnccIntroduction(body);return false;}
  if(code==='M1-06'){
    const box=body.querySelector('[data-kind="reflection"]');
    box.classList.add('reflection-thought');
    box.querySelector('h2').prepend(element('span',{class:'reflection-thought-symbol','aria-hidden':'true'},'💭'));
    return false;
  }
  if(code==='M1-01'){textBlocks(body);return false;}
  if(code==='M2-07'){tabbedReader(body,screen,data);return false;}
  if(code==='M2-02'){composeM2Objects(body);return false;}
  if(['M2-01','M2-04','M2-11','M2-12','M2-14','M2-16b'].includes(code)){moduleTwo(body,code);return false;}
  if(code==='M1-07-A'){approachDeck(body,screen,data);return false;}
  let node;
  if(code==='E1')node=home(data,resume);
  else if(code==='E2')node=introduction();
  else if(code==='E3')node=understandings(screen,data);
  else if(code==='E4')node=overview(data);
  else if(isOpening(code))node=opening(screen);
  else if(code==='M1-11-A'||code==='M1-12')node=axes(screen,data);
  else if(code==='M4-24')node=adaptation(screen,data);
  else if(CLOSINGS[code])node=closing(screen);
  if(!node)return false;
  body.classList.add('composed-screen');body.replaceChildren(node);return true;
}

let moving=false;
export const isMoving=()=>moving;

const SMOOTH='cubic-bezier(.65,0,.35,1)';
const SETTLE='cubic-bezier(.22,1,.36,1)';

// O conteúdo da tela que chega sobe de leve, um bloco depois do outro.
function arrive(selector,{delay=0,step=70}={}){
  document.querySelectorAll(selector).forEach((node,index)=>node.animate(
    [{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],
    {duration:520,delay:delay+index*step,easing:SETTLE,fill:'backwards'}));
}

function moduleSheet(color){
  const sheet=element('div',{class:'module-sheet','aria-hidden':'true'});
  sheet.style.background=color;return sheet;
}

// A cor do módulo cresce a partir de um quadro ou botão até preencher a tela.
async function expandInto(origin,color,update){
  const rect=origin.getBoundingClientRect();
  const radius=getComputedStyle(origin).borderRadius;
  const sheet=moduleSheet(color);document.body.append(sheet);
  const area=sheet.getBoundingClientRect();
  const clip=`inset(${rect.top-area.top}px ${area.right-rect.right}px ${area.bottom-rect.bottom}px ${rect.left-area.left}px round ${radius})`;
  try{
    // A cor surge sobre o quadro enquanto ele começa a crescer.
    sheet.animate([{opacity:0},{opacity:1}],{duration:160,easing:'ease-out'});
    await sheet.animate([{clipPath:clip},{clipPath:'inset(0px 0px 0px 0px round 0px)'}],{duration:640,easing:SMOOTH,fill:'forwards'}).finished;
    // A abertura tem o mesmo fundo, então a folha pode sair sem que se perceba.
    update();
    arrive('.opening-brands,.opening-copy>*,.opening-art,.module-opening .page-nav');
  }finally{sheet.remove();}
}

// O texto da abertura sai, a área colorida encolhe para a esquerda e vira o menu.
async function shrinkIntoRail(color,update){
  // O deslocamento vai só nos blocos de texto: um translate no contêiner da abertura faria o
  // desenho de fundo do Módulo 3 (posição absoluta) se ancorar nele e encolher durante a saída.
  const leaving=[
    ...[...document.querySelectorAll('.composition-opening')].map(node=>node.animate([{opacity:1},{opacity:0}],{duration:220,easing:'ease-in',fill:'forwards'})),
    ...[...document.querySelectorAll('.composition-opening .opening-brands,.composition-opening .opening-copy,.module-opening .page-nav')]
      .map(node=>node.animate([{translate:'0 0'},{translate:'-24px 0'}],{duration:220,easing:'ease-in',fill:'forwards'}))];
  await Promise.all(leaving.map(animation=>animation.finished));
  const sheet=moduleSheet(color);document.body.append(sheet);
  try{
    update();
    const rail=document.querySelector('.module-rail');
    const width=rail?rail.getBoundingClientRect().width:0;
    const shrink=sheet.animate([{clipPath:'inset(0px 0px 0px 0px)'},{clipPath:`inset(0px ${innerWidth-width}px 0px 0px)`}],{duration:700,easing:SMOOTH,fill:'forwards'});
    arrive('.module-view .reading>*',{delay:220,step:90});
    // O conteúdo do menu aparece enquanto o movimento ainda termina.
    const reveal=sheet.animate([{opacity:1},{opacity:0}],{duration:300,delay:520,easing:'ease-in-out',fill:'forwards'});
    await Promise.all([shrink.finished,reveal.finished]);
  }finally{sheet.remove();}
}

export function transitionBetweenScreens(from,to,update,{origin,next=false}={}){
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const module=code=>Number(/^M(\d)/.exec(code||'')?.[1]||0);
  let run;
  if(!still&&next&&isOpening(to)){
    const start=(from==='E4'&&document.querySelector('.overview-module'))||origin||document.querySelector('.page-nav>:last-child');
    if(start)run=()=>expandInto(start,MODULE_COLORS[module(to)-1],update);
  }else if(!still&&next&&isOpening(from)&&module(from)===module(to)&&matchMedia('(min-width:1100px)').matches){
    run=()=>shrinkIntoRail(MODULE_COLORS[module(from)-1],update);
  }
  if(run){moving=true;run().finally(()=>{moving=false;});return;}
  if(from!=='M1-11-A'||to!=='M1-12'||still){update();return;}
  if(document.startViewTransition){
    document.documentElement.classList.add('axes-transition');
    const transition=document.startViewTransition(update);
    transition.finished.catch(()=>{}).finally(()=>document.documentElement.classList.remove('axes-transition'));
    return;
  }
  const previous=[...document.querySelectorAll('.axis-study-card')].map(card=>card.getBoundingClientRect().height);
  update();
  document.querySelectorAll('.axis-study-card').forEach((card,index)=>{
    const height=card.getBoundingClientRect().height;
    card.animate([{height:`${previous[index]||height}px`},{height:`${height}px`}],{duration:420,easing:'ease-in-out'});
  });
  document.querySelector('.axes-study-ending')?.animate([{opacity:0},{opacity:1}],{duration:420,delay:160,fill:'backwards'});
}
