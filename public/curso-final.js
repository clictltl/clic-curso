// F-01 e F-02: telas finais do curso, depois de M4-31 (O que levamos deste módulo). Mesmo esqueleto das telas-passo
// do Módulo 4 (mountStepScreen). F-01 conta o percurso e convida a continuar com a sequência viva; F-02 apresenta o CLIC,
// as sequências didáticas e as ferramentas.
// Fontes dos fatos: títulos e tópicos dos módulos e compreensões vêm de `summary` e `understandings` do curso.json;
// "Uma sequência viva" é o texto de M4-31; fórum, materiais e Novelo são os textos de M4-25 (M4-28 e M4-29 são seus
// alias); descrições das duas sequências, de M3-17; texto do Novelo, do modal do Novelo (app.js); Caramelo e Grafite,
// do PROJETO.md (seção Formato e ferramentas) e de M3-17. Textos novos (propostas, para o AGY revisar) ficam marcados
// com "// NOVO".
import {el,svg,bolota,BOLOTAS,mountStepScreen} from './m4-passo1.js';

const P1_NAMES=['Os quatro módulos','O que fica','Uma sequência viva'];
const P2_NAMES=['Sequências didáticas','Ferramentas'];
const TINT=[['#dfe6f5','#2a4687'],['#e3f1e4','#50a554'],['#fdf3cf','#e9bf49'],['#fbe3d9','#d75930'],['#f3dcdd','#a53237']];
const SR=text=>el('h2',{class:'cf-sr'},text);
const part=(klass,i,kids)=>el('div',{class:`m4p1-part ${klass}`,'data-part':String(i),hidden:''},...kids);

// NOVO (proposta): frases de ligação das duas telas.
export const F1_LEAD='Você percorreu quatro módulos, da pergunta sobre o que é computação até uma sequência didática vivida do começo ao fim.';
const F1_FIVE='Cinco compreensões atravessam esses módulos.';
const F1_LIVE='O curso termina aqui, mas a sequência continua com você.';
export const F2_LEAD='O CLIC é uma iniciativa do Transformative Learning Technologies Lab (Universidade Columbia) voltada à integração da computação na Educação Básica. Ancorado na BNCC Computação e no construcionismo, promove o codesenho de sequências didáticas interdisciplinares, ferramentas sob medida e formação de professores.';
// Textos reaproveitados de M4-31 e M4-25.
export const LIVING=['Uma sequência viva','O planejamento é um artefato aberto, que se reconstrói a cada nova turma.'];
export const ACTIONS=[
  {title:'Fórum do Módulo 4',text:'Compartilhe suas ideias com os colegas de curso no fórum deste módulo.',href:'/modulo-4/forum/',route:true,label:'Ir ao fórum'},
  {title:'Materiais da sequência',text:'Consulte os materiais da sequência no CLIC, especialmente o Material do Professor e os Slides de Apoio.',href:'https://clic.tltlab.org/unidades/linha-do-tempo-na-idade-media/',route:false,label:'Acessar os materiais no CLIC'},
  {title:'Novelo',text:'Abra a plataforma do Novelo e explore livremente a interface.',href:'https://clic.tltlab.org/app/novelo/editor',route:false,label:'Abrir o Novelo'}
];
// M3-17.
export const SEQUENCES=[
  {kind:'timeline',title:'Linha do tempo na Idade Média',text:'Aqui juntamos História e Computação para aprender mais sobre o conceito de linha do tempo e a história e acontecimentos de diferentes povos no período da Idade Média.',href:'https://clic.tltlab.org/unidades/linha-do-tempo-na-idade-media/',label:'Conheça a unidade'},
  {kind:'grid',title:'Criando desenhos com o Caramelo',text:'Nesta sequência as crianças descobrem maneiras diferentes de criar algoritmos e desenhos divertidos usando o Caramelo, um cachorrinho que se move na malha quadriculada.',href:'https://clic.tltlab.org/unidades/612/',label:'Conheça a unidade'}
];
export const PENDING='Os links das sequências estão disponíveis em breve.'; // NOVO (a frase do site é "Link disponível em breve.")
export const TOOLS=[
  {kind:'caramelo',name:'Caramelo',logo:'/assets/ferramentas/caramelo.svg',text:'Descubra como a lógica de programação funciona na prática ao mover o Caramelo pelo grid, transformando sequências de blocos em desenhos.',href:'https://clic.tltlab.org/app/caramelo/',moreHref:'https://clic.tltlab.org/ferramentas/caramelo/',label:'Acesse a ferramenta',tint:3},
  {kind:'grafite',name:'Grafite',logo:'/assets/ferramentas/grafite.svg',text:'Descubra uma nova maneira de organizar, visualizar e comparar informações a partir do Grafite, uma ferramenta que simplifica a construção de grafos.',href:'https://clic.tltlab.org/app/grafite/',moreHref:'https://clic.tltlab.org/ferramentas/grafite/',label:'Acesse a ferramenta',tint:2},
  {kind:'novelo',name:'Novelo',logo:'/assets/ferramentas/novelo.svg',text:'Descubra como a lógica de programação funciona na prática ao criar chatbots interativos que tomam decisões e constroem diálogos personalizados.',href:'https://clic.tltlab.org/app/novelo/',moreHref:'https://clic.tltlab.org/ferramentas/novelo/',label:'Acesse a ferramenta',tint:1}
];

const link=(a,klass,kids)=>{
  const attrs={class:klass,href:a.href};
  if(a.route)attrs['data-route']='';else{attrs.target='_blank';attrs.rel='noopener noreferrer';}
  return el('a',attrs,...kids);
};
const cardArrow=()=>svg('svg',{class:'cf-go',viewBox:'0 0 24 12','aria-hidden':'true',focusable:'false'},
  svg('path',{d:'M1,6 H21 M16,1.5 L21.5,6 L16,10.5',fill:'none',stroke:'currentColor','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round'}));

// ---------- F-01 ----------
function modulesPart(summary){
  const cols=summary.map((group,i)=>el('li',{class:'cf-module'},
    bolota(i,'m4p1-bolota cf-module-dot'),
    el('span',{class:'cf-label'},`Módulo ${group.module}`),
    el('h3',{class:'cf-card-title'},group.title),
    el('ul',{class:'cf-topics'},...group.items.filter(([,code])=>!code.startsWith('F-')).map(([name])=>el('li',{class:'cf-label'},name)))));
  return part('cf-part-1',0,[SR(P1_NAMES[0]),el('p',{},F1_LEAD),
    el('div',{class:'cf-path'},el('span',{class:'cf-thread','aria-hidden':'true'}),el('ol',{class:'cf-modules'},...cols))]);
}
function understandingsPart(list){
  const rows=list.map((u,i)=>el('li',{class:'cf-row'},bolota(i,'m4p1-bolota cf-row-dot'),
    el('div',{class:'cf-row-copy'},el('h3',{class:'cf-card-title'},u.title.replace(/^\d+\.\s*/,'')),el('p',{},u.summary))));
  return part('cf-part-2',1,[SR(P1_NAMES[1]),el('p',{},F1_FIVE),
    el('div',{class:'cf-five'},el('span',{class:'cf-thread-v','aria-hidden':'true'}),el('ul',{class:'cf-rows'},...rows))]);
}
function livePart(){
  const cards=ACTIONS.map((a,i)=>link(a,'cf-card',[
    el('h3',{class:'cf-card-title'},a.title),el('p',{},a.text),
    el('span',{class:'cf-card-cta'},a.label,cardArrow())]));
  cards.forEach((c,i)=>c.style.setProperty('--bg',TINT[[1,2,3][i]][0]));
  return part('cf-part-3',2,[SR(P1_NAMES[2]),
    el('div',{class:'m4p1-pull cf-pull'},el('span',{class:'m4p1-pull-bar','aria-hidden':'true'}),
      el('div',{},el('p',{class:'cf-pull-title'},LIVING[0]),el('p',{class:'cf-pull-text'},LIVING[1]))),
    el('p',{},F1_LIVE),el('div',{class:'cf-cards'},...cards)]);
}

// ---------- F-02 ----------
function seqArt(kind){
  if(kind==='timeline')return el('div',{class:'cf-art cf-art-line','aria-hidden':'true'},el('span',{class:'cf-art-thread'}),...BOLOTAS.map((_,i)=>bolota(i,'m4p1-bolota cf-art-dot')));
  const cells=[];
  for(let r=0;r<3;r++)for(let c=0;c<9;c++)cells.push(svg('rect',{x:c*18+1,y:r*18+1,width:16,height:16,rx:2,fill:'#fff',stroke:'#d9d3c2','stroke-width':'1'}));
  return el('div',{class:'cf-art cf-art-grid','aria-hidden':'true'},svg('svg',{viewBox:'0 0 162 54',preserveAspectRatio:'xMidYMid meet',focusable:'false'},...cells,
    svg('path',{d:'M10,10 H46 V28 H82 V46 H118',fill:'none',stroke:'#d75930','stroke-width':'3','stroke-linecap':'round','stroke-linejoin':'round'}),
    svg('circle',{cx:118,cy:46,r:6,fill:'#e9bf49',stroke:'#2b2b2b','stroke-width':'2'})));
}
function sequencesPart(){
  const cards=SEQUENCES.map((s,i)=>el('li',{class:'cf-seq',style:`--bg:${TINT[i?3:2][0]}`},
    seqArt(s.kind),
    el('h3',{class:'cf-card-title'},s.title),el('p',{},s.text)));
  return part('cf-part-1',0,[SR(P2_NAMES[0]),el('p',{},F2_LEAD),el('ul',{class:'cf-seqs'},...cards),el('p',{class:'cf-label cf-pending'},PENDING)]);
}
function toolArt(kind){
  const box=(x,y,color)=>svg('rect',{x,y,width:34,height:22,rx:5,fill:'#fff',stroke:color,'stroke-width':'2.5'});
  let inner;
  if(kind==='caramelo'){
    const cells=[];for(let r=0;r<3;r++)for(let c=0;c<6;c++)cells.push(svg('rect',{x:c*18+1,y:r*18+1,width:16,height:16,rx:2,fill:'#fff',stroke:'#e7b9a6','stroke-width':'1'}));
    inner=[...cells,svg('path',{d:'M10,10 H28 V28 H64 V46',fill:'none',stroke:'#d75930','stroke-width':'3','stroke-linecap':'round','stroke-linejoin':'round'}),svg('circle',{cx:64,cy:46,r:6,fill:'#d75930'})];
    return svg('svg',{viewBox:'0 0 108 54',focusable:'false'},...inner);
  }
  if(kind==='novelo'){
    inner=[svg('path',{d:'M36,21 H50 M84,21 H98 M67,32 V41',fill:'none',stroke:'#8a8a8a','stroke-width':'2'}),
      box(2,10,'#50a554'),box(50,10,'#2a4687'),box(98,10,'#d75930'),box(50,40,'#2a4687')];
    return svg('svg',{viewBox:'0 0 134 66',focusable:'false'},...inner);
  }
  const nodes=[[14,30,'#e9bf49'],[48,10,'#2a4687'],[48,50,'#50a554'],[86,30,'#d75930'],[116,12,'#a53237']];
  inner=[svg('path',{d:'M14,30 L48,10 M14,30 L48,50 M48,10 L86,30 M48,50 L86,30 M86,30 L116,12',fill:'none',stroke:'#8a8a8a','stroke-width':'2'}),
    ...nodes.map(([cx,cy,color])=>svg('circle',{cx,cy,r:8,fill:color}))];
  return svg('svg',{viewBox:'0 0 130 60',focusable:'false'},...inner);
}
function toolsPart(){
  const cards=TOOLS.map(t=>{
    const kids=[el('div',{class:'cf-tool-art','aria-hidden':'true'},toolArt(t.kind)),el('h3',{class:'cf-card-title'},t.name),el('p',{},t.text)];
    if(t.href)kids.push(el('span',{class:'cf-card-cta'},t.label,cardArrow()));
    const node=t.href?link(t,'cf-card cf-tool',kids):el('div',{class:'cf-card cf-tool cf-tool-plain'},...kids);
    node.style.setProperty('--bg',TINT[t.tint][0]);return node;
  });
  const site=el('div',{class:'cf-site'},
    el('a',{class:'cf-site-link',href:'https://clic.tltlab.org/',target:'_blank',rel:'noopener noreferrer'},'Conhecer o CLIC',cardArrow()),
    el('span',{class:'cf-label'},'clic.tltlab.org'));
  return part('cf-part-2',1,[SR(P2_NAMES[1]),el('div',{class:'cf-cards cf-tools'},...cards),site]);
}

export function composeCursoFinal(body,screen,data){
  if(!['F-01','F-02'].includes(screen.code)||body.classList.contains('cf-screen'))return false;
  const heading=body.querySelector('h1');
  if(!heading)return false;
  if(screen.code==='F-01'){
    if(!data.summary?.length||data.understandings?.length!==5)return false;
    return mountStepScreen(body,heading,{names:P1_NAMES,parts:[modulesPart(data.summary),understandingsPart(data.understandings),livePart()],label:'Percurso do curso',total:'três',modifier:'cf'});
  }
  const done=mountStepScreen(body,heading,{names:P2_NAMES,parts:[sequencesPart(),toolsPart()],label:'O CLIC',total:'duas',modifier:'cf'});
  if(done)lastScreenNavigation(body.querySelector('.m4p1'));
  return done;
}

// F-02 é a última tela: o botão da base abre o percurso em vez de "Continuar" (e m4-passo1.js só retém links). Enquanto
// houver parte seguinte, o botão vira "Continuar" e avança a parte; na última parte volta a ser "Ver percurso".
function lastScreenNavigation(root){
  const button=()=>document.querySelector('.page-nav>button[data-open-path]');
  const sync=()=>{
    const b=button();if(!b)return;
    if(!b.dataset.label)b.dataset.label=b.textContent;
    b.textContent=root.partIndex()<root.partCount-1?'Continuar':b.dataset.label;
  };
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-part']});
  requestAnimationFrame(()=>requestAnimationFrame(sync));
  const advance=event=>{
    const b=button();
    if(!b||!root.isConnected||root.partIndex()>=root.partCount-1)return;
    if(event.type==='click'&&b.contains(event.target)){event.preventDefault();event.stopImmediatePropagation();root.goPart(root.partIndex()+1);}
  };
  document.addEventListener('click',advance,true);
}
