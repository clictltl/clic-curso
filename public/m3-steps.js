// M3-09: o exemplo em três passos. A lista de passos fica à esquerda e o texto à direita.
// O passo 2 e o passo 3 têm duas partes; "Continuar" e "Voltar" percorrem as cinco partes antes de sair da tela.
// Os textos vêm do curso.json (telas M3-09 a M3-13 reunidas), sem alteração.
import {layerSvg} from './m3-flow.js';
import {ARTES} from './m3-anatomy.js';
const ASSETS='/assets/composicao/';
const WAYS=['bolota-vermelha.svg','bolota-azul.svg','bolota-amarela.svg'];
const el=(tag,attrs={},...kids)=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));n.append(...kids.flat().filter(k=>k!=null));return n;};
const textOf=node=>typeof node==='string'?node:(node.children||[]).map(textOf).join('');

export function stepsSemicircle(steps,renderNode){
  const named=(step,name)=>step.nodes.find(n=>n.props?.['data-name']===name);
  const [s1,s2,pair,s3,more,s4]=steps;
  const cardPart=step=>step.nodes.filter(n=>!['Cartões'].includes(n.props?.['data-name']));
  // Cada parte: passo em destaque, título, subtítulo opcional e nós do curso.json.
  const parts=[
    {step:0,title:s1.title,nodes:s1.nodes},
    {step:1,title:s2.title,nodes:s2.nodes},
    {step:1,title:s2.title,sub:pair.title,nodes:pair.nodes.filter(n=>n.props?.['data-name']!=='Cartões'),bridge:true},
    {step:2,title:s3.title,nodes:s3.nodes},
    {step:2,title:s3.title,sub:more.title,nodes:more.nodes}
  ];
  if(s4){
    parts.push({step:3,title:s4.title,carousel:true,nodes:s4.nodes});
    parts.push({step:3,title:s4.title,nodes:[s4.closing]});
  }
  const labels=['Passo 1','Passo 2','Passo 3','Passo 4'].slice(0,s4?4:3);
  const wayCard=(i,compact)=>el('div',{class:'m3s-way'},el('img',{src:ASSETS+WAYS[i],alt:'',width:28,height:28}),el('div',{},el('strong',{},s4.ways[i].title),el('p',{},s4.ways[i].text)));
  const arts=[];
  const list=el('div',{class:'m3s-stack',role:'group','aria-label':'Passos do exemplo'});
  const items=labels.map((label,i)=>{
    const button=el('button',{type:'button',class:'plain m3s-item','aria-controls':'m3s-panel','aria-label':label},
      el('span',{class:'m3s-num','aria-hidden':'true'},String(i+1)),
      el('span',{class:'m3s-shape'}));
    button.lastChild.append(layerSvg(i));
    button.style.setProperty('--i',String(i));
    button.addEventListener('click',()=>go(parts.findIndex(p=>p.step===i)));
    const art=el('div',{class:'m3s-art','aria-hidden':'true'});art.innerHTML=ARTES[i];art.style.setProperty('--i',String(i));
    list.append(button,art);arts.push(art);return button;
  });
  const panel=el('div',{class:'m3s-panel',id:'m3s-panel','aria-live':'polite'});
  const root=el('section',{class:'m3s','aria-label':'Passos do exemplo'},list,panel);
  let current=-1;
  function go(index,animate=true){
    if(index<0||index>=parts.length)return;
    const part=parts[index],forward=index>current;
    const newStep=current<0||parts[current].step!==part.step;
    current=index;
    items.forEach((b,j)=>{b.setAttribute('aria-pressed',String(j===part.step));b.classList.toggle('done',j<part.step);arts[j].classList.toggle('on',j===part.step);});
    const copy=el('div',{class:'m3s-copy'},el('h2',{},part.title));
    if(part.sub)copy.append(el('h3',{class:'m3s-sub'},part.sub));
    part.nodes.forEach(node=>{
      if(part.bridge&&node.tag==='p'&&textOf(node).trim()==='A ponte pedagógica'){copy.append(el('h3',{class:'m3s-sub'},'A ponte pedagógica'));return;}
      copy.append(renderNode(node));
    });
    if(part.carousel){
      let k=0;
      const slide=el('div',{class:'m3s-slide','aria-live':'polite'});
      const prev=el('button',{type:'button',class:'secondary m3s-prev','aria-label':'Jeito anterior'},'‹');
      const next=el('button',{type:'button',class:'secondary m3s-next','aria-label':'Próximo jeito'},'›');
      const dots=el('span',{class:'m3s-dots','aria-hidden':'true'},...s4.ways.map(()=>el('i')));
      const show=(i,animate=true)=>{
        k=i;slide.replaceChildren(wayCard(i));
        [...dots.children].forEach((d,j)=>d.classList.toggle('on',j===i));
        prev.setAttribute('aria-disabled',String(i===0));next.setAttribute('aria-disabled',String(i===s4.ways.length-1));
        slide.setAttribute('aria-label',`Jeito ${i+1} de ${s4.ways.length}`);
        if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)slide.animate([{opacity:0,translate:'24px 0'},{opacity:1,translate:'0 0'}],{duration:320,easing:'cubic-bezier(.22,1,.36,1)'});
      };
      prev.addEventListener('click',()=>{if(k>0)show(k-1);});
      next.addEventListener('click',()=>{if(k<s4.ways.length-1)show(k+1);});
      show(0,false);
      copy.append(el('div',{class:'m3s-carousel',role:'group','aria-roledescription':'carrossel'},prev,slide,next,dots));
    }
    panel.replaceChildren(copy);
    root.dataset.part=String(index);
    if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      copy.animate([{opacity:0,translate:forward?'0 16px':'0 -10px'},{opacity:1,translate:'0 0'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'});
      
    }
  }
  root.goPart=go;root.partIndex=()=>current;root.partCount=parts.length;
  go(0,false);return root;
}

// Continuar e Voltar percorrem as partes antes de sair da tela.
function holdNavigation(event){
  const root=document.querySelector('.m3s');
  if(!root||!root.goPart)return;
  const plain=!(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey);
  let direction=0;
  if(event.type==='click'&&plain){
    if(event.target.closest('.page-nav>a:last-child'))direction=1;
    else if(event.target.closest('.page-nav>a:first-child'))direction=-1;
  }else if(event.type==='keydown'&&plain&&!event.target.closest('input,textarea,button,a,summary,dialog')){
    if(event.key==='ArrowRight')direction=1;else if(event.key==='ArrowLeft')direction=-1;
  }
  if(!direction)return;
  const at=root.partIndex();
  if((direction>0&&at>=root.partCount-1)||(direction<0&&at<=0))return;
  event.preventDefault();event.stopImmediatePropagation();
  root.goPart(at+direction);
}
if(typeof document!=='undefined'){
  document.addEventListener('click',holdNavigation,true);
  document.addEventListener('keydown',holdNavigation,true);
}
