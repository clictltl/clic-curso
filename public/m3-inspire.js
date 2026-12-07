// M3-17: os exemplos de sequências viram dois cartões horizontais, com duas abas no alto para alternar entre eles.
// Títulos, textos e imagens são os do curso.json; só a forma muda.
const el=(tag,attrs={},...kids)=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));n.append(...kids.flat().filter(k=>k!=null));return n;};

export function composeM3Inspire(body,screen){
  if(screen.code!=='M3-17'||body.classList.contains('m3-inspire-screen'))return false;
  const [heading,intro,group]=[...body.children];
  if(!heading||!intro||!group)return false;
  const items=[...group.children].map(seq=>{
    const card=seq.querySelector('[data-name="Cartão fixo"]');if(!card)return null;
    return {
      img:card.querySelector('img'),
      title:card.querySelector('[data-name="topo"] p')?.textContent.trim(),
      text:[...card.children].find(c=>c.tagName==='P')?.textContent.trim(),
      note:seq.querySelector('.note-info')?.textContent.trim()
    };
  });
  if(items.length!==2||items.some(i=>!i||!i.img||!i.title||!i.text))return false;
  const short=['Linha do tempo na Idade Média','Criando desenhos com o Caramelo'];
  const list=el('div',{class:'m3i-tabs',role:'tablist','aria-label':'Sequências de exemplo'});
  const panel=el('div',{class:'m3i-panel',role:'tabpanel',id:'m3i-panel','aria-live':'polite'});
  const tabs=items.map((item,i)=>{
    const tab=el('button',{type:'button',class:'plain m3i-tab',role:'tab','aria-selected':'false','aria-controls':'m3i-panel',id:'m3i-tab-'+i},short[i]);
    tab.addEventListener('click',()=>select(i));
    tab.addEventListener('keydown',e=>{const n=e.key==='ArrowRight'?(i+1)%2:e.key==='ArrowLeft'?(i+1)%2:-1;if(n<0)return;e.preventDefault();select(n);tabs[n].focus({preventScroll:true});});
    list.append(tab);return tab;
  });
  function select(i,animate=true){
    tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(j===i));t.tabIndex=j===i?0:-1;});
    const it=items[i];
    const image=el('div',{class:'m3i-art'});const img=it.img.cloneNode(true);image.append(img);
    const copy=el('div',{class:'m3i-copy'},el('h2',{},it.title),el('p',{},it.text),it.note?el('p',{class:'note-info'},it.note):null);
    const card=el('div',{class:'m3i-card'},image,copy);
    panel.setAttribute('aria-labelledby','m3i-tab-'+i);
    panel.replaceChildren(card);
    if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)card.animate([{opacity:0,translate:(i?'28px':'-28px')+' 0'},{opacity:1,translate:'0 0'}],{duration:360,easing:'cubic-bezier(.22,1,.36,1)'});
  }
  body.classList.add('m3-inspire-screen');
  body.replaceChildren(heading,intro,list,panel);
  select(0,false);
  return true;
}
