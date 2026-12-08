import {asset} from './base.js';
const ASSETS=asset('/assets/caramelo-modal/');
const EDITOR='https://clic.tltlab.org/app/caramelo/editor#lib=abs-mov-sandbox&grid=8';
const SLIDES=[
  {title:'Conheça o Caramelo',text:'O Caramelo é uma ferramenta do CLIC para criar desenhos programando o deslocamento de um personagem numa malha quadriculada.'},
  {title:'Monte seu primeiro programa',text:'Arraste os blocos para a área de programação e conecte-os ao bloco de início. Combine movimentos e pintura; depois execute e observe o desenho no tabuleiro.',image:'primeiro-programa.gif',poster:'primeiro-programa.png',alt:'Demonstração real: montagem de uma sequência de movimentos e pintura, seguida da execução no tabuleiro.',posterAlt:'Programa com movimentos e pintura conectado ao bloco de início, ao lado do desenho azul produzido no tabuleiro.'},
  {title:'Repita uma sequência',text:'Quando um trecho do percurso se repete, você pode colocar seus comandos dentro do bloco de repetição. Observe como uma sequência curta produz um padrão no desenho.',image:'repeticao.gif',poster:'repeticao.png',alt:'Demonstração real: comandos de movimento e pintura são colocados dentro do bloco de repetição e executados para formar um padrão em degraus.',posterAlt:'Programa com um bloco de repetição e o padrão de células azuis em degraus no tabuleiro.'},
  {title:'Acompanhe passo a passo',text:'Use o botão de passo a passo, à direita do botão de execução, para avançar um comando por vez. Compare o bloco destacado com o movimento do Caramelo e a pintura no tabuleiro.',image:'passo-a-passo.gif',poster:'passo-a-passo.png',alt:'Demonstração real aproximada: o botão de passo a passo é acionado para acompanhar cada comando, o deslocamento do Caramelo e a pintura do tabuleiro.',posterAlt:'Programa e tabuleiro após a execução passo a passo, com os controles de execução visíveis.'},
  {
    "title": "Sua vez: desenhe com o Caramelo",
    "text": "Abra o Caramelo e escolha uma imagem para reproduzir.",
    "steps": [
      {
        "title": "Escolha uma imagem",
        "text": "Uma casa, uma estrela, as iniciais do seu nome.",
        "marker": asset("/assets/figma-d19da9ed-cbfd-4c4d-b5b4-efee4b3132e6.svg")
      },
      {
        "title": "Programe o caminho",
        "text": "Programe o personagem para percorrer o caminho que desenha essa imagem na malha.",
        "marker": asset("/assets/figma-2425ea01-aed8-4536-88bd-53d2b462828d.svg")
      },
      {
        "title": "Erre e ajuste",
        "text": "Você vai errar a direção, repetir passos a mais, perceber que precisa ajustar a ordem dos comandos. Isso é esperado, é exatamente o processo de depuração que acabamos de discutir.",
        "marker": asset("/assets/figma-dc497928-247e-4514-bffc-69c8dce73517.svg")
      }
    ]
  }
];
const el=(tag,props={},...children)=>{
  const node=document.createElement(tag);
  for(const [key,value]of Object.entries(props))node.setAttribute(key,value);
  node.append(...children);return node;
};
export const ACTIVITY_SLIDE=SLIDES.length-1;
export function renderCarameloModal(target,dialog,{start=0,onActivity}={}){
  const view=el('div',{class:'caramelo-tutorial'});
  const title=el('h3',{id:'caramelo-slide-title',tabindex:'-1'});
  const text=el('p',{class:'caramelo-description'});
  const media=el('div',{class:'caramelo-media'});
  const previous=el('button',{type:'button',class:'plain caramelo-previous'});
  const next=el('button',{type:'button',class:'plain caramelo-next'},'Próximo');
  const experiment=el('a',{href:EDITOR,target:'_blank',rel:'noopener noreferrer',class:'caramelo-experiment'},'Abrir o Caramelo');
  const count=el('span',{class:'caramelo-count','aria-live':'polite','aria-atomic':'true'});
  const controls=el('nav',{'aria-label':'Telas de apresentação do Caramelo',class:'caramelo-controls'},previous,count,next,experiment);
  let index=start,stopAnimation=()=>{};
  function show(focus=false){
    stopAnimation();stopAnimation=()=>{};
    const slide=SLIDES[index];
    title.textContent=slide.title;text.textContent=slide.text;media.replaceChildren();
    if(slide.steps){
      onActivity?.();
      media.append(el('ul',{class:'caramelo-steps'},...slide.steps.map(step=>el('li',{},
        el('img',{src:step.marker,alt:'',width:'24',height:'24'}),
        el('div',{},el('strong',{},step.title),el('p',{},step.text))))));
      media.append(el('p',{class:'caramelo-mobile-note'},'Esta atividade funciona melhor no computador ou no tablet.'));
    }else if(index===0){
      media.append(el('div',{class:'caramelo-introduction'},
        el('img',{src:ASSETS+'mascote.svg',alt:'Mascote original do Caramelo, um cachorro visto de cima.',width:'170',height:'264'}),
        el('div',{},el('p',{class:'caramelo-intro-heading'},'Um cachorro, alguns blocos e muitas possibilidades de desenho.'),el('p',{},'Você organiza os comandos. O Caramelo percorre a malha e pode deixar um rastro colorido pelo caminho.'))));
    }else{
      const image=el('img',{src:ASSETS+slide.image,alt:slide.alt});
      const figure=el('figure',{},image);media.append(figure);
      if(slide.poster){
        let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
        const playback=el('button',{type:'button',class:'plain caramelo-playback'});
        const update=()=>{image.src=ASSETS+(playing?slide.image:slide.poster);image.alt=playing?slide.alt:slide.posterAlt+' Use Reproduzir demonstração para assistir.';playback.textContent=playing?'Parar animação':'Reproduzir animação';};
        playback.addEventListener('click',()=>{playing=!playing;update();});
        stopAnimation=()=>{playing=false;image.src=ASSETS+slide.poster;};update();media.append(playback);
      }
    }
    previous.textContent=index===0?'Voltar ao texto':'Anterior';
    next.hidden=index===SLIDES.length-1;experiment.hidden=index!==SLIDES.length-1;
    count.textContent=`${index+1} de ${SLIDES.length}`;
    if(focus){title.focus({preventScroll:true});dialog.scrollTop=0;}
  }
  previous.addEventListener('click',()=>{if(index===0)dialog.close();else{index--;show(true);}});
  next.addEventListener('click',()=>{if(index<SLIDES.length-1){index++;show(true);}});
  view.append(title,text,media,controls);target.append(view);show();
  dialog.addEventListener('close',()=>stopAnimation(),{once:true});
}
