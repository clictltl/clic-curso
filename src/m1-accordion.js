// M1-03 no celular: o carrossel de aparelhos vira um acordeão (um exemplo aberto por vez).
// Os textos e as fotos são os mesmos dos slides; só muda a forma de navegar.
const ICONS={
  smartphone:'<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  calculator:'<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  metronome:'<path d="M8 22 10 3h4l2 19z"/><path d="M6 22h12"/><path d="m12 17 4-10"/>'
};
const iconFor=title=>{const t=title.toLowerCase();return t.includes('smartphone')?'smartphone':t.includes('ábaco')||t.includes('abaco')?'calculator':t.includes('relógio')?'sun':'metronome';};
const svg=name=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('width','24');s.setAttribute('height','24');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','2');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');s.setAttribute('aria-hidden','true');s.innerHTML=ICONS[name];return s;};
const el=(tag,attrs={},...kids)=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));n.append(...kids.filter(k=>k!=null));return n;};

export function photoAccordion(slides,renderNode,label){
  const root=el('section',{class:'photo-accordion','aria-label':label});
  const items=slides.map((slide,index)=>{
    const content=renderNode(slide);
    const photo=content.querySelector(':scope>figure');photo?.remove();
    const title=(content.querySelector('[data-name="topo"]')?.textContent||'').trim()||`Exemplo ${index+1}`;
    content.querySelector('[data-name="topo"]')?.remove();
    const id=`pa-${index}`;
    const button=el('button',{type:'button',class:'plain pa-toggle','aria-expanded':'false','aria-controls':id},
      el('span',{class:'pa-icon'},svg(iconFor(title))),el('span',{class:'pa-title'},title),el('span',{class:'pa-sign','aria-hidden':'true'}));
    const panel=el('div',{class:'pa-panel',id,hidden:''},...(photo?[photo]:[]),content);
    const item=el('div',{class:'pa-item'},button,panel);
    return {item,button,panel};
  });
  function open(index){
    items.forEach((it,i)=>{const on=i===index;it.button.setAttribute('aria-expanded',String(on));it.panel.hidden=!on;it.item.classList.toggle('open',on);});
  }
  items.forEach((it,i)=>{
    it.button.addEventListener('click',()=>{const wasOpen=it.button.getAttribute('aria-expanded')==='true';open(wasOpen?-1:i);if(!wasOpen)it.item.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});
    root.append(it.item);
  });
  open(0);
  return root;
}
