// M4-12: tela-passo do Passo 3, com três partes percorridas por Continuar e Voltar (mesmo esqueleto dos Passos 1 e 2).
// Reúne as antigas M4-12 e M4-13. O texto vem do curso.json, sem reescrita; só os nomes das partes
// ("O confronto", "O mural" e "Vejo, Penso, Pergunto") são novos (aprovados). O título da antiga M4-13 fica no documento,
// escondido da vista, para leitores de tela. O carrossel "1 de 3" de M4-13 virou três abas (Vejo, Penso, Pergunto).
// O trecho "Vejo, Penso, Pergunto" do parágrafo de abertura da parte 3 continua abrindo o modal M4-14 (rotinas de
// pensamento): o botão é o que o app.js já monta para esse trecho, e aqui só é reaproveitado.
import {el,emphasize,mountStepScreen} from './m4-passo1.js';

const PARTS=['O confronto','O mural','Vejo, Penso, Pergunto'];
// Extensões ILUSTRATIVAS: o texto do curso não traz datas. As posições relativas replicam o desenho do Figma
// (618:838 e 618:944), em porcentagem do trilho: início e largura. Não representam séculos reais.
const SOCIEDADES=[
  {name:'Europa feudal',color:'#78787c',start:25,width:60},
  {name:'Império de Gana',color:'#a53237',start:10,width:45},
  {name:'China Tang e Song',color:'#50a554',start:5,width:65},
  {name:'Império Mali',color:'#2a4687',start:55,width:37},
  {name:'Índia Medieval',color:'#e9bf49',start:20,width:60},
  {name:'Maias',color:'#d75930',start:0,width:65}
];
// Sobreposição destacada na parte 3: do início da Europa feudal ao fim do Império de Gana, nas três primeiras faixas.
const OVERLAP={start:25,width:30};
const VARIANT='SlidesM413Desktop';

const hiddenTitle=text=>el('h2',{class:'m4p3-sr'},text);

function mural(kind){
  const rows=SOCIEDADES.map(({name,color,start,width})=>el('div',{class:'m4p3-row'},
    el('span',{class:'m4p3-label'},name),
    el('span',{class:'m4p3-track'},el('span',{class:'m4p3-bar',style:`left:${start}%;width:${width}%;background:${color}`}))));
  const small=kind==='small';
  const node=el('div',{class:`m4p3-mural m4p3-mural-${kind}`,role:'img',
    'aria-label':'Mural ilustrativo com seis faixas horizontais paralelas, uma por sociedade'
      +(small?'; a sobreposição entre Europa feudal, Império de Gana e China Tang e Song está destacada':'')},...rows);
  if(small)node.append(el('span',{class:'m4p3-overlap',style:`--o-start:${OVERLAP.start/100};--o-width:${OVERLAP.width/100}`}));
  return node;
}

function partOne(paragraph){
  const sentences=paragraph.split(/(?<=\.)\s+/);
  const texts=sentences.length===2?sentences:[paragraph];
  return el('div',{class:'m4p1-part m4p3-part-1','data-part':'0',hidden:''},
    ...texts.map((text,i)=>el('p',{class:'m4p3-body'},...(i===0?emphasize(text,['confronto direto com o incômodo pedagógico'],'m4p3-em'):[text]))));
}

function partTwo(paragraph){
  return el('div',{class:'m4p1-part m4p3-part-2','data-part':'1',hidden:''},
    el('p',{class:'m4p3-body'},...emphasize(paragraph,['faixas horizontais paralelas','extensão no painel corresponde exatamente aos séculos'],'m4p3-em')),
    mural('large'));
}

// Abas (Vejo, Penso, Pergunto) com ARIA de abas: setas esquerda e direita, Home e End. Os três cartões ocupam a mesma
// célula da grade, para que a altura não mude de uma aba para outra; só o da aba atual fica visível.
function tabs(items){
  const list=el('div',{class:'m4p3-tabs',role:'tablist','aria-label':'Rotina de pensamento'});
  const cards=el('div',{class:'m4p3-cards'});
  const buttons=[],panels=[];
  let current=0;
  const select=(i,focus=false)=>{
    current=i;
    buttons.forEach((b,k)=>{
      b.setAttribute('aria-selected',String(k===i));b.tabIndex=k===i?0:-1;
      if(k===i)delete b.dataset.invite;
    });
    panels.forEach((p,k)=>p.classList.toggle('on',k===i));
    if(focus)buttons[i].focus();
  };
  items.forEach(({title,text},i)=>{
    const tab=el('button',{type:'button',class:'plain m4p3-tab',role:'tab',id:`m4p3-tab-${i}`,'aria-controls':`m4p3-panel-${i}`},title);
    tab.addEventListener('click',()=>select(i));
    tab.addEventListener('keydown',event=>{
      if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
      const n=items.length;
      const to=event.key==='ArrowRight'?(current+1)%n:event.key==='ArrowLeft'?(current+n-1)%n:event.key==='Home'?0:event.key==='End'?n-1:null;
      if(to==null)return;
      event.preventDefault();event.stopPropagation();select(to,true);
    });
    buttons.push(tab);
    panels.push(el('div',{class:'m4p3-card',role:'tabpanel',id:`m4p3-panel-${i}`,'aria-labelledby':`m4p3-tab-${i}`},el('p',{class:'m4p3-body'},text)));
    list.append(tab);cards.append(panels[i]);
  });
  select(0);
  return [list,cards];
}

function partThree(title,opening,link,items){
  const parts=opening.textContent.split(link.textContent);
  link.removeAttribute('style');
  link.classList.add('m4p3-link');
  const lead=el('p',{class:'m4p3-body'},parts[0],link,parts.slice(1).join(link.textContent));
  const [list,cards]=tabs(items);
  return el('div',{class:'m4p1-part m4p3-part-3','data-part':'2',hidden:''},
    hiddenTitle(title),lead,mural('small'),list,cards);
}

const plain=node=>typeof node==='string'?node:(node?.children||[]).map(plain).join('');
const find=(node,predicate)=>typeof node==='string'?null:predicate(node)?node:(node.children||[]).map(child=>find(child,predicate)).find(Boolean)||null;

export function composeM4Passo3(body,screen,data){
  if(screen.code!=='M4-12'||body.classList.contains('m4p3-screen'))return false;
  const heading=body.querySelector(':scope > h1');
  const paragraphs=[...body.querySelectorAll(':scope > p')];
  const subheads=[...body.querySelectorAll(':scope > h1')].slice(1).map(h=>h.textContent.trim());
  const link=body.querySelector(':scope > p button.modal-link');
  const slides=(data.variants?.[VARIANT]||[]).filter(Boolean);
  const items=slides.map(slide=>({
    title:plain(find(slide,node=>node.props?.['data-name']==='topo')).trim(),
    text:plain(slide.children[slide.children.length-1]).trim()
  }));
  // p: [confronto, mural, abertura da rotina]; abas: Vejo, Penso, Pergunto, cada uma com o texto de "Nesta etapa".
  if(!heading||paragraphs.length!==3||subheads.length!==1||!link||items.length!==3||items.some(item=>!item.title||!item.text.startsWith('Nesta etapa')))return false;
  const [confronto,muralText,opening]=paragraphs;
  if(!muralText.textContent.includes('faixas horizontais paralelas')||!opening.contains(link))return false;

  const parts=[
    partOne(confronto.textContent.trim()),
    partTwo(muralText.textContent.trim()),
    partThree(subheads[0],opening,link,items)
  ];
  return mountStepScreen(body,heading,{names:PARTS,parts,label:'Passo 3',total:'três',modifier:'m4p3'});
}
