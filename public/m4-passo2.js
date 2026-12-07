// M4-09: tela-passo do Passo 2, com três partes percorridas por Continuar e Voltar (mesmo esqueleto do Passo 1).
// Reúne as antigas M4-09, M4-10 e M4-11. O texto vem do curso.json, sem reescrita; só os nomes das partes
// ("A pesquisa", "A ponte" e "O Quadro Coletivo") são novos (aprovados). Os títulos das antigas M4-10 e M4-11 ficam
// no documento, escondidos da vista, para leitores de tela.
import {BOLOTAS,el,emphasize,mountStepScreen} from './m4-passo1.js';

const PARTS=['A pesquisa','A ponte','O Quadro Coletivo'];
// Ordem das cinco sociedades no texto: vermelho, azul, verde, amarelo e laranja.
const SOCIEDADES=['Império de Gana','Império Mali','China Tang e Song','Índia Medieval','Maias'];
const ROTULO_PILULAS='em vez de produzirem cartazes livres em texto corrido';
const SKILL='EF07CO01';

const bolota=(index,className)=>{
  const b=BOLOTAS[index];
  return el('img',{class:className,src:b.src,alt:'',width:b.w,height:b.h,draggable:'false'});
};
const hiddenTitle=text=>el('h2',{class:'m4p2-sr'},text);

function partOne(lead,curadoria,fluencia){
  return el('div',{class:'m4p1-part m4p2-part-1','data-part':'0',hidden:''},
    el('p',{class:'m4p2-body'},...emphasize(lead,['construir ativamente o repertório comum'],'m4p2-em')),
    el('p',{class:'m4p2-body'},...emphasize(curadoria,['curadoria prévia dos materiais','o que ele faz com a informação que encontra'],'m4p2-em')),
    el('div',{class:'m4p2-card'},el('p',{},...emphasize(fluencia,['fluência e autonomia'],'m4p2-em'))));
}

function partTwo(title,intro,sequence){
  const pills=SOCIEDADES.map((name,i)=>el('li',{class:'m4p2-pill'},bolota(i,'m4p2-pill-dot'),el('span',{},name)));
  return el('div',{class:'m4p1-part m4p2-part-2','data-part':'1',hidden:''},
    hiddenTitle(title),
    el('p',{class:'m4p2-intro'},...emphasize(intro,['estruturas de dados'],'m4p2-em')),
    el('p',{class:'m4p2-body'},...emphasize(sequence,['Quadro Coletivo','atributos padronizados'],'m4p2-em')),
    el('div',{class:'m4p2-societies','aria-hidden':'true'},
      el('ul',{class:'m4p2-pills'},...pills),
      el('p',{class:'m4p2-caption'},ROTULO_PILULAS)));
}

function partThree(title,opening,headers,standard,closing){
  const head=headers.map(({label,src},i)=>el('th',{scope:'col',class:i===0?'m4p2-th m4p2-th-first':'m4p2-th'},
    el('img',{class:'m4p2-th-icon',src,alt:'',draggable:'false'}),el('span',{},label)));
  const rows=[0,1,2].map(()=>el('tr',{},...headers.map(()=>el('td',{class:'m4p2-td'}))));
  const table=el('table',{class:'m4p2-table'},el('thead',{},el('tr',{},...head)),el('tbody',{'aria-hidden':'true'},...rows));
  return el('div',{class:'m4p1-part m4p2-part-3','data-part':'2',hidden:''},
    hiddenTitle(title),
    el('p',{class:'m4p2-body m4p2-opening'},opening),
    table,
    el('div',{class:'m4p2-skill'},el('span',{class:'m4p2-chip','aria-hidden':'true'},SKILL),el('p',{},standard)),
    el('div',{class:'m4p2-close'},el('span',{class:'m4p2-bar','aria-hidden':'true'}),
      el('p',{class:'m4p2-close-text'},...emphasize(closing,['filtro de pensamento'],'m4p2-em'))));
}

export function composeM4Passo2(body,screen){
  if(screen.code!=='M4-09'||body.classList.contains('m4p2-screen'))return false;
  const heading=body.querySelector(':scope > h1');
  const paragraphs=[...body.querySelectorAll(':scope > p')].map(p=>p.textContent.trim());
  const subheads=[...body.querySelectorAll(':scope > h1')].slice(1).map(h=>h.textContent.trim());
  const quotes=[...body.querySelectorAll(':scope > [data-name="Frase em destaque (compacta)"] p')].map(p=>p.textContent.trim());
  const list=body.querySelector(':scope > [data-name="Lista com bolotas"]');
  const headers=list?[...list.querySelectorAll('[data-name="Item com bolota"]')].map(item=>({
    label:item.querySelector('[data-name="texto"] p')?.textContent.trim(),
    src:item.querySelector('img')?.getAttribute('src')})):[];
  // p: [construcionismo, curadoria, estruturas de dados, sequência didática, tabela, padronização]
  if(!heading||paragraphs.length!==6||subheads.length!==2||quotes.length!==2||headers.length!==6||headers.some(h=>!h.label||!h.src))return false;
  const [lead,curadoria,intro,sequence,opening,standard]=paragraphs;
  if(!SOCIEDADES.every(name=>sequence.includes(name))||!standard.includes(SKILL)||!sequence.includes(ROTULO_PILULAS.replace('em vez','Em vez')))return false;

  const parts=[
    partOne(lead,curadoria,quotes[0]),
    partTwo(subheads[0],intro,sequence),
    partThree(subheads[1],opening,headers,standard,quotes[1])
  ];
  return mountStepScreen(body,heading,{names:PARTS,parts,label:'Passo 2',total:'três',modifier:'m4p2'});
}
