// M4-18: tela-passo do Passo 5, com cinco partes percorridas por Continuar e Voltar (mesmo esqueleto dos Passos 1 a 4).
// Reúne as antigas M4-18 a M4-22. O texto vem do curso.json, sem reescrita; só os nomes das partes, as legendas dos
// desenhos, "o autor precisa defender suas escolhas", "Aula 5" e "Aula 6" são novos (aprovados no Figma, nós 650:1320,
// 650:1423, 651:1255, 650:1629 e 650:1732). Os títulos das antigas M4-19 a M4-22 ficam no documento, escondidos da vista.
import {el,svg,mountStepScreen} from './m4-passo1.js';

const PARTS=['Avaliação autêntica','Acompanhamento contínuo','Teste cruzado','Rubrica multidimensional','Os três porquês'];
const DIM_STYLE=[['#dfe6f5','#2a4687'],['#e3f1e4','#50a554'],['#fdf3cf','#e9bf49']];
const TRACE=['#50a554','#2a4687','#d75930'];
const TRACE_NAMES=['Quadro Coletivo','justificativas das escolhas','tickets de saída'];
const LOGIC_CAPTION='ajustando botões que não respondem';
const CONCEPT_CAPTION='corrigindo datas desencontradas e estereótipos históricos';
const AUTHOR_LABEL='o autor precisa defender suas escolhas';
const RINGS=['para si mesmo','para a sua comunidade','para a sociedade em geral'];
const ALT_TRACK='Faixa contínua de seis aulas. Acima de cada aula há três vestígios: um do Quadro Coletivo, um das justificativas das escolhas e um dos tickets de saída.';
const ALT_LOGIC='Três blocos ligados em sequência, com a ligação entre o segundo e o terceiro quebrada';
const ALT_CONCEPT='Três faixas de tempo e uma marca vertical fora de lugar, com um ponto de interrogação';
const ALT_RINGS='Três círculos concêntricos: o central é amarelo, o do meio é verde e o externo é lilás. Cada um tem uma legenda: para si mesmo, para a sua comunidade e para a sociedade em geral.';

const sr=text=>el('h2',{class:'m4p5-sr'},text);
const pct=(value,total)=>`${(value/total*100).toFixed(3)}%`;
const part=(i,kids)=>el('div',{class:`m4p1-part m4p5-part-${i+1}`,'data-part':String(i),hidden:''},...kids);

// Parte 1: três cartões de mesma altura.
function partOne(title,first,second,cards,last){
  const items=cards.map(([head,text],i)=>el('li',{class:'m4p5-dim',style:`--bg:${DIM_STYLE[i][0]};--dot:${DIM_STYLE[i][1]}`},
    el('div',{class:'m4p5-dim-head'},el('span',{class:'m4p5-dot','aria-hidden':'true'}),el('h3',{class:'m4p5-card-title'},head)),el('p',{},text)));
  return part(0,[sr(title),el('p',{},first),el('p',{},second),el('ul',{class:'m4p5-dims'},...items),el('p',{},last)]);
}

// Parte 2: faixa contínua com seis marcas sem número, vestígios acima e legenda das três cores.
function partTwo(title,first,second){
  const cols=[1,2,3,4,5,6].map(n=>el('div',{class:'m4p5-day'},
    el('div',{class:'m4p5-traces'},...TRACE.map(color=>el('span',{class:'m4p5-trace',style:`background:${color}`}))),
    el('span',{class:'m4p5-tick'}),el('span',{class:'m4p5-label m4p5-day-name'},`Aula ${n}`)));
  const track=el('div',{class:'m4p5-track'},el('span',{class:'m4p5-band'}),...cols);
  const legend=el('div',{class:'m4p5-legend'},...TRACE_NAMES.map((name,i)=>el('span',{class:'m4p5-label m4p5-key'},el('span',{class:'m4p5-swatch',style:`background:${TRACE[i]}`}),name)));
  const art=el('div',{class:'m4p5-panel m4p5-panel-track',role:'img','aria-label':ALT_TRACK},track,legend);
  // Versão vertical para o celular (mobile-m4.css): uma linha por aula, com a faixa à esquerda.
  const rows=[1,2,3,4,5,6].map(n=>el('li',{class:'m4p5-vrow'},el('span',{class:'m4p5-vtick'}),el('span',{class:'m4p5-label m4p5-vname'},`Aula ${n}`),
    el('span',{class:'m4p5-traces'},...TRACE.map(color=>el('span',{class:'m4p5-trace',style:`background:${color}`})))));
  const vlegend=el('div',{class:'m4p5-legend'},...TRACE_NAMES.map((name,i)=>el('span',{class:'m4p5-label m4p5-key'},el('span',{class:'m4p5-swatch',style:`background:${TRACE[i]}`}),name)));
  const vertical=el('div',{class:'m4p5-panel m4p5-panel-vtrack','aria-hidden':'true'},el('ol',{class:'m4p5-vlist'},...rows),vlegend);
  return part(1,[sr(title),el('p',{},first),el('p',{},second),art,vertical]);
}

// Parte 3: dois cartões de depuração e a linha do autor com as duas perguntas.
function logicArt(){
  const block=(color,left)=>el('span',{class:'m4p5-blk',style:`left:${left}%;--hc:${color}`},el('span',{class:'m4p5-blk-line'}),el('span',{class:'m4p5-blk-line m4p5-blk-short'}));
  const g=svg('svg',{class:'m4p5-links',viewBox:'0 0 100 40',preserveAspectRatio:'none',focusable:'false'},
    svg('path',{d:'M29,20 H35',stroke:'#9ca3af','stroke-width':'2','vector-effect':'non-scaling-stroke',fill:'none'}),
    svg('path',{d:'M65,20 H71',stroke:'#d75930','stroke-width':'2','stroke-dasharray':'3 2','vector-effect':'non-scaling-stroke',fill:'none'}));
  return el('div',{class:'m4p5-art m4p5-art-logic','aria-hidden':'true'},g,block('#10b981',0),block('#3b82f6',35.5),block('#fb923c',71),el('span',{class:'m4p5-x'},'×'));
}
function conceptArt(){
  const bar=(x,y,w,c)=>el('span',{class:'m4p5-strip',style:`left:${x}%;top:${y}%;width:${w}%;background:${c}`});
  return el('div',{class:'m4p5-art m4p5-art-concept','aria-hidden':'true'},el('span',{class:'m4p5-axis'}),
    bar(4,22,22,'#a53237'),bar(30,52,38,'#50a554'),bar(76,22,20,'#2a4687'),el('span',{class:'m4p5-cut'}),el('span',{class:'m4p5-q'},'?'));
}
function partThree(title,first,second,questions){
  const cards=[
    ['Depuração lógica','#2a4687','#dfe6f5',logicArt(),LOGIC_CAPTION,ALT_LOGIC],
    ['Depuração conceitual','#d75930','#fbe3d9',conceptArt(),CONCEPT_CAPTION,ALT_CONCEPT]
  ].map(([head,dot,bg,art,caption,alt])=>el('div',{class:'m4p5-debug',style:`--bg:${bg};--dot:${dot}`,role:'group','aria-label':`${head}: ${alt}`},
    el('div',{class:'m4p5-dim-head'},el('span',{class:'m4p5-dot','aria-hidden':'true'}),el('h3',{class:'m4p5-card-title'},head)),art,el('span',{class:'m4p5-label m4p5-caption'},caption)));
  const ask=el('div',{class:'m4p5-ask'},
    el('div',{class:'m4p5-ask-top'},el('span',{class:'m4p5-label m4p5-ask-label'},AUTHOR_LABEL),el('span',{class:'m4p5-label m4p5-dark'},'Aula 5')),
    el('div',{class:'m4p5-ask-tags'},...questions.map(q=>el('span',{class:'m4p5-tag'},q))));
  const art=el('div',{class:'m4p5-panel m4p5-panel-debug'},el('div',{class:'m4p5-debugs'},...cards),ask);
  return part(2,[sr(title),el('p',{},first),el('p',{},second),art]);
}

// Parte 4: três linhas da rubrica, cada uma com um glifo.
function glyph(i,color){
  if(i===2)return el('span',{class:'m4p5-glyph m4p5-glyph-blocks','aria-hidden':'true'},el('i'),el('i'),el('i'));
  return el('span',{class:'m4p5-glyph m4p5-glyph-path','aria-hidden':'true',style:`--c:${color}`},el('i',{class:'m4p5-from'}),el('i',{class:'m4p5-line'}),el('i',{class:'m4p5-to'}));
}
function partFour(title,intro,rows){
  const styles=[['#e3f1e4','#50a554'],['#fdf3cf','#e9bf49'],['#dfe6f5','#2a4687']];
  const items=rows.map(([head,text],i)=>el('li',{class:'m4p5-row',style:`--bg:${styles[i][0]}`},glyph(i,styles[i][1]),el('h3',{class:'m4p5-card-title'},head),el('p',{},text)));
  return part(3,[sr(title),el('p',{},intro),el('ul',{class:'m4p5-rows'},...items)]);
}

// Parte 5: três anéis concêntricos, cada rótulo ligado ao seu anel por um ponto-guia.
const BOX=[860,232];
function partFive(title,first,last){
  const C=[200,116],R=[42,76,107];
  const dots=[[224,150,'#e9bf49'],[272,94,'#50a554'],[274,39,'#a8a4d8']];
  const ys=[150,94,39];
  const art=svg('svg',{class:'m4p5-rings',viewBox:`0 0 ${BOX[0]} ${BOX[1]}`,preserveAspectRatio:'xMinYMid meet',focusable:'false','aria-hidden':'true'},
    svg('circle',{cx:C[0],cy:C[1],r:R[2],fill:'#e8e8f7',stroke:'#a8a4d8','stroke-width':'2.5'}),
    svg('circle',{cx:C[0],cy:C[1],r:R[1],fill:'#e3f1e4',stroke:'#50a554','stroke-width':'2.5'}),
    svg('circle',{cx:C[0],cy:C[1],r:R[0],fill:'#fdf3cf',stroke:'#e9bf49','stroke-width':'2.5'}),
    ...dots.map(([x,y,color],i)=>svg('line',{x1:x,y1:y,x2:379,y2:y,stroke:'#4a4a4a','stroke-width':'1.5'})),
    ...dots.map(([x,y,color])=>svg('circle',{cx:x,cy:y,r:4.5,fill:color,stroke:'#fff','stroke-width':'1.5'})));
  const labels=RINGS.map((text,i)=>el('span',{class:'m4p5-label m4p5-ring-label',style:`left:${pct(393,BOX[0])};top:${pct(ys[i],BOX[1])}`},text));
  const panel=el('div',{class:'m4p5-panel m4p5-panel-rings',role:'img','aria-label':ALT_RINGS},
    el('div',{class:'m4p5-rings-box'},art,...labels),el('span',{class:'m4p5-label m4p5-dark m4p5-dark-corner'},'Aula 6'));
  // Versão vertical para o celular (mobile-m4.css): três linhas, cada uma com os anéis e o anel da linha em destaque.
  const ringIcon=i=>{
    const fills=[['#fdf3cf','#e9bf49'],['#e3f1e4','#50a554'],['#e8e8f7','#a8a4d8']],radii=[8,15,22];
    return svg('svg',{class:'m4p5-vring-icon',viewBox:'0 0 48 48',focusable:'false','aria-hidden':'true'},
      ...[2,1,0].map(k=>svg('circle',{cx:24,cy:24,r:radii[k],fill:k===i?fills[k][0]:'#fff',stroke:k===i?fills[k][1]:'#d9d9de','stroke-width':k===i?2.5:1.5})));
  };
  const vertical=el('div',{class:'m4p5-panel m4p5-panel-vrings','aria-hidden':'true'},
    el('span',{class:'m4p5-label m4p5-dark'},'Aula 6'),
    ...RINGS.map((text,i)=>el('div',{class:'m4p5-vring'},ringIcon(i),el('span',{class:'m4p5-label m4p5-vring-label'},text))));
  return part(4,[sr(title),el('p',{},first),panel,vertical,el('p',{},last)]);
}

const text=node=>node.textContent.trim();

export function composeM4Passo5(body,screen){
  if(screen.code!=='M4-18'||body.classList.contains('m4p5-screen'))return false;
  const kids=[...body.children];
  const groups=[];
  for(const node of kids){if(node.tagName==='H1')groups.push({h:node,rest:[]});else groups.at(-1)?.rest.push(node);}
  if(groups.length!==5)return false;
  const [a,b,c,d,e]=groups;
  const paras=g=>g.rest.filter(n=>n.tagName==='P').map(text);
  const pa=paras(a),pb=paras(b),pc=paras(c),pd=paras(d),pe=paras(e);
  const quote=b.rest.find(n=>n.tagName==='BLOCKQUOTE');
  const dims=a.rest.find(n=>n.tagName==='DIV'),rubric=d.rest.find(n=>n.tagName==='DIV'),closing=e.rest.find(n=>n.tagName==='DIV');
  const pairs=box=>[...box.querySelectorAll('[data-name="texto"]')].map(item=>[...item.querySelectorAll(':scope > p')].map(text));
  const cards=dims?pairs(dims):[],rows=rubric?pairs(rubric):[];
  const questions=(pc[0]||'').match(/Por que [^?]*\?/g)||[];
  if(pa.length!==3||pb.length!==1||!quote||pc.length!==2||pd.length!==1||pe.length!==1||!closing||
    cards.length!==3||cards.some(x=>x.length!==2)||rows.length!==3||rows.some(x=>x.length!==2)||questions.length!==2)return false;
  const parts=[
    partOne(PARTS[0],pa[0],pa[1],cards,pa[2]),
    partTwo(text(b.h),pb[0],text(quote)),
    partThree(text(c.h),pc[0],pc[1],questions),
    partFour(text(d.h),pd[0],rows),
    partFive(text(e.h),pe[0],text(closing))
  ];
  return mountStepScreen(body,a.h,{names:PARTS,parts,label:'Passo 5',total:'cinco',modifier:'m4p5'});
}
