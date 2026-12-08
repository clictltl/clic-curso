import {asset} from './base.js';
// M4-15: tela-passo do Passo 4, com quatro partes percorridas por Continuar e Voltar (mesmo esqueleto dos Passos 1 a 3).
// Reúne as antigas M4-15, M4-16 e M4-17. O texto vem do curso.json, sem reescrita; só os nomes das partes
// ("Usar, editar e criar", "Como o Novelo entra", "O que é o Novelo" e "O que o estudante faz"), o rótulo
// "as Aulas 4 e 5 começam aqui" e os rótulos dos desenhos são novos (aprovados no Figma, nós 633:845 a 633:1217).
// Os títulos das antigas M4-16 e M4-17 ficam no documento, escondidos da vista, para leitores de tela.
// A citação com a habilidade EF07CO03 (bloco de citação de M4-16) não aparece no desenho aprovado e não foi exibida.
import {el,svg,mountStepScreen} from './m4-passo1.js';

const PARTS=['Usar, editar e criar','Como o Novelo entra','O que é o Novelo','O que o estudante faz'];
const VARIANT='SlidesM415Desktop';
const NUM_COLORS=['#50a554','#e9bf49','#d75930'];
const NOVELO_ALT='Captura do editor do Novelo. Um bloco verde de início está ligado a um bloco azul de mensagem, que se liga a um bloco laranja de pergunta aberta.';
const NOVELO_FIG_ALT='Esquema do editor do Novelo: os blocos Início, Mensagem e Pergunta aberta formam o projeto-base funcional; um bloco Mensagem novo, com borda tracejada, é o acrescentado pela turma depois da pergunta.';
const CARD_ALT_1='Quatro marcadores de dados, geografia, comércio, cultura e vida cotidiana, apoiados em uma linha de tabela';
const CARD_ALT_2='Três faixas de tempo sobrepostas, cortadas por uma linha vertical no ano 900';

const hiddenTitle=text=>el('h2',{class:'m4p4-sr'},text);
const pct=(value,total)=>`${(value/total*100).toFixed(3)}%`;

// Parte 1: acordeão exclusivo (abrir um cartão fecha o outro). Todos começam fechados.
function accordion(items){
  const toggles=[],panels=[],cards=[];
  const set=(open)=>{
    toggles.forEach((button,i)=>{
      const on=i===open;
      button.setAttribute('aria-expanded',String(on));
      panels[i].hidden=!on;
      cards[i].classList.toggle('open',on);
    });
  };
  const rows=items.map(({title,text},i)=>{
    const id=`m4p4-acc-${i}`;
    const pill=i===1?el('span',{class:'m4p4-pill'},'as Aulas 4 e 5 começam aqui'):null;
    const button=el('button',{type:'button',class:'plain m4p4-toggle',id:`${id}-btn`,'aria-expanded':'false','aria-controls':`${id}-panel`},
      el('span',{class:'m4p4-card-title'},title),pill,el('span',{class:'m4p4-plus','aria-hidden':'true'}));
    const panel=el('div',{class:'m4p4-panel',id:`${id}-panel`,role:'region','aria-labelledby':`${id}-btn`,hidden:''},el('p',{},text));
    const card=el('div',{class:`m4p4-card m4p4-card-${['usar','editar','criar'][i]}`},el('h3',{class:'m4p4-card-head'},button),panel);
    button.addEventListener('click',()=>{
      const wasOpen=button.getAttribute('aria-expanded')==='true';
      // O primeiro clique em qualquer cartão encerra o convite do cartão Editar.
      for(const node of card.closest('.m4p4-acc').querySelectorAll('[data-invite]'))delete node.dataset.invite;
      set(wasOpen?-1:i);
    });
    toggles.push(button);panels.push(panel);cards.push(card);
    return el('li',{class:'m4p4-item'},el('span',{class:'m4p4-num','aria-hidden':'true',style:`--c:${NUM_COLORS[i]}`},String(i+1)),card);
  });
  return el('ol',{class:'m4p4-acc'},...rows);
}

function partOne(title,mito,items){
  return el('div',{class:'m4p1-part m4p4-part-1','data-part':'0',hidden:''},
    hiddenTitle(title),el('p',{class:'m4p4-body'},mito),accordion(items));
}

// Bloco do editor do Novelo (desenho da parte 2). Posições em porcentagem do quadro de 860 por 238.
function block({x,y,w,h,color,label,lines,fresh}){
  const kids=[el('span',{class:'m4p4-blk-head',style:`height:${pct(30,h)}`},label),
    ...lines.map(([ly,lw])=>el('span',{class:'m4p4-blk-line',style:`top:${pct(ly,h)};left:${pct(12,w)};width:${pct(lw,w)};height:${pct(8,h)}`}))];
  return el('div',{class:`m4p4-blk ${fresh?'m4p4-blk-new':''}`,style:`left:${pct(x,860)};top:${pct(y,238)};width:${pct(w,860)};height:${pct(h,238)};--hc:${color}`},...kids);
}
function flow(){
  const links=svg('svg',{class:'m4p4-links',viewBox:'0 0 860 238',preserveAspectRatio:'none',focusable:'false'},
    ['M194,138 C222,138 222,105 250,105','M440,72 H500','M690,72 H755.5 V140'].map(d=>
      svg('path',{d,fill:'none',stroke:'#9ca3af','stroke-width':'2','vector-effect':'non-scaling-stroke'})));
  const art=el('div',{class:'m4p4-flow-art m4p4-flow-h','aria-hidden':'true'},links,
    block({x:24,y:70,w:170,h:70,color:'#10b981',label:'Início',lines:[[42,120]]}),
    block({x:250,y:30,w:190,h:84,color:'#3b82f6',label:'Mensagem',lines:[[42,140],[58,110]]}),
    block({x:500,y:30,w:190,h:84,color:'#fb923c',label:'Pergunta aberta',lines:[[42,140],[58,110]]}),
    block({x:643,y:140,w:190,h:70,color:'#3b82f6',label:'Mensagem',lines:[[42,140]],fresh:true}),
    el('span',{class:'m4p4-flow-note',style:`left:${pct(24,860)};top:${pct(148,238)}`},'projeto-base funcional'),
    el('span',{class:'m4p4-flow-tag',style:`left:${pct(250,860)};top:${pct(198,238)}`},'blocos acrescentados pela turma'));
  return el('figure',{class:'m4p4-flow'},art,flowVertical(),el('figcaption',{class:'m4p4-sr'},NOVELO_FIG_ALT));
}
// Versão vertical do mesmo fluxo, exibida só no celular (mobile-m4.css); no desktop fica escondida.
function flowVertical(){
  const node=(color,label,fresh)=>el('div',{class:`m4p4-vblk ${fresh?'m4p4-vblk-new':''}`,style:`--hc:${color}`},
    el('span',{class:'m4p4-vblk-head'},label),el('span',{class:'m4p4-vblk-line'}),el('span',{class:'m4p4-vblk-line m4p4-vblk-short'}));
  const join=()=>el('span',{class:'m4p4-vjoin'});
  return el('div',{class:'m4p4-flow-v','aria-hidden':'true'},
    el('div',{class:'m4p4-vgroup'},node('#10b981','Início'),join(),node('#3b82f6','Mensagem'),join(),node('#fb923c','Pergunta aberta'),
      el('span',{class:'m4p4-flow-note'},'projeto-base funcional')),
    el('span',{class:'m4p4-vjoin m4p4-vjoin-long'}),node('#3b82f6','Mensagem',true),
    el('span',{class:'m4p4-flow-tag m4p4-vtag'},'blocos acrescentados pela turma'));
}
function partTwo(title,first,second){
  return el('div',{class:'m4p1-part m4p4-part-2','data-part':'1',hidden:''},
    hiddenTitle(title),el('p',{class:'m4p4-body'},first),el('p',{class:'m4p4-body'},second),flow());
}

// Parte 3: captura real do Novelo com três marcadores numerados em HTML, posicionados em porcentagem sobre a imagem.
const MARKS=[[1,33.0,7.0],[2,75.6,59.1],[3,64.4,42.8]];
const LEGEND=['bloco de mensagem','bloco de pergunta','conexão entre os blocos'];
function partThree(title,first,credit,last){
  const shot=el('div',{class:'m4p4-shot'},
    el('img',{class:'m4p4-shot-img',src:asset('/assets/novelo-editor.webp'),alt:NOVELO_ALT,width:1120,height:335,decoding:'async'}),
    ...MARKS.map(([n,x,y])=>el('span',{class:'m4p4-mark','aria-hidden':'true',style:`left:${x}%;top:${y}%`},String(n))));
  const figure=el('figure',{class:'m4p4-shot-fig'},shot,credit?el('figcaption',{class:'m4p4-sr'},credit):null);
  const legend=el('ol',{class:'m4p4-legend'},...LEGEND.map((text,i)=>el('li',{},el('span',{class:'m4p4-mark m4p4-mark-static','aria-hidden':'true'},String(i+1)),text)));
  return el('div',{class:'m4p1-part m4p4-part-3','data-part':'2',hidden:''},
    hiddenTitle(title),el('p',{class:'m4p4-body'},first),figure,legend,el('p',{class:'m4p4-body'},last));
}

// Parte 4: dois cartões lado a lado, cada um com um desenho pequeno acima do texto.
const chip=(x,y,w,text)=>el('span',{class:'m4p4-chip',style:`left:${pct(x,370)};top:${pct(y,150)}`},text);
function dataArt(){
  return el('div',{class:'m4p4-art m4p4-art-data',role:'img','aria-label':CARD_ALT_1},
    chip(0,14,119,'geografia'),chip(182,14,118,'comércio'),chip(0,72,101,'cultura'),chip(182,72,156,'vida cotidiana'),
    el('span',{class:'m4p4-wire'}));
}
function timeArt(){
  const bar=(x,y,w,color)=>el('span',{class:'m4p4-strip',style:`left:${pct(x,370)};top:${pct(y,150)};width:${pct(w,370)};background:${color}`});
  return el('div',{class:'m4p4-art m4p4-art-time',role:'img','aria-label':CARD_ALT_2},
    el('span',{class:'m4p4-axis'}),bar(40,10,170,'#a53237'),bar(70,46,190,'#50a554'),bar(110,82,200,'#78787c'),
    el('span',{class:'m4p4-cut'}),el('span',{class:'m4p4-year'},'ano 900'));
}
function partFour(title,items){
  const arts=[dataArt,timeArt];
  const cards=items.map(([head,text],i)=>el('div',{class:`m4p4-duo-card m4p4-duo-${i}`},arts[i](),el('h3',{class:'m4p4-duo-title'},head),el('p',{},text)));
  return el('div',{class:'m4p1-part m4p4-part-4','data-part':'3',hidden:''},hiddenTitle(title),el('div',{class:'m4p4-duo'},...cards));
}

const plain=node=>typeof node==='string'?node:(node?.children||[]).map(plain).join('');
const find=(node,predicate)=>typeof node==='string'?null:predicate(node)?node:(node.children||[]).map(child=>find(child,predicate)).find(Boolean)||null;

export function composeM4Passo4(body,screen,data){
  if(screen.code!=='M4-15'||body.classList.contains('m4p4-screen'))return false;
  const heading=body.querySelector(':scope > h1');
  const paragraphs=[...body.querySelectorAll(':scope > p')].map(p=>p.textContent.trim());
  const subheads=[...body.querySelectorAll(':scope > h1')].slice(1).map(h=>h.textContent.trim());
  const figure=body.querySelector(':scope > figure');
  const list=[...body.querySelectorAll(':scope > [data-name="Lista com bolotas"] [data-name="texto"]')]
    .map(box=>[...box.querySelectorAll(':scope > p')].map(p=>p.textContent.trim()));
  const slides=(data.variants?.[VARIANT]||[]).filter(Boolean);
  const cards=slides.map(slide=>({
    title:plain(find(slide,node=>node.props?.['data-name']==='topo')).trim(),
    text:plain(slide.children.find(child=>child.tag==='p')).trim()
  }));
  // p: [mito, Novelo entra, objeto para pensar com, o que é o Novelo, chatbot]; cartões: Usar, Editar, Criar.
  if(!heading||paragraphs.length!==5||subheads.length!==2||list.length!==2||list.some(pair=>pair.length!==2)||
    cards.length!==3||cards.some(card=>!card.title||!card.text)||!paragraphs[1].startsWith('Nas Aulas 4 e 5'))return false;
  const credit=figure?.querySelector('figcaption')?.textContent.trim()||'';
  const parts=[
    partOne(PARTS[0],paragraphs[0],cards),
    partTwo(subheads[0],paragraphs[1],paragraphs[2]),
    partThree(subheads[1],paragraphs[3],credit,paragraphs[4]),
    partFour(PARTS[3],list)
  ];
  return mountStepScreen(body,heading,{names:PARTS,parts,label:'Passo 4',total:'quatro',modifier:'m4p4'});
}
