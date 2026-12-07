// M3-05: quatro lâminas empilhadas, cada uma com uma ilustração mínima. A lâmina escolhida sobe,
// as outras se afastam e o descritivo do componente abre no lugar do texto de abertura.
export const ARTES=["<svg viewBox=\"0 0 120 130\" aria-hidden=\"true\"><ellipse cx=\"44\" cy=\"112\" rx=\"22\" ry=\"5\" fill=\"#2d2d2e22\"/><circle cx=\"44\" cy=\"63\" r=\"7\" fill=\"#23262f\"/><path d=\"M37 73h14l3 26h-5l-1 13h-4l-1-13h-4l-1 13h-4l-1-13h-5z\" fill=\"#23262f\"/><path d=\"M62 18h46a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8H84l-12 12 2-12h-12a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8z\" transform=\"translate(-8 -4)\" fill=\"#fff\" stroke=\"#23262f\" stroke-width=\"2\"/><text x=\"82\" y=\"52\" text-anchor=\"middle\" font-family=\"Rubik,sans-serif\" font-weight=\"500\" font-size=\"30\" fill=\"#d95a2f\">?</text></svg>", "<svg viewBox=\"0 0 120 130\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"116\" rx=\"52\" ry=\"5\" fill=\"#2d2d2e22\"/><rect x=\"4\" y=\"82\" width=\"38\" height=\"32\" fill=\"#a79fd0\" stroke=\"#23262f\" stroke-width=\"2\"/><rect x=\"78\" y=\"82\" width=\"38\" height=\"32\" fill=\"#86bfd2\" stroke=\"#23262f\" stroke-width=\"2\"/><path d=\"M42 82Q60 60 78 82\" fill=\"none\" stroke=\"#23262f\" stroke-width=\"3\" stroke-dasharray=\"1 0\"/><circle cx=\"22\" cy=\"40\" r=\"7\" fill=\"#23262f\"/><path d=\"M15 50h14l3 22h-4l-1 10h-4l-1-10h-4l-1 10h-4l-1-10h-4z\" fill=\"#23262f\"/></svg>", "<svg viewBox=\"0 0 120 130\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"116\" rx=\"50\" ry=\"5\" fill=\"#2d2d2e22\"/><circle cx=\"36\" cy=\"46\" r=\"7\" fill=\"#23262f\"/><path d=\"M29 56h14l3 28h-5l-1 30h-4l-1-30h-4l-1 30h-4l-1-30h-5z\" fill=\"#23262f\" transform=\"translate(0 -2)\"/><path d=\"M42 60l22-20\" stroke=\"#23262f\" stroke-width=\"5\" stroke-linecap=\"round\"/><rect x=\"58\" y=\"14\" width=\"24\" height=\"24\" fill=\"#e3c258\" stroke=\"#23262f\" stroke-width=\"2\" transform=\"rotate(12 70 26)\"/><rect x=\"82\" y=\"92\" width=\"26\" height=\"22\" fill=\"#d95a2f\" stroke=\"#23262f\" stroke-width=\"2\"/><rect x=\"86\" y=\"70\" width=\"26\" height=\"22\" fill=\"#a79fd0\" stroke=\"#23262f\" stroke-width=\"2\"/></svg>", "<svg viewBox=\"0 0 120 130\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"116\" rx=\"46\" ry=\"5\" fill=\"#2d2d2e22\"/><circle cx=\"34\" cy=\"68\" r=\"7\" fill=\"#23262f\"/><path d=\"M27 78h14l3 24h-5l-1 12h-4l-1-12h-4l-1 12h-4l-1-12h-5z\" fill=\"#23262f\" transform=\"translate(0 -1)\"/><circle cx=\"96\" cy=\"76\" r=\"6\" fill=\"#23262f\"/><path d=\"M90 85h12l3 20h-4l-1 10h-3l-1-10h-3l-1 10h-3l-1-10h-4z\" fill=\"#23262f\"/><circle cx=\"48\" cy=\"56\" r=\"2.6\" fill=\"#fff\" stroke=\"#23262f\" stroke-width=\"1.6\"/><circle cx=\"55\" cy=\"47\" r=\"3.6\" fill=\"#fff\" stroke=\"#23262f\" stroke-width=\"1.6\"/><path d=\"M52 34a10 10 0 0 1 12-11 12 12 0 0 1 22-2 11 11 0 0 1 16 10 10 10 0 0 1-4 18H64a9 9 0 0 1-12-15z\" fill=\"#fff\" stroke=\"#23262f\" stroke-width=\"2\"/><ellipse cx=\"82\" cy=\"34\" rx=\"9\" ry=\"8\" fill=\"#d95a2f\" stroke=\"#23262f\" stroke-width=\"1.6\"/></svg>"];
const CORES=[['#d9d3ee','#a79fd0'],['#c3e3ee','#86bfd2'],['#fbe9a6','#e3c258'],['#f9cdb7','#e39a78']];
const BASE_L=440,BASE_A=560,X=220,YS=[118,232,346,460],ESCALA=.86,ABRE=34;
let resizeTimer=0;

function el(tag,attrs={},...children){
  const node=document.createElement(tag);
  for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));
  for(const child of children.flat())if(child!=null)node.append(child instanceof Node?child:document.createTextNode(String(child)));
  return node;
}

function slideTexts(data){
  return (data.variants.SlidesM306Desktop||[]).filter(Boolean).map(slide=>{
    const heading=[];const paragraphs=[];
    const walk=n=>{if(!n||typeof n!=='object')return;if(n.tag==='h2')heading.push(text(n));else if(n.tag==='p')paragraphs.push(text(n));for(const c of n.children||[])walk(c);};
    const text=n=>typeof n==='string'?n:(n.children||[]).map(text).join('');
    walk(slide);
    const own=paragraphs.filter(p=>p&&p!=='Anterior'&&p!=='Próximo'&&!/^\d+ de \d+$/.test(p));
    return {title:heading[0],body:own.join(' ')};
  });
}

export function composeM3Anatomy(body,screen,data){
  if(screen.code!=='M3-05'||body.classList.contains('m3-anatomy-screen'))return false;
  const [heading,intro,subtitle,lead,carousel]=[...body.children];
  const cards=slideTexts(data);
  if(!heading||!intro||!subtitle||!lead||!carousel||cards.length!==4||cards.some(c=>!c.title||!c.body))return false;
  for(const node of [intro,subtitle,lead])node.removeAttribute('style');
  carousel.remove();
  const hint=el('p',{class:'m3a-hint'},'Clique em uma lâmina para ver cada componente.');
  const introBlock=el('div',{class:'m3a-intro'},intro,subtitle,lead);
  const k=el('p',{class:'m3a-kicker'}),title=el('h3',{class:'m3a-title'}),text=el('p',{class:'m3a-body'});
  const card=el('div',{class:'m3a-card','aria-live':'polite'},k,title,text);
  const stack=el('div',{class:'m3a-stack'});
  const tip=el('div',{class:'m3a-tip','aria-hidden':'true'});
  const planes=[],arts=[];
  cards.forEach((c,i)=>{
    const plane=el('button',{type:'button',class:'m3a-plane','aria-label':'Componente '+(i+1)+' de 4: '+c.title});
    plane.style.setProperty('--c',CORES[i][0]);plane.style.setProperty('--e',CORES[i][1]);
    plane.append(el('span',{class:'m3a-fw'},el('span',{class:'m3a-face'})));
    const art=el('div',{class:'m3a-art'});art.innerHTML=ARTES[i];
    const show=()=>{tip.textContent=(i+1)+'. '+c.title;tip.style.left=X+'px';tip.style.top=(Number(plane.dataset.y)+86)+'px';tip.classList.add('on');};
    plane.addEventListener('click',()=>go(i+1));
    plane.addEventListener('mouseenter',show);plane.addEventListener('focus',show);
    plane.addEventListener('mouseleave',()=>tip.classList.remove('on'));plane.addEventListener('blur',()=>tip.classList.remove('on'));
    stack.append(plane);planes.push(plane);arts.push(art);
  });
  arts.forEach(a=>stack.append(a));stack.append(tip);
  const mobileCards=el('div',{class:'m3a-mobile-cards'},...cards.map((c,i)=>
    el('section',{class:'m3a-mobile-card','data-i':String(i)},el('h3',{},c.title),el('p',{},c.body))
  ));
  const stage=el('div',{class:'m3a-stage'},stack);let right;
  const layout=el('div',{class:'m3a-layout'},el('div',{class:'m3a-text'},introBlock,card),(right=el('div',{class:'m3a-right'},stage,hint)),mobileCards);
  let step=0,before=0;
  function go(n){
    n=Math.max(0,Math.min(4,n));const changed=n!==step;step=n;body.dataset.step=String(n);
    planes.forEach((plane,i)=>{
      const sel=n===i+1;let y=YS[i];
      if(n>0){if(sel)y-=18;else if(i+1<n)y-=ABRE;else y+=ABRE;}
      plane.dataset.y=String(y);
      plane.style.setProperty('--x',X+'px');plane.style.setProperty('--y',y+'px');plane.style.setProperty('--s',sel?ESCALA*1.06:ESCALA);
      plane.style.setProperty('--o',n===0||sel?1:.55);plane.style.setProperty('--z',sel?30:20-i);
      if(sel)plane.setAttribute('aria-current','step');else plane.removeAttribute('aria-current');
      const art=arts[i];art.style.setProperty('--x',X+'px');art.style.setProperty('--y',(y+8)+'px');art.style.setProperty('--k',sel?1.02:.8);art.style.setProperty('--o',n===0||sel?1:.55);
    });
    if(n>0){
      const c=cards[n-1];
      const set=()=>{k.textContent='Quatro componentes de uma SD · '+n+' de 4';title.textContent=c.title;text.textContent=c.body;};
      if(changed&&before>0&&!matchMedia('(prefers-reduced-motion:reduce)').matches){card.classList.add('swap');setTimeout(()=>{set();card.classList.remove('swap');},220);}else set();
    }
    before=n;
  }
  body.goAnatomy=go;body.anatomyStep=()=>step;
  function fit(){
    const available=Math.max(240,layout.clientWidth<760?layout.clientWidth:layout.clientWidth-layout.querySelector('.m3a-text').clientWidth-32);
    const height=Math.max(.5,(innerHeight-320)/BASE_A);
    const scale=Math.min(1,available/BASE_L,layout.clientWidth<760?1:Math.max(.62,height));
    stack.style.setProperty('--fit',scale);stage.style.width=(BASE_L*scale)+'px';right.style.width=(BASE_L*scale)+'px';stage.style.height=(BASE_A*scale)+'px';
  }
  body.classList.add('m3-anatomy-screen');
  body.replaceChildren(heading,layout);
  go(0);fit();
  addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(layout.isConnected)fit();},80);});
  if(typeof ResizeObserver!=='undefined'){new ResizeObserver(()=>{if(layout.isConnected)fit();}).observe(layout);}
  return true;
}

// Continuar e Voltar percorrem os quatro componentes antes de sair da tela (somente acima de 650 px).
function holdNavigation(event){
  if(matchMedia('(max-width:650px)').matches)return;
  const body=document.querySelector('.m3-anatomy-screen');
  if(!body||!body.goAnatomy)return;
  const plain=!(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey);
  let direction=0;
  if(event.type==='click'&&plain){
    if(event.target.closest('.page-nav>a:last-child'))direction=1;
    else if(event.target.closest('.page-nav>a:first-child'))direction=-1;
  }else if(event.type==='keydown'&&plain&&!event.target.closest('input,textarea,button,a,summary,dialog')){
    if(event.key==='ArrowRight')direction=1;else if(event.key==='ArrowLeft')direction=-1;
  }
  if(!direction)return;
  const step=body.anatomyStep();
  if((direction>0&&step>=4)||(direction<0&&step<=0))return;
  event.preventDefault();event.stopImmediatePropagation();
  body.goAnatomy(step+direction);
}
if(typeof document!=='undefined'){
  document.addEventListener('click',holdNavigation,true);
  document.addEventListener('keydown',holdNavigation,true);
}
