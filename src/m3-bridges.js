import {asset} from './base.js';
// M3-01: as quatro áreas viram um percurso de bolotas, como a linha do tempo do Módulo 1.
// Os textos são os do carrossel "Uma ponte em cada área" (M3-02), sem alteração.
const ASSETS=asset('/assets/composicao/');
const MARKERS=['bolota-laranja.svg','bolota-amarela.svg','bolota-lilas.svg','bolota-azul.svg'];
const plain=node=>typeof node==='string'?node:node?.children?.map(plain).join('')||'';

function el(tag,attrs={},...children){
  const node=document.createElement(tag);
  for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));
  for(const child of children.flat())if(child!=null)node.append(child instanceof Node?child:document.createTextNode(String(child)));
  return node;
}

function areas(data){
  return (data.variants.SlidesM302Desktop||[]).filter(Boolean).map(slide=>{
    const heads=[],paras=[];
    (function walk(n){if(!n||typeof n!=='object')return;if(n.tag==='h2')heads.push(plain(n).trim());else if(n.tag==='p')paras.push(plain(n).trim());(n.children||[]).forEach(walk);})(slide);
    const text=paras.filter(p=>p&&p!=='Anterior'&&p!=='Próximo'&&!/^\d+ de \d+$/.test(p)).sort((a,b)=>b.length-a.length)[0]||'';
    return {title:heads[0],text};
  });
}

export function composeM3Bridges(body,screen,data){
  if(screen.code!=='M3-01'||body.classList.contains('m3-bridges-screen'))return false;
  const items=areas(data);
  if(items.length!==4||items.some(i=>!i.title||!i.text)||body.children.length<4)return false;
  const [heading,intro,box,lead]=[...body.children];
  const track=el('ol',{class:'m3b-track'});
  const panel=el('div',{class:'m3b-panel',id:'m3b-panel','aria-live':'polite'},el('p',{class:'m3b-invitation'},'Clique em uma área para ver como a computação dialoga com ela.'));
  const root=el('div',{class:'m3b',role:'group','aria-label':'As quatro áreas do conhecimento'},el('div',{class:'m3b-line','aria-hidden':'true'}),track,panel);
  const buttons=items.map((item,index)=>{
    const button=el('button',{type:'button',class:'plain m3b-mark','aria-controls':'m3b-panel','aria-pressed':'false'},
      el('span',{class:'m3b-name'},item.title),
      el('img',{class:'m3b-dot',src:ASSETS+MARKERS[index],alt:'',width:56,height:48}));
    button.addEventListener('click',()=>open(index));
    button.addEventListener('keydown',event=>{
      const next=event.key==='ArrowRight'?index+1:event.key==='ArrowLeft'?index-1:-1;
      if(next<0||next>=items.length)return;
      event.preventDefault();open(next);buttons[next].focus({preventScroll:true});
    });
    track.append(el('li',{},button));
    return button;
  });
  function open(index){
    root.classList.add('open');root.dataset.sel=String(index);
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    const content=el('div',{class:'m3b-copy'},el('h2',{},items[index].title),el('p',{},items[index].text));
    panel.replaceChildren(content);
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      content.animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'});
    }
  }
  body.classList.add('m3-bridges-screen');
  body.replaceChildren(heading,intro,box,lead,root);
  return true;
}
