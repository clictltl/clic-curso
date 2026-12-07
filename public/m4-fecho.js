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
const BONES=[['O incômodo inicial','#a53237'],['As tabelas','#2a4687'],['As ramificações','#50a554'],['A depuração','#e9bf49']];
function spineDrawing(){
  const leaf=(x,y,r,c)=>svg('path',{d:'M0,0 C10,-14 30,-14 40,0 C30,14 10,14 0,0Z',transform:`translate(${x} ${y}) rotate(${r})`,fill:c,opacity:'.9'});
  const leaves=[[70,34,-24,'#dfe6f5'],[190,24,10,'#e3f1e4'],[310,34,-16,'#fdf3cf'],[430,24,14,'#f8e0d6'],[130,106,24,'#f8e0d6'],[250,112,-12,'#dfe6f5'],[370,108,20,'#e3f1e4']];
  const art=svg('svg',{viewBox:'0 0 520 140',class:'m4f-spine-svg',focusable:'false'},
    svg('path',{d:'M20,70 H500',stroke:'#2b2b2b','stroke-width':'3','stroke-linecap':'round',fill:'none'}),
    ...leaves.map(l=>leaf(...l)),
    ...BONES.map(([,color],i)=>svg('circle',{cx:70+i*120,cy:70,r:10,fill:color})));
  return el('div',{class:'m4f-spine',role:'img','aria-label':'Uma espinha com quatro nós, cercada de folhas que mudam'},
    art,el('div',{class:'m4f-bones'},...BONES.map(([name])=>el('span',{class:'m4p5-label'},name))),
    el('p',{class:'m4f-cap m4p5-label'},'a espinha fica; as folhas mudam a cada turma'));
}

export function composeM4Viva(body,screen){
  if(screen.code!=='M4-23'||body.classList.contains('m4-passo1-screen'))return false;
  const [a,b]=groupsByH1(body);
  if(!a||!b)return false;
  const paras=g=>g.rest.filter(n=>n.tagName==='P').map(text);
  const pa=paras(a),pb=paras(b),quote=b.rest.find(n=>n.tagName==='BLOCKQUOTE');
  if(pa.length!==1||pb.length!==3||!quote)return false;
  const names=['A espinha dorsal','Turma e repertório','Ferramentas e mediação','Autoria'];
  const parts=[
    part('m4f-p1',0,el('p',{},...emphasize(pa[0],['organismo vivo','A espinha dorsal metodológica permanece sólida'],'m4p1-em')),spineDrawing()),
    part('m4f-p2',1,el('h2',{class:'m4p1-sub'},text(b.h)),el('p',{},pb[0]),
      chips(['filme recente','série histórica','descoberta arqueológica na África','dúvida de um estudante','rotas do Oceano Índico','astronomia dos maias'])),
    part('m4f-p3',2,el('p',{},pb[1]),
      chips(['tabela na lousa','projeto de texto no Novelo','ilustrações dos estudantes','áudios para o chatbot','versão desplugada','Língua Portuguesa e Geografia'])),
    part('m4f-p4',3,el('div',{class:'m4p1-pull'},el('span',{class:'m4p1-pull-bar','aria-hidden':'true'}),el('p',{class:'m4p1-pull-text'},text(quote))),el('p',{},pb[2]))
  ];
  return mountStepScreen(body,a.h,{names,parts,label:'A sequência viva',total:'quatro',modifier:'m4f'});
}

/* ---------- M4-25 a M4-29: Sua vez ---------- */
// Cartão do fórum refeito em partes: as três perguntas viram lista; o campo de resposta e o botão Copiar são os do cartão original.
// Perguntas do fórum no mesmo desenho do acordeão do Passo 4 (fio, bolotas numeradas, linhas coloridas com +), todas abertas.
// Os rótulos "Pergunta 1", "Pergunta 2" e "Navegue pelas postagens" são novos (a revisar).
function questionsAccordion(items){
  const labels=['Pergunta 1','Pergunta 2','Navegue pelas postagens'];
  const kinds=['usar','editar','criar'],nums=['#50a554','#e9bf49','#d75930'],bds=['#e3f1e4','#fdf3cf','#fbe3d9'];
  const rows=items.map((text,i)=>{
    const id=`m4f-q-${i}`;
    const button=el('button',{type:'button',class:'plain m4p4-toggle',id:`${id}-btn`,'aria-expanded':'true','aria-controls':`${id}-panel`},
      el('span',{class:'m4p4-card-title'},labels[i]||`Pergunta ${i+1}`),el('span',{class:'m4p4-plus','aria-hidden':'true'}));
    const panel=el('div',{class:'m4p4-panel',id:`${id}-panel`,role:'region','aria-labelledby':`${id}-btn`},el('p',{},text));
    const card=el('div',{class:`m4p4-card m4p4-card-${kinds[i%3]} open`,style:`--bd:${bds[i%3]}`},el('h3',{class:'m4p4-card-head'},button),panel);
    button.addEventListener('click',()=>{
      const open=button.getAttribute('aria-expanded')!=='true';
      button.setAttribute('aria-expanded',String(open));panel.hidden=!open;card.classList.toggle('open',open);
    });
    return el('li',{class:'m4p4-item'},el('span',{class:'m4p4-num','aria-hidden':'true',style:`--c:${nums[i%3]}`},String(i+1)),card);
  });
  return el('ol',{class:'m4p4-acc m4f-acc'},...rows);
}
function forumPart(heading,card){
  const ps=[...card.querySelectorAll(':scope > p')];
  const field=card.querySelector('textarea'),info=card.querySelector('.note-info'),copy=card.querySelector('[data-copy]');
  const lead=ps.find(p=>/^Depois de analisar/.test(text(p)));
  if(!lead||!field||!copy)return part('m4f-s3',2,el('h2',{class:'m4p1-sub'},text(heading)),card);
  const [intro,...rest]=lead.textContent.split(/\n+(?=\d\.\s)/).map(s=>s.trim()).filter(Boolean);
  const items=rest.map(s=>s.replace(/^\d\.\s*/,''));
  const sub=ps.find(p=>/^Compartilhando/.test(text(p)));
  return part('m4f-s3',2,el('h2',{class:'m4p1-sub'},text(heading)),
    sub?el('h3',{class:'m4p5-sr'},text(sub)):null,el('p',{},intro),
    questionsAccordion(items),
    el('div',{class:'m4f-answer'},field,el('div',{class:'m4f-answer-row'},info,copy)));
}

export function composeM4SuaVez(body,screen){
  if(screen.code!=='M4-25'||body.classList.contains('m4-passo1-screen'))return false;
  const kids=[...body.children];
  const eyebrow=kids.find(n=>n.classList?.contains('activity-eyebrow'));
  const groups=groupsByH1(body);
  if(groups.length!==4)return false;
  const [g1,g2,g3,g4]=groups;
  const steps=[...(g1.rest.find(n=>n.tagName==='OL')?.querySelectorAll('li')||[])].map(li=>[text(li.querySelector('h2')),text(li.querySelector('p'))]);
  const insp=g1.rest.find(n=>n.classList?.contains('activity-inspiration'));
  const ideas=insp?[...insp.querySelectorAll(':scope > div')].map(d=>[text(d.querySelector('h3')),text(d.querySelector('p'))]):[];
  const inspTitle=insp?text(insp.querySelector('h2')):'';
  const p2=g2.rest.find(n=>n.tagName==='P'),q2=g2.rest.find(n=>n.tagName==='BLOCKQUOTE'),btn=g2.rest.find(n=>n.tagName==='A');
  const card=g3.rest.find(n=>n.tagName==='DIV'||n.tagName==='ARTICLE'||n.tagName==='SECTION')||g3.rest[0];
  const p4=g4.rest.filter(n=>n.tagName==='P'),list=g4.rest.find(n=>n.tagName==='UL');
  if(steps.length!==3||ideas.length!==3||!p2||!q2||!btn||!card||p4.length!==2||!list)return false;
  const h1Text=text(g1.h).replace(/^\d+\s*/,'');
  const names=['Parte 1: remix','Parte 2: Novelo','Compartilhe no fórum','Materiais para baixar'];
  const stepCards=steps.map(([h,t],i)=>el('li',{class:'m4f-step'},el('div',{class:'m4f-step-head'},el('span',{class:'m4f-num','aria-hidden':'true'},String(i+1)),el('h3',{},h)),el('p',{},t)));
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
    forumPart(g3.h,card),
    part('m4f-s4',3,el('h2',{class:'m4p1-sub'},text(g4.h)),el('p',{},text(p4[0])),
      el('ul',{class:'m4f-materials'},...[...list.querySelectorAll('li')].map((li,i)=>el('li',{class:'m4f-material',style:`--c:${['#dfe6f5','#fdf3cf'][i%2]}`},text(li)))),
      el('p',{class:'m4f-note m4p5-label'},text(p4[1])))
  ];
  const title=el('h1',{},'Sua vez: atividade prática');
  return mountStepScreen(body,title,{names,parts,label:'Sua vez',total:'quatro',modifier:'m4f'});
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
  const names=['Do Landbot às revoltas','Linhas do tempo não tão lineares','Daí surge o Novelo','A sequência segue viva'];
  const thread=at=>el('div',{class:'m4f-thread','aria-hidden':'true'},el('span',{class:'m4p1-thread'}),...[0,1,2,3].map(i=>{
    const b=bolota(i,'m4p1-bolota m4f-station');if(i!==at)b.classList.add('m4f-off');return b;
  }));
  const parts=slides.map(([title,paragraph],i)=>part('m4f-b',i,thread(i),el('h2',{class:'m4p1-sub'},title),el('p',{class:'m4f-body'},paragraph)));
  return mountStepScreen(body,heading,{names,parts,label:'Bastidores',total:'quatro',modifier:'m4f'});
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
