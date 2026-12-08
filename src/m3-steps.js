import {asset} from './base.js';
// M3-09: exemplo prático do Módulo 3 no padrão de tela-passo com submenu vertical à direita.
// Reúne os quatro passos, "Um par curricular" e "Com o que você já tem" em seis partes percorridas
// por "Continuar", "Voltar", setas do teclado ou clique no submenu. Textos preservados de curso.json.
const ASSETS=asset('/assets/composicao/');
const WAYS=['bolota-vermelha.svg','bolota-azul.svg','bolota-amarela.svg'];
const el=(tag,attrs={},...kids)=>{
  const n=document.createElement(tag);
  for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));
  n.append(...kids.flat().filter(k=>k!=null));
  return n;
};
const textOf=node=>typeof node==='string'?node:(node.children||[]).map(textOf).join('');

export function stepsSemicircle(steps,renderNode){
  const [s1,s2,pair,s3,more,s4]=steps;
  const parts=[
    {label:'Passo 1: o coração',title:s1.title,nodes:s1.nodes},
    {label:'Passo 2: computação',title:s2.title,nodes:s2.nodes},
    {label:'Um par curricular',title:s2.title,sub:pair.title,nodes:pair.nodes.filter(n=>n.props?.['data-name']!=='Cartões'),bridge:true},
    {label:'Passo 3: mão na massa',title:s3.title,nodes:s3.nodes},
    {label:'Com o que você já tem',title:s3.title,sub:more.title,nodes:more.nodes}
  ];
  if(s4){
    parts.push({
      label:'Passo 4: sistematização',
      title:s4.title,
      carousel:true,
      nodes:s4.nodes,
      closing:s4.closing
    });
  }

  const wayCard=i=>el('div',{class:'m3s-way'},
    el('img',{src:ASSETS+WAYS[i],alt:'',width:28,height:28}),
    el('div',{},el('strong',{},s4.ways[i].title),el('p',{},s4.ways[i].text)));

  const count=el('p',{class:'m3s-count','aria-live':'polite'});
  const panel=el('div',{class:'m3s-panel',id:'m3s-panel','aria-live':'polite'});
  const main=el('div',{class:'m3s-main'},count,panel);

  const items=parts.map((part,i)=>{
    const button=el('button',{
      type:'button',
      class:'plain m3s-index-item',
      'aria-controls':'m3s-panel',
      'aria-current':'false'
    },
      el('span',{class:'m3s-dot','aria-hidden':'true'}),
      el('span',{class:'m3s-index-label'},part.label));
    button.addEventListener('click',()=>go(i));
    return button;
  });

  const indexNav=el('nav',{class:'m3s-index','aria-label':'Partes do exemplo'},
    el('ol',{},...items.map(button=>el('li',{},button))));

  const root=el('section',{class:'m3s','aria-label':'Passos do exemplo'},main,indexNav);

  let current=-1;
  function go(index,animate=true){
    if(index<0||index>=parts.length)return;
    const part=parts[index],forward=index>current;
    current=index;
    count.textContent=`Parte ${index+1} de ${parts.length}`;
    items.forEach((b,j)=>{
      const on=j===index;
      b.classList.toggle('on',on);
      b.classList.toggle('done',j<index);
      if(on)b.setAttribute('aria-current','step');
      else b.removeAttribute('aria-current');
    });

    const copy=el('div',{class:'m3s-copy'},el('h2',{},part.title));
    if(part.sub)copy.append(el('h3',{class:'m3s-sub'},part.sub));
    part.nodes.forEach(node=>{
      if(part.bridge&&node.tag==='p'&&textOf(node).trim()==='A ponte pedagógica'){
        copy.append(el('h3',{class:'m3s-sub'},'A ponte pedagógica'));
        return;
      }
      copy.append(renderNode(node));
    });

    if(part.carousel&&s4?.ways?.length){
      let k=0;
      const slide=el('div',{class:'m3s-slide','aria-live':'polite'});
      const prev=el('button',{type:'button',class:'secondary m3s-prev','aria-label':'Jeito anterior'},'‹');
      const next=el('button',{type:'button',class:'secondary m3s-next','aria-label':'Próximo jeito'},'›');
      const dots=el('span',{class:'m3s-dots','aria-hidden':'true'},...s4.ways.map(()=>el('i')));
      const show=(i,anim=true)=>{
        k=i;
        slide.replaceChildren(wayCard(i));
        [...dots.children].forEach((d,j)=>d.classList.toggle('on',j===i));
        prev.setAttribute('aria-disabled',String(i===0));
        next.setAttribute('aria-disabled',String(i===s4.ways.length-1));
        slide.setAttribute('aria-label',`Jeito ${i+1} de ${s4.ways.length}`);
        if(anim&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
          slide.animate([{opacity:0,translate:'24px 0'},{opacity:1,translate:'0 0'}],{duration:320,easing:'cubic-bezier(.22,1,.36,1)'});
        }
      };
      prev.addEventListener('click',()=>{if(k>0)show(k-1);});
      next.addEventListener('click',()=>{if(k<s4.ways.length-1)show(k+1);});
      show(0,false);
      copy.append(el('div',{class:'m3s-carousel',role:'group','aria-roledescription':'carrossel'},prev,slide,next,dots));
    }

    if(part.closing){
      copy.append(el('div',{class:'m3s-closing'},renderNode(part.closing)));
    }

    panel.replaceChildren(copy);
    root.dataset.part=String(index);
    if(root.isConnected)root.dispatchEvent(new CustomEvent('clic:part-shown',{bubbles:true}));
    if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      copy.animate([{opacity:0,translate:forward?'0 14px':'0 -10px'},{opacity:1,translate:'0 0'}],{duration:360,easing:'cubic-bezier(.22,1,.36,1)'});
    }
  }

  root.goPart=go;
  root.partIndex=()=>current;
  root.partCount=parts.length;
  go(0,false);
  return root;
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
  event.preventDefault();
  event.stopImmediatePropagation();
  root.goPart(at+direction);
}

if(typeof document!=='undefined'){
  document.addEventListener('click',holdNavigation,true);
  document.addEventListener('keydown',holdNavigation,true);
}
