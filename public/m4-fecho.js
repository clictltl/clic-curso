// Fechamento do Módulo 4 em telas-passo: M4-23 (sequência viva, com M4-24), M4-25 (Sua vez, com M4-27 a M4-29),
// M4-30 (Bastidores, quatro estações) e M4-31 (O que levamos). O texto vem do curso.json, sem reescrita; só os nomes
// das partes e as legendas curtas dos desenhos são novos (a revisar). Mesmo esqueleto dos Passos 1 a 5 (mountStepScreen).
import {el,svg,bolota,emphasize,mountStepScreen} from './m4-passo1.js';

const text=node=>node.textContent.trim();
const part=(cls,i,...kids)=>el('div',{class:`m4p1-part ${cls}`,'data-part':String(i),hidden:''},...kids);
const groupsByH1=body=>{
  const groups=[];
  for(const node of [...body.children]){if(node.tagName==='H1')groups.push({h:node,rest:[]});else groups.at(-1)?.rest.push(node);}
  return groups;
};
const chips=(items,cls='')=>el('ul',{class:`m4f-chips ${cls}`},...items.map((item,i)=>el('li',{class:'m4f-chip',style:`--c:${['#d75930','#2a4687','#50a554','#e9bf49','#a53237','#8e86c6'][i%6]}`},item)));

/* ---------- M4-23 e M4-24: a sequência viva ---------- */
export function composeM4Viva(body,screen){
  if(screen.code!=='M4-23'||body.classList.contains('m4-passo1-screen'))return false;
  const [a,b]=groupsByH1(body);
  if(!a||!b)return false;
  const paras=g=>g.rest.filter(n=>n.tagName==='P').map(text);
  const pa=paras(a),pb=paras(b),quote=b.rest.find(n=>n.tagName==='BLOCKQUOTE');
  if(pa.length!==1||pb.length!==3||!quote)return false;
  // Dois parágrafos: o segundo começa em "A espinha dorsal"; só "organismo vivo" fica em negrito.
  const splitSpine=full=>{const at=full.indexOf('A espinha dorsal');const cut=at>0?[full.slice(0,at).trim(),full.slice(at).trim()]:[full];return cut.map((t,i)=>el('p',{},...(i===0?emphasize(t,['organismo vivo'],'m4p1-em'):[t])));};
  const names=['A espinha dorsal','Turma e repertório','Ferramentas e mediação','Autoria'];
  const parts=[
    part('m4f-p1',0,...splitSpine(pa[0])),
    part('m4f-p2',1,el('h2',{class:'m4p1-sub'},text(b.h)),el('p',{},pb[0]),
      chips(['filme recente','série histórica','descoberta arqueológica na África','dúvida de um estudante','rotas do Oceano Índico','astronomia dos maias'])),
    part('m4f-p3',2,el('p',{},pb[1]),
      chips(['tabela na lousa','projeto de texto no Novelo','ilustrações dos estudantes','áudios para o chatbot','versão desplugada','Língua Portuguesa e Geografia'])),
    part('m4f-p4',3,el('div',{class:'m4p1-pull'},el('span',{class:'m4p1-pull-bar','aria-hidden':'true'}),el('p',{class:'m4p1-pull-text'},text(quote))),el('p',{},pb[2]))
  ];
  return mountStepScreen(body,a.h,{names,parts,label:'A sequência viva',total:'quatro',modifier:'m4f'});
}

/* ---------- M4-25 a M4-29: Sua vez ---------- */
// Fórum: o cartão original (mesmo dos módulos 1 a 3) com as três perguntas em lista; o campo de resposta e o botão ficam embaixo.
function forumPart(heading,card){
  const ps=[...card.querySelectorAll(':scope > p')];
  const field=card.querySelector('textarea'),copy=card.querySelector('[data-copy]');
  const lead=ps.find(p=>/^Depois de analisar/.test(text(p)));
  if(!lead||!field||!copy)return part('m4f-s3',2,el('h2',{class:'m4p1-sub'},text(heading)),card);
  const [intro,...rest]=lead.textContent.split(/\n+(?=\d\.\s)/).map(s=>s.trim()).filter(Boolean);
  const items=rest.map(s=>s.replace(/^\d\.\s*/,''));
  const labels=['Pergunta 1.','Pergunta 2.','Navegue pelas postagens.'];
  // Mesmo cartão dos fóruns dos outros módulos: rótulo, título, enunciado, lista de perguntas, campo e botão.
  const list=el('ul',{class:'forum-steps'},...items.map((t,i)=>el('li',{},el('strong',{},labels[i]||`Pergunta ${i+1}.`),' '+t)));
  lead.replaceWith(el('p',{style:lead.getAttribute('style')||''},intro),list);
  return part('m4f-s3',2,el('h2',{class:'m4p1-sub'},text(heading)),card);
}

export function composeM4SuaVez(body,screen){
  if(screen.code!=='M4-25'||body.classList.contains('m4-passo1-screen'))return false;
  const groups=groupsByH1(body);
  if(groups.length<3)return false;
  const [g1,g2,g3]=groups;
  const steps=[...(g1.rest.find(n=>n.tagName==='OL')?.querySelectorAll('li')||[])].map(li=>[text(li.querySelector('h2')),text(li.querySelector('p'))]);
  const insp=g1.rest.find(n=>n.classList?.contains('activity-inspiration'));
  const ideas=insp?[...insp.querySelectorAll(':scope > div')].map(d=>[text(d.querySelector('h3')),text(d.querySelector('p'))]):[];
  const inspTitle=insp?text(insp.querySelector('h2')):'';
  const p2=g2.rest.find(n=>n.tagName==='P'),q2=g2.rest.find(n=>n.tagName==='BLOCKQUOTE'),btn=g2.rest.find(n=>n.tagName==='A');
  const card=g3.rest.find(n=>n.tagName==='DIV'||n.tagName==='ARTICLE'||n.tagName==='SECTION')||g3.rest[0];
  if(steps.length!==3||ideas.length!==3||!p2||!q2||!btn||!card)return false;
  const h1Text=text(g1.h).replace(/^\d+\s*/,'');
  const names=['Parte 1: remix','Parte 2: Novelo','Compartilhe no fórum'];
  const stepCards=steps.map(([h,t],i)=>el('li',{class:'m4f-step'},
    el('div',{class:'m4f-step-head'},el('span',{class:'m4f-num','aria-hidden':'true'},String(i+1)),el('h3',{},h)),
    el('p',{},t),
    i===0?el('a',{class:'m4f-step-link',href:'https://clic.tltlab.org/unidades/linha-do-tempo-na-idade-media/',target:'_blank',rel:'noopener noreferrer'},'Acessar material',el('span',{'aria-hidden':'true'},' →')):null));
  const ideaCards=ideas.map(([h,t],i)=>el('li',{class:'m4f-idea',style:`--c:${['#dfe6f5','#e3f1e4','#fdf3cf'][i]}`},el('h3',{},h),el('p',{},t)));
  const parts=[
    part('m4f-s1',0,el('h2',{class:'m4p1-sub'},h1Text),
      el('ol',{class:'m4f-steps'},...stepCards),el('h3',{class:'m4f-inspire'},inspTitle),el('ul',{class:'m4f-ideas'},...ideaCards)),
    part('m4f-s2',1,el('h2',{class:'m4p1-sub'},text(g2.h)),
      el('div',{class:'m4f-novelo'},
        el('p',{class:'m4f-novelo-p'},text(p2)),
        el('div',{class:'m4p1-pull m4f-novelo-q'},el('span',{class:'m4p1-pull-bar','aria-hidden':'true'}),el('p',{class:'m4p1-pull-text m4f-q'},text(q2))),
        el('div',{class:'m4f-novelo-go'},btn),
        el('img',{class:'m4f-novelo-img',src:'/assets/novelo-editor.webp',alt:'Editor do Novelo, com a área de mensagens e as conexões entre elas',loading:'lazy'}))),
    forumPart(g3.h,card)
  ];
  const title=el('h1',{},'Sua vez: atividade prática');
  return mountStepScreen(body,title,{names,parts,label:'Sua vez',total:'três',modifier:'m4f'});
}

/* ---------- M4-30: Bastidores ---------- */
export function composeM4Bastidores(body,screen,data){
  if(screen.code!=='M4-30'||body.classList.contains('m4-passo1-screen'))return false;
  const heading=body.querySelector(':scope > h1');
  const slides=(data?.variants?.SlidesM430Desktop||[]).map(node=>{
    const find=(n,tag)=>{if(typeof n==='string')return null;if(n.tag===tag)return n;for(const c of n.children||[]){const r=find(c,tag);if(r)return r;}return null;};
    const flat=n=>typeof n==='string'?n:(n.children||[]).map(flat).join('');
    const h=find(node,'h2'),p=find(node,'p');
    return h&&p?[flat(h),flat(p)]:null;
  }).filter(Boolean);
  if(!heading||slides.length!==4)return false;
  // Quatro cartões grandes empilhados, um aberto por vez (o ativo mostra o texto inteiro). Continuar e Voltar percorrem os cartões,
  // como nas demais telas-passo, e só saem da tela depois do último ou antes do primeiro.
  const tones=[['#e6e7f2','#a5a7ce'],['#dcecf1','#6ea4b7'],['#fdf3cf','#e9bf49'],['#f8e0d6','#d75930']];
  let current=-1,progress=null,base=0;
  const cards=slides.map(([title,paragraph],i)=>{
    const button=el('button',{type:'button',class:'plain m4f-bcard-toggle',id:`m4f-b-${i}-btn`,'aria-expanded':'false','aria-controls':`m4f-b-${i}-panel`},
      el('span',{class:'m4f-num','aria-hidden':'true'},String(i+1)),el('span',{class:'m4f-bcard-title'},title),el('span',{class:'m4p4-plus','aria-hidden':'true'}));
    const panel=el('div',{class:'m4f-bcard-panel',id:`m4f-b-${i}-panel`,role:'region','aria-labelledby':`m4f-b-${i}-btn`,hidden:''},el('p',{},paragraph));
    const card=el('li',{class:'m4f-bcard',style:`--bg:${tones[i][0]};--ac:${tones[i][1]}`},el('h2',{class:'m4f-bcard-head'},button),panel);
    button.addEventListener('click',()=>go(i));
    return {card,button,panel};
  });
  const list=el('ol',{class:'m4f-bacc','aria-label':'Quatro estações dos bastidores da sequência'},...cards.map(c=>c.card));
  const root=el('section',{class:'m4p1 m4f m4f-bast','aria-label':'Bastidores da sequência, em quatro estações'},list);
  function go(next,animate=true){
    if(next<0||next>=cards.length||next===current)return;
    current=next;
    cards.forEach((c,i)=>{
      const on=i===next;
      c.button.setAttribute('aria-expanded',String(on));
      if(on)c.button.setAttribute('aria-current','step');else c.button.removeAttribute('aria-current');
      c.panel.hidden=!on;c.card.classList.toggle('open',on);
    });
    if(!progress){progress=root.closest('.reading')?.querySelector('.composition-position progress')||null;if(progress)base=Number(progress.getAttribute('value'));}
    if(progress)progress.value=base-1+(current+1)/cards.length;
    if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)cards[next].panel.animate([{opacity:0},{opacity:1}],{duration:220,easing:'ease-out'});
  }
  root.goPart=go;root.partIndex=()=>current;root.partCount=cards.length;
  let cameBack=false;
  try{cameBack=Date.now()-Number(sessionStorage.getItem('clic-avamec:m4-voltou')||0)<4000;sessionStorage.removeItem('clic-avamec:m4-voltou');}catch{}
  go(cameBack?cards.length-1:0,false);
  queueMicrotask(()=>{if(!progress){progress=root.closest('.reading')?.querySelector('.composition-position progress')||null;if(progress)base=Number(progress.getAttribute('value'));}if(progress)progress.value=base-1+(current+1)/cards.length;});
  heading.classList.add('m4p1-heading');
  body.classList.add('m4-passo1-screen','m4f-bastidores-screen');
  body.replaceChildren(el('div',{class:'m4p1-head'},heading),root);
  return true;
}

/* ---------- M4-31: O que levamos ---------- */
export function composeM4Levamos(body,screen){
  if(screen.code!=='M4-31'||body.classList.contains('m4f-levamos-screen'))return false;
  const heading=body.querySelector(':scope > h1');
  const box=body.querySelector('[data-name="Bolotas do módulo"]');
  const items=box?[...box.querySelectorAll('[data-name="texto"]')].map(t=>[...t.querySelectorAll(':scope > p')].map(text)):[];
  if(!heading||items.length!==3||items.some(i=>i.length!==2))return false;
  const cards=items.map(([h,t],i)=>el('li',{class:'m4f-take'},bolota(i===0?0:i===1?3:4,'m4p1-bolota m4f-take-dot'),el('h3',{},h),el('p',{},t)));
  const line=el('div',{class:'m4f-take-line','aria-hidden':'true'},el('span',{class:'m4p1-thread'}));
  heading.classList.add('m4p1-heading');
  body.classList.add('m4-passo1-screen','m4f-levamos-screen');
  body.replaceChildren(el('div',{class:'m4p1-head'},heading),el('section',{class:'m4f-takes','aria-label':'Três aprendizados do módulo'},line,el('ul',{class:'m4f-take-list'},...cards)));
  return true;
}
