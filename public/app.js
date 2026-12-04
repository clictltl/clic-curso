import {createColoringAnimation} from './coloring-animation.js';
const main=document.querySelector('main');
const modal=document.querySelector('#modal');
const DATA=await fetch('/curso.json').then(r=>{if(!r.ok)throw Error('Conteúdo indisponível');return r.json();}).catch(()=>null);
if(!DATA){main.textContent='Não foi possível carregar o curso. Atualize esta página para tentar novamente.';throw Error('Curso indisponível');}
const titles=['Apresentação',...DATA.summary.map(group=>group.title)];
const steps={
  1:[['O que é computação','M1-01'],['Por que ensinar','M1-06'],['O que ensinar','M1-10'],['Fórum','M1-14'],['Saiba mais','M1-15-A']],
  2:[['Objetos para pensar','M2-01'],['Construcionismo','M2-06'],['Letramento crítico','M2-09'],['Desenhos com Computação','M2-14'],['Fórum','M2-17']],
  3:[['Pontes pedagógicas','M3-01'],['Anatomia de uma SD','M3-05'],['Como nasce uma sequência','M3-07'],['Para inspirar','M3-17'],['Fórum','M3-18']],
  4:[['O incômodo','M4-01'],['Os primeiros passos','M4-06'],['A tecnologia','M4-15'],['Avaliar e adaptar','M4-18'],['Sua vez','M4-25']]
};
const readStore=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('clic-avamec:'+key))??fallback;}catch{return fallback;}};
let storageWarned=false;
const saveStore=(key,value)=>{try{localStorage.setItem('clic-avamec:'+key,JSON.stringify(value));return true;}catch{if(!storageWarned){notify('O navegador não permitiu salvar. Copie suas anotações antes de sair.');storageWarned=true;}return false;}};
let visited=new Set(readStore('vistas',[]));
let current=null,backFromSummary=null,tooltip=null,modalTrigger=null;
const byCode=code=>DATA.screens.find(s=>s.code===code);
const E=(tag,props={},...children)=>{const n=document.createElement(tag);for(const[k,v]of Object.entries(props)){if(k==='class')n.className=v;else n.setAttribute(k,String(v));}for(const c of children.flat()){if(c!=null)n.append(c instanceof Node?c:document.createTextNode(String(c)));}return n;};
const plain=node=>typeof node==='object'&&node?node.children.map(plain).join(''):String(node??'');
const walk=node=>node&&typeof node==='object'?[node,...node.children.flatMap(walk)]:[];
const photoSources={
  'smartphone.webp':'https://unsplash.com/photos/smartphone-and-laptop-workspace-xsGxhtAsfSA',
  'abaco.webp':'https://unsplash.com/photos/multicolored-abacus-cHhbULJbPwM',
  'relogio-sol.webp':'https://unsplash.com/photos/a-sundial-sitting-on-top-of-a-cement-block-CxJVLP2PsVk',
  'metronomo.webp':'https://commons.wikimedia.org/wiki/File:Taktell_Piccolo_Metronoom.jpg',
  'papert.webp':'https://commons.wikimedia.org/wiki/File:Seymour_Papert.jpg',
  'freire.webp':'https://commons.wikimedia.org/wiki/File:Paulo_Freire_1977.jpg',
  'piaget.webp':'https://commons.wikimedia.org/wiki/File:Jean_Piaget_in_Ann_Arbor.png',
  'novelo.webp':'https://clic.tltlab.org/app/novelo/editor'
};
function linkPhotoCredit(figure){
  const image=figure.querySelector('img'),credit=figure.querySelector('figcaption');
  const file=image?.getAttribute('src')?.split('/').at(-1),url=photoSources[file];
  if(credit&&url){const label=credit.textContent;credit.replaceChildren(E('a',{href:url,target:'_blank',rel:'noopener noreferrer'},label));
    if(file==='metronomo.webp'||file==='papert.webp'||file==='freire.webp')credit.append(' ',E('a',{href:`https://creativecommons.org/licenses/by-sa/${file==='metronomo.webp'?'4.0':'3.0'}/`,target:'_blank',rel:'noopener noreferrer'},'Licença'));
    if(figure.dataset.person)credit.prepend(E('strong',{},figure.dataset.person),E('br'));
  }
  return figure;
}
function notify(message){const n=document.querySelector('.status-message');n.textContent=message;n.classList.add('visible');clearTimeout(notify.timer);notify.timer=setTimeout(()=>n.classList.remove('visible'),5000);}
function routeLink(screen,label,secondary=false){return E('a',{href:screen.path,'data-route':'',class:'pill'+(secondary?' secondary':'')},label);}
function renderNode(node){
  if(node==null)return document.createTextNode('');
  if(typeof node!=='object')return document.createTextNode(node);
  const p=node.props||{};
  if(current?.code==='E3'&&p['data-name']==='Cartões')return understandings();
  if(current?.code==='M1-11-A'&&p['data-name']==='Cartões')return axisCards();
  if(p['data-carousel'])return carousel(p['data-carousel']);
  if(p['data-kind']==='animation')return animation();
  if(p['data-kind']==='missing-photo')return document.createTextNode('');
  if(p['data-kind']==='disclosure'||p['data-name']==='Cartão que abre'){
    const paras=walk(node).filter(n=>n.tag==='p').map(plain).filter(t=>t&&t!=='+'&&t!=='−');
    const d=E('details',{},E('summary',{},paras[0]||'Ler mais'),E('div',{},...paras.slice(1).map(t=>E('p',{},t))));return d;
  }
  const tag=['a','p','span','div','img','button','textarea','h1','h2','h3','figure','figcaption','blockquote','ul','ol','li','label','strong','em','br'].includes(node.tag)?node.tag:'div';
  const el=E(tag);
  for(const[key,value]of Object.entries(p)){
    if(key==='style'){el.style.cssText=value;continue;}
    if(key==='data-component-props'||key==='children'||value==null)continue;
    if(['href','src','alt','target','rel','loading','type','aria-label','aria-hidden'].includes(key)||key.startsWith('data-'))el.setAttribute(key,String(value));
  }
  if(tag==='img'){el.loading='lazy';if(!el.hasAttribute('alt'))el.alt='';}
  for(const child of node.children||[])el.append(renderNode(child));
  if(tag==='figure'&&p['data-kind']==='photo')linkPhotoCredit(el);
  if(tag==='span'&&((current?.code==='M2-02'&&el.textContent==='Seymour Papert')||(current?.code==='M4-13'&&el.textContent==='Vejo, Penso, Pergunto'))){
    const b=E('button',{class:'plain modal-link',type:'button','aria-haspopup':'dialog'},el.textContent);b.style.cssText=el.style.cssText;b.addEventListener('click',()=>openModal(current.code==='M2-02'?'papert':'rotinas'));return b;
  }
  if(tag==='button'&&!p['data-copy']){
    const label=el.textContent.trim();
    if(label==='Abrir o Caramelo'||label==='Abrir o Novelo'){
      const a=E('a',{href:label.includes('Caramelo')?'https://clic.tltlab.org/caramelo/':'https://clic.tltlab.org/app/novelo/editor',target:'_blank',rel:'noopener noreferrer','data-kind':'button'},label);return a;
    }
    if(label==='Abrir a sequência'||label==='Baixar materiais')return E('p',{class:'note-info'},'Link disponível em breve.');
  }
  if(tag==='a'&&!el.hasAttribute('href')){
    const label=el.textContent.trim();
    if(label==='Seymour Papert'&&current?.code==='M2-02'){el.href='#papert';el.addEventListener('click',e=>{e.preventDefault();openModal('papert');});}
    else if(label.includes('Vejo, Penso, Pergunto')&&current?.code==='M4-13'){el.href='#rotinas';el.addEventListener('click',e=>{e.preventDefault();openModal('rotinas');});}
    else if(label==='Abrir a sequência'||label==='Baixar materiais'){const msg=E('p',{class:'note-info'},'Link disponível em breve.');return msg;}
    else if(label.includes('Caramelo')){el.href='https://clic.tltlab.org/caramelo/';el.target='_blank';el.rel='noopener noreferrer';}
    else if(label.includes('Novelo')){el.href='https://clic.tltlab.org/app/novelo/editor';el.target='_blank';el.rel='noopener noreferrer';}
    else if(label.startsWith('Copiar')){const b=E('button',{'data-copy':'true',type:'button'},'Copiar resposta');return b;}
    else {el.removeAttribute('target');el.removeAttribute('rel');el.style.cursor='default';}
  }
  return el;
}
function carousel(key){
  const slides=(DATA.variants[key]||[]).filter(Boolean);
  const heading=plain(current.body.flatMap(walk).find(node=>node.tag==='h1')).trim()||current.title;
  const box=E('section',{class:'carousel','aria-label':'Slides: '+heading}),panel=E('div',{class:'carousel-panel'});
  let i=0;
  const count=E('span');
  const announcement=E('span',{class:'sr-only',role:'status','aria-live':'polite','aria-atomic':'true'});
  const prev=E('button',{class:'secondary',type:'button'},'Anterior');
  const next=E('button',{type:'button'},'Próximo');
  function show(announce=false){
    const content=renderNode(slides[i]),photo=content.querySelector(':scope>figure');
    box.classList.toggle('photo-carousel',!!photo);
    if(photo){
      photo.remove();const copy=E('div',{class:'photo-slide-copy'},...content.childNodes);
      panel.replaceChildren(E('div',{class:'photo-slide-body'},photo,copy));
    }else panel.replaceChildren(content);
    count.textContent=`${i+1} de ${slides.length}`;
    prev.setAttribute('aria-disabled',String(i===0));next.setAttribute('aria-disabled',String(i===slides.length-1));
    if(announce)announcement.textContent=`Slide ${count.textContent}. ${panel.textContent.replace(/\s+/g,' ').trim()}`;
  }
  prev.addEventListener('click',()=>{if(i>0){i--;show(true);}});
  next.addEventListener('click',()=>{if(i<slides.length-1){i++;show(true);}});
  box.append(panel,E('div',{class:'carousel-controls'},prev,count,next),announcement);
  if(slides.length)show();else panel.textContent='Conteúdo indisponível.';
  return box;
}
function animation(){
  return createColoringAnimation(DATA.animation);
}
function axisCards(){
  const list=E('div',{class:'axis-cards'});
  DATA.axes.forEach(axis=>{
    const card=E('details',{class:'axis-card'});card.open=axis.open;
    const heading=E('span',{class:'axis-heading'},E('img',{src:axis.marker,alt:'',width:24,height:24}),E('span',{},axis.title));
    const summary=E('summary',{},heading,E('span',{class:'axis-teaser'},axis.summary));
    card.append(summary,E('div',{class:'axis-body'},E('p',{},axis.text)));list.append(card);
  });return list;
}
function understandings(){
  const list=E('div',{class:'comprehensions'});
  DATA.understandings.forEach((item,i)=>{
    const card=E('section',{class:'comprehension-card'});
    const sign=E('span',{class:'comprehension-sign','aria-hidden':'true'},'+');
    const front=E('button',{type:'button',class:'plain comprehension-front','aria-expanded':'false','aria-controls':`comprehension-${i}`},
      E('span',{class:'comprehension-heading'},E('img',{src:DATA.animation.output,alt:'',class:'comprehension-marker',width:24,height:24}),E('span',{},item.title),sign),
      E('span',{class:'comprehension-summary'},item.summary));
    const text=E('div',{class:'comprehension-full',tabindex:'0'},E('p',{},item.text));
    const close=E('button',{type:'button',class:'plain comprehension-close','aria-label':'Voltar ao resumo: '+item.title},'−');
    const marker=E('img',{src:DATA.animation.output,alt:'',class:'comprehension-marker back-marker',width:24,height:24});
    const back=E('div',{class:'comprehension-back',id:`comprehension-${i}`,role:'region','aria-label':item.title},marker,text,close);back.hidden=true;
    function toggle(open){front.hidden=open;back.hidden=!open;front.setAttribute('aria-expanded',String(open));(open?text:front).focus({preventScroll:true});}
    front.addEventListener('click',()=>toggle(true));close.addEventListener('click',()=>toggle(false));
    back.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();toggle(false);}});
    card.append(front,back);list.append(card);
  });
  return list;
}
function attachNotes(container){
  // Figma field frames become native form controls with local persistence.
  const frames=[...container.querySelectorAll('[data-name]')].filter(n=>/^(campo|caixa de resposta)/i.test(n.dataset.name));
  for(const [i,frame]of frames.entries()){
    if(frame.querySelector('textarea'))continue;
    const label=frame.dataset.name.replace(/^campo\s*/i,'').trim()||'Sua resposta';
    frame.replaceWith(E('label',{},label,E('textarea',{'aria-label':label,'data-note':'campo-'+i})));
  }
  const fields=[...container.querySelectorAll('textarea')];
  const context=container.querySelector('h1')?.textContent.trim()||current.title;
  const hintId=`note-storage-${current.code}`;
  fields.forEach((field,i)=>{
    const label=field.parentElement.querySelector(':scope>p')?.textContent.trim();
    const fieldLabel=label&&field.parentElement.dataset.name?.startsWith('Campo')?label:field.getAttribute('aria-label')||'Sua resposta';
    field.setAttribute('aria-label',`${fieldLabel}: ${context}`);
    field.setAttribute('aria-describedby',[field.getAttribute('aria-describedby'),hintId].filter(Boolean).join(' '));
    const key=`nota:${current.code}:${field.dataset.note||'campo'}:${i}`;
    field.value=readStore(key,'');field.addEventListener('input',()=>saveStore(key,field.value));
  });
  if(fields.length){
    const hint=E('p',{class:'note-info',id:hintId},'Sua resposta fica somente neste navegador e pode se perder se os dados de navegação forem apagados.');
    fields.at(-1).after(hint);
  }
  for(const button of container.querySelectorAll('[data-copy]'))button.addEventListener('click',async()=>{
    const value=fields.map((f,i)=>{const answer=f.value.trim();return answer&&current.code==='M3-18'?`${['Ano escolar','Habilidades','Artefato'][i]}: ${answer}`:answer;}).filter(Boolean).join('\n\n');
    if(!value){notify('Escreva uma resposta antes de copiar.');fields[0]?.focus();return;}
    try{await navigator.clipboard.writeText(value);notify('Resposta copiada. Você pode colá-la no fórum do AVAMEC.');}
    catch{fields[0]?.focus();fields[0]?.select();notify('Selecione e copie o texto pelo menu do navegador.');}
  });
}
function moduleIndex(screen){
  const aside=E('aside',{class:'module-index','aria-label':'Neste módulo'},E('h2',{},'Neste módulo'));
  const moduleScreens=DATA.screens.filter(s=>s.module===screen.module),currentIndex=moduleScreens.indexOf(screen);
  const allSteps=steps[screen.module]||[];
  let active=0;allSteps.forEach((s,i)=>{if(currentIndex>=moduleScreens.indexOf(byCode(s[1])))active=i;});
  allSteps.forEach(([title,code],i)=>{
    const target=byCode(code);if(!target)return;
    const a=E('a',{href:target.path,'data-route':''},E('span',{class:'dot '+(i===active?'current':visited.has(code)?'seen':''),'aria-hidden':'true'}),title);
    if(i===active)a.setAttribute('aria-current','step');aside.append(a);
  });return aside;
}
function openModal(key,trigger=document.activeElement){
  modalTrigger=trigger;
  hideTip();clearConfetti();document.querySelector('#modal-title').textContent=key==='papert'?'Seymour Papert (1928 a 2016)':key==='freire'?'Paulo Freire (1921 a 1997)':'O que são rotinas de pensamento?';
  const target=document.querySelector('#modal-content'),header=modal.querySelector('.modal-top');
  modal.insertBefore(header,target);target.replaceChildren();modal.classList.toggle('papert-modal',key==='papert'||key==='freire');
  const nodes=DATA.modals[key]||[];
  if(key==='papert'||key==='freire'){
    const all=nodes.flatMap(walk),photo=all.find(n=>n.tag==='figure');
    const portrait=photo?renderNode(photo):null,copy=E('div',{class:'papert-copy'},header);
    const credit=portrait?.querySelector('figcaption');credit?.remove();portrait?.classList.add('papert-portrait');
    const seen=new Set();
    for(const n of all.filter(n=>n.tag==='p')){
      const t=plain(n).trim();if(n.props?.['data-kind']==='biography-pending'){copy.append(E('p',{class:'biography-pending'},t));continue;}if(t.length<50||t.includes('Foto a curar')||seen.has(t)||t.includes('Matematicamente'))continue;
      seen.add(t);copy.append(E('p',{},t));
    }
    if(key==='freire'){const source=DATA.tips.find(t=>t.term==='educação bancária');copy.append(E('section',{class:'biography-source'},E('h3',{},'Leitura relacionada'),...source.definition.split('\n\n').map(t=>E('p',{},t))));}
    if(credit)copy.append(credit);
    target.append(E('div',{class:'papert-layout'},portrait,copy));
  }else for(const n of nodes)if(n.tag!=='h1')target.append(renderNode(n));
  modal.showModal();
  if(key==='papert'||key==='freire')papertConfetti();
}
let confettiLayer=null,confettiTimer=null,confettiResize=null;
function clearConfetti(){clearTimeout(confettiTimer);confettiResize?.disconnect();confettiResize=null;window.removeEventListener('resize',positionConfettiMask);confettiLayer?.remove();confettiLayer=null;}
function positionConfettiMask(){
  if(!confettiLayer)return;
  const r=modal.getBoundingClientRect(),left=Math.max(0,r.left-2),top=Math.max(0,r.top-2),right=Math.min(innerWidth,r.right+2),bottom=Math.min(innerHeight,r.bottom+2);
  confettiLayer.style.clipPath=`path(evenodd, "M0 0H${innerWidth}V${innerHeight}H0Z M${left} ${top}H${right}V${bottom}H${left}Z")`;
}
function papertConfetti(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const layer=E('div',{class:'papert-confetti','aria-hidden':'true'});confettiLayer=layer;modal.append(layer);
  positionConfettiMask();confettiResize=new ResizeObserver(positionConfettiMask);confettiResize.observe(modal);window.addEventListener('resize',positionConfettiMask);
  const colors=['--clic-vermelho','--clic-azul','--clic-verde','--clic-amarelo','--clic-laranja','--clic-teal','--clic-lilas'];
  const count=innerWidth<=600?56:84;
  for(let i=0;i<count;i++){
    const piece=E('i',{class:'confetti-piece'+(i%3===0?' round':'')});piece.style.background=`var(${colors[i%colors.length]})`;
    piece.style.width=(12+i%9)+'px';piece.style.height=(i%3===0?12+i%9:18+i%14)+'px';layer.append(piece);
    const x=20+((i*.61803398875)%1)*(innerWidth-40),y=20+((i*.41421356237)%1)*(innerHeight-40);
    const dx=(i*43)%181-90,rise=20+(i*17)%60,fall=100+(i*31)%240,angle=i*37;
    piece.animate([
      {transform:`translate(${x}px,${y}px) rotate(${angle}deg)`,opacity:0},
      {offset:.12,transform:`translate(${x+dx*.15}px,${y-rise}px) rotate(${angle+50}deg)`,opacity:1},
      {offset:.65,transform:`translate(${x+dx*.65}px,${y+fall*.45}px) rotate(${angle+300}deg)`,opacity:1},
      {transform:`translate(${x+dx}px,${y+fall}px) rotate(${angle+580}deg)`,opacity:0}
    ],{duration:2400+i%7*100,delay:i%7*30,easing:'ease-out',fill:'both'});
  }
  confettiTimer=setTimeout(clearConfetti,3400);
}
modal.addEventListener('close',()=>{clearConfetti();if(modalTrigger?.isConnected)modalTrigger.focus({preventScroll:true});modalTrigger=null;});
document.querySelector('#close-modal').addEventListener('click',()=>{clearConfetti();modal.close();});
modal.addEventListener('cancel',clearConfetti);
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){clearConfetti();modal.close();}}});
let restoringTipFocus=false;
function hideTip(restoreFocus=false){
  const trigger=tooltip?.trigger;
  document.querySelectorAll('[aria-describedby="term-tooltip"]').forEach(n=>n.removeAttribute('aria-describedby'));
  const closing=tooltip;tooltip=null;closing?.remove();
  if(restoreFocus&&trigger?.isConnected){
    restoringTipFocus=true;
    try{trigger.focus({preventScroll:true});}finally{restoringTipFocus=false;}
  }
}
function attachFreire(container){
  const walker=document.createTreeWalker(container,NodeFilter.SHOW_TEXT);const matches=[];let node;
  while((node=walker.nextNode()))if(!node.parentElement.closest('button,a,textarea')&&node.textContent.includes('Paulo Freire'))matches.push(node);
  for(const node of matches){const index=node.textContent.indexOf('Paulo Freire'),button=E('button',{class:'plain modal-link',type:'button','aria-haspopup':'dialog'},'Paulo Freire');button.addEventListener('click',()=>openModal('freire',button));node.replaceWith(document.createTextNode(node.textContent.slice(0,index)),button,document.createTextNode(node.textContent.slice(index+12)));}
}
function attachTips(container,screen){
  const entries=(DATA.tips||[]).filter(t=>t.screens.includes(screen.code)).sort((a,b)=>b.term.length-a.term.length);
  attachFreire(container);
  for(const tip of entries){
    // A expressão que o desenho já marca tem prioridade sobre a primeira ocorrência no texto.
    const marked=[...container.querySelectorAll('span')].find(el=>el.style.textDecorationLine.includes('underline')&&el.textContent.toLowerCase()===tip.term.toLowerCase());
    const walker=document.createTreeWalker(marked||container,NodeFilter.SHOW_TEXT);let n;
    while((n=walker.nextNode())){
      if(n.parentElement.closest('button,a,.carousel,textarea'))continue;
      // Em títulos, só recebe o balão a expressão que já vem sublinhada.
      if(n.parentElement.closest('h1,h2,h3')&&!n.parentElement.style.textDecorationLine.includes('underline'))continue;
      const aliases=tip.term==='depuração'?['depuração','depuraram','depurar']:[tip.term];
      const term=aliases.find(t=>n.textContent.toLowerCase().includes(t.toLowerCase()));if(!term)continue;
      const start=n.textContent.toLowerCase().indexOf(term.toLowerCase());
      const before=n.textContent.slice(0,start),match=n.textContent.slice(start,start+term.length),after=n.textContent.slice(start+term.length);
      const button=E('button',{class:'term'+(tip.type==='source'?' source':''),type:'button','aria-label':match+(tip.type==='source'?', consultar fonte':', consultar definição')},match);
      function show(){if(restoringTipFocus)return;if(tooltip?.trigger===button)return;hideTip();tooltip=E('div',{class:'tooltip',role:tip.link?'region':'tooltip',id:'term-tooltip','aria-label':tip.type==='source'?'Fonte de '+match:'Definição de '+match},...tip.definition.split('\n\n').map(t=>E('p',{},t))); if(tip.link)tooltip.append(E('p',{},E('a',{href:tip.link,target:'_blank',rel:'noopener noreferrer'},'Abrir a fonte')));tooltip.addEventListener('mouseleave',e=>{if(e.relatedTarget!==button&&!tooltip?.contains(document.activeElement))hideTip();});tooltip.addEventListener('focusout',e=>{if(e.relatedTarget!==button&&!tooltip?.contains(e.relatedTarget))hideTip();});tooltip.trigger=button;button.after(tooltip);button.setAttribute('aria-describedby','term-tooltip');const r=button.getBoundingClientRect(),w=tooltip.offsetWidth;tooltip.style.left=Math.max(16,Math.min(r.left,innerWidth-w-16))+'px';tooltip.style.top=Math.max(16,Math.min(r.bottom+8,innerHeight-tooltip.offsetHeight-16))+'px';}
      button.addEventListener('keydown',e=>{if(e.key==='ArrowDown'&&tip.link){e.preventDefault();show();tooltip.querySelector('a')?.focus();}});
      button.addEventListener('mouseenter',show);button.addEventListener('focus',show);button.addEventListener('click',show);
      button.addEventListener('mouseleave',e=>{if(!tooltip?.contains(e.relatedTarget)&&document.activeElement!==button)hideTip();});
      button.addEventListener('blur',e=>{if(!tooltip?.contains(e.relatedTarget))hideTip();});
      n.replaceWith(document.createTextNode(before),button,document.createTextNode(after));break;
    }
  }
}
// Retira o sublinhado herdado do desenho que envolve um destaque, para não haver duas linhas.
function tidyMarks(container){
  for(const el of container.querySelectorAll('a[href] [style]'))if(el.style.textDecorationLine.includes('underline'))el.style.textDecoration='none';
  for(const el of container.querySelectorAll('.term,.modal-link,a[href]'))
    for(let n=el.parentElement;n&&n!==container;n=n.parentElement)if(n.style.textDecorationLine.includes('underline'))n.style.textDecoration='none';
}
function renderSummary(){
  const last=backFromSummary||current||byCode(readStore('ultima',null));
  const wrap=E('div',{class:'course-summary'},E('h1',{},'Sumário'),E('p',{},'As bolinhas verdes marcam o que você já viu e a laranja, onde você está.'));
  const trail=E('div',{class:'summary-trail'});
  DATA.summary.forEach(group=>{
    const list=E('ul',{class:'summary-topics'}),inModule=DATA.screens.filter(s=>s.module===group.module),lastIndex=inModule.indexOf(last);
    const indices=group.items.map(([,code])=>inModule.indexOf(byCode(code)));
    let active=-1;if(lastIndex>=0)indices.forEach((start,i)=>{if(lastIndex>=start)active=i;});
    group.items.forEach(([title,code],i)=>{
      const target=byCode(code),start=indices[i],end=indices[i+1]??inModule.length;
      const seen=inModule.slice(start,end).some(s=>visited.has(s.code));
      const state=i===active?'current':seen?'seen':'';
      const src=state==='current'?DATA.markers.orange:state==='seen'?DATA.markers.green:DATA.markers.lilac;
      const link=E('a',{href:target.path,'data-route':'','aria-label':title+(state==='current'?', seção atual':seen?', visitada':'')},E('img',{src,alt:'',width:24,height:24}),E('span',{},title));
      if(state==='current')link.setAttribute('aria-current','location');list.append(E('li',{},link));
    });
    const number=E('div',{class:'summary-number','aria-hidden':'true'},group.module);
    const card=E('section',{class:'summary-course-card'},E('h2',{},group.title),list);
    trail.append(E('div',{class:'summary-course-row'},E('div',{class:'summary-rail'},number),card));
  });
  wrap.append(trail,E('nav',{class:'summary-return','aria-label':'Voltar ao curso'},routeLink(last||DATA.screens[0],'Voltar ao curso')));
  main.replaceChildren(wrap);
}
const pathDialog=document.querySelector('#course-path');
let pathReturnFocus=true,pathTrigger=null;
function openPath(trigger=document.activeElement){
  hideTip();pathTrigger=trigger;pathReturnFocus=true;
  const context=current||byCode(readStore('ultima',null));
  const groups=pathDialog.querySelector('.course-path-groups');
  groups.replaceChildren(routeLink(DATA.screens[0],'Apresentação'));
  for(const group of DATA.summary){
    const screens=DATA.screens.filter(s=>s.module===group.module),position=screens.indexOf(context);
    const starts=group.items.map(([,code])=>screens.indexOf(byCode(code)));
    let active=-1;if(position>=0)starts.forEach((start,i)=>{if(position>=start)active=i;});
    const details=E('details',{class:'course-path-module'});details.open=position>=0;
    const name=E('span',{class:'course-path-module-name'},group.title);
    if(position>=0)name.append(E('span',{class:'course-path-module-current'},'Módulo atual'));
    details.append(E('summary',{},E('span',{class:'summary-number','aria-hidden':'true'},group.module),name));
    const list=E('ul',{class:'summary-topics'});
    group.items.forEach(([title,code],i)=>{
      const seen=screens.slice(starts[i],starts[i+1]??screens.length).some(s=>visited.has(s.code));
      const activeHere=i===active,state=activeHere?'current':seen?'seen':'new';
      const marker=activeHere?DATA.markers.orange:seen?DATA.markers.green:DATA.markers.lilac;
      const label=activeHere?'Você está aqui':seen?'Visitada':'A explorar';
      const link=E('a',{href:byCode(code).path,'data-route':'','data-path-state':state},E('img',{src:marker,alt:'',width:24,height:24}),E('span',{},title,E('span',{class:'course-path-status'},label)));
      if(activeHere)link.setAttribute('aria-current','location');list.append(E('li',{},link));
    });
    details.append(list);groups.append(details);
  }
  document.querySelectorAll('[data-open-path]').forEach(b=>b.setAttribute('aria-expanded','true'));
  pathDialog.showModal();
}
pathDialog.querySelector('[data-close-path]').addEventListener('click',()=>pathDialog.close());
pathDialog.addEventListener('close',()=>{
  document.querySelectorAll('[data-open-path]').forEach(b=>b.setAttribute('aria-expanded','false'));
  if(pathReturnFocus&&pathTrigger?.isConnected)pathTrigger.focus({preventScroll:true});
  pathTrigger=null;
});
pathDialog.addEventListener('click',event=>{
  if(event.target!==pathDialog)return;
  const r=pathDialog.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)pathDialog.close();
});
function renderCredits(){
  const wrap=E('div',{class:'summary-page'},E('h1',{},'Créditos das imagens'));
  const photos=[['Smartphone','Rahul Chakraborty','https://unsplash.com/photos/smartphone-and-laptop-workspace-xsGxhtAsfSA','Unsplash'],['Ábaco','Crissy Jarvis','https://unsplash.com/photos/multicolored-abacus-cHhbULJbPwM','Unsplash'],['Relógio de sol','Chris Kofoed','https://unsplash.com/photos/a-sundial-sitting-on-top-of-a-cement-block-CxJVLP2PsVk','Unsplash'],['Metrônomo','Henk Albert de Klerk','https://commons.wikimedia.org/wiki/File:Taktell_Piccolo_Metronoom.jpg','CC BY-SA 4.0'],['Seymour Papert','Matematicamente.it','https://commons.wikimedia.org/wiki/File:Seymour_Papert.jpg','CC BY-SA 3.0']];
  photos.push(['Paulo Freire','Slobodan Dimitro','https://commons.wikimedia.org/wiki/File:Paulo_Freire_1977.jpg','CC BY-SA 3.0']);
  photos.push(['Jean Piaget','autoria não identificada (Ensian, University of Michigan)','https://commons.wikimedia.org/wiki/File:Jean_Piaget_in_Ann_Arbor.png','Domínio público']);
  for(const[title,author,url,license]of photos)wrap.append(E('section',{class:'summary-module'},E('h2',{},title),E('p',{},'Foto de '+author+'. ',E('a',{href:url,target:'_blank',rel:'noopener noreferrer'},license))));
  wrap.append(E('p',{},'As fotos foram redimensionadas e convertidas para WebP. A captura do Novelo foi fornecida pela autora do curso.'));
  wrap.append(E('p',{},E('a',{href:'https://creativecommons.org/licenses/by-sa/4.0/',target:'_blank',rel:'noopener noreferrer'},'Licença CC BY-SA 4.0'),' · ',E('a',{href:'https://creativecommons.org/licenses/by-sa/3.0/',target:'_blank',rel:'noopener noreferrer'},'Licença CC BY-SA 3.0')));
  main.replaceChildren(wrap);
}
function render(focus=true){
  main.classList.remove('supplemental-page');
  main.querySelectorAll('.coloring-demo').forEach(n=>n.dispose?.());
  hideTip();if(modal.open)modal.close();
  let path=location.pathname.replace(/\/+$/,'')+'/';if(path==='/')path='/boas-vindas/';
  if(path==='/sumario/'){document.title='Sumário | CLIC';renderSummary();if(focus)main.focus();return;}
  if(path==='/creditos/'){document.title='Créditos das imagens | CLIC';renderCredits();if(focus)main.focus();return;}
  let screen=DATA.screens.find(s=>s.path===path||s.legacyPath===path);
  if(!screen){
    const clean=path.replaceAll('/','').toLowerCase();
    screen=DATA.screens.find(s=>s.code.toLowerCase()===clean);
  }
  if(!screen){main.replaceChildren(E('div',{class:'summary-page'},E('h1',{},'Página não encontrada'),routeLink(DATA.screens[0],'Ir para o início')));return;}
  if(location.pathname!==screen.path){history.replaceState({},'',screen.path);}
  current=screen;
  main.classList.toggle('supplemental-page',screen.code==='M1-15-A');
  const last=readStore('ultima',null);visited.add(screen.code);saveStore('vistas',[...visited]);if(screen.code!=='E1')saveStore('ultima',screen.code);
  const moduleScreens=DATA.screens.filter(s=>s.module===screen.module),position=moduleScreens.indexOf(screen)+1;
  const reading=E('article',{class:'reading','aria-label':screen.title});
  if(screen.module)reading.append(E('div',{class:'position'},E('p',{class:'module-label'},`Módulo ${screen.module}: ${titles[screen.module]}`),E('progress',{value:position,max:moduleScreens.length,'aria-label':`Posição no módulo ${screen.module}`})));
  const body=E('div',{class:'screen-body'},...screen.body.map(renderNode));reading.append(body);
  if(!body.querySelector('h1')){const hidden=E('h1',{class:'sr-only'},screen.title);body.prepend(hidden);}
  const heading=body.querySelector('h1').innerText.replace(/\s+/g,' ').trim();
  document.title=(screen.code==='E1'?DATA.courseTitle:heading||screen.title)+' | CLIC';
  const idx=DATA.screens.indexOf(screen),nav=E('nav',{class:'page-nav','aria-label':'Navegação entre telas'});
  if(idx>0)nav.append(routeLink(DATA.screens[idx-1],'Voltar',true));
  if(idx<DATA.screens.length-1){const next=DATA.screens[idx+1];nav.append(routeLink(next,screen.code==='E1'?'Começar':next.module!==screen.module?`Ir para o Módulo ${next.module}`:'Continuar'));}
  else nav.append(E('button',{type:'button',class:'pill','data-open-path':'','aria-haspopup':'dialog','aria-controls':'course-path','aria-expanded':'false'},'Ver percurso'));
  reading.append(nav);
  if(screen.code==='E1'&&last&&byCode(last))reading.append(E('div',{class:'resume'},routeLink(byCode(last),'Continuar de onde parei',true)));
  const bridge=screen.code==='M1-13b';
  const layout=E('div',{class:'layout no-aside'},reading);main.replaceChildren(layout);
  if(bridge)layout.classList.add('bridge-layout');
  if(screen.code==='M3-14b')layout.classList.add('reflection-followup-layout');
  attachNotes(body);attachTips(body,screen);tidyMarks(body);if(focus)main.focus();
}
function navigate(path){if(location.pathname===path){main.focus();return;}history.pushState({},'',path);render();scrollTo({top:0,behavior:'instant'});}
document.addEventListener('click',e=>{
  const trigger=e.target.closest('[data-open-path]');if(trigger){openPath(trigger);return;}
  const a=e.target.closest('a[data-route]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
  e.preventDefault();if(pathDialog.open){pathReturnFocus=false;pathDialog.close();}if(a.getAttribute('href')==='/sumario/')backFromSummary=current;navigate(a.getAttribute('href'));
});
addEventListener('popstate',()=>render());
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){hideTip(true);return;}
  if(e.target.closest('input,textarea,button,a,summary,dialog')||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!current||location.pathname==='/sumario/')return;
  const index=DATA.screens.indexOf(current),target=e.key==='ArrowRight'?DATA.screens[index+1]:e.key==='ArrowLeft'?DATA.screens[index-1]:null;
  if(target){e.preventDefault();navigate(target.path);}
});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.term,.tooltip'))hideTip();});
addEventListener('resize',()=>hideTip(!!tooltip?.contains(document.activeElement)));
addEventListener('scroll',()=>{if(tooltip?.trigger!==document.activeElement&&!tooltip?.contains(document.activeElement))hideTip();},{passive:true});
render(false);
