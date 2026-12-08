// Linha do tempo de M1-15-A: a linha desliza até o ano escolhido ficar no centro.
// Os textos são os dos slides do curso; aqui eles são apenas divididos por marco.
const plain=node=>typeof node==='string'?node:node?.children?.map(plain).join('')||'';
function element(tag,attributes={},...children){
  const node=document.createElement(tag);
  for(const [key,value]of Object.entries(attributes))node.setAttribute(key,String(value));
  node.append(...children.flat().filter(child=>child!=null));
  return node;
}

// Parágrafo de cada slide: o texto longo, sem o título.
function slideTexts(data){
  return data.variants.SlidesM115ADesktop.filter(Boolean).map(slide=>{
    const found=[];
    (function walk(node){if(node?.tag==='p')found.push(plain(node).trim());else node?.children?.forEach?.(walk);})(slide);
    return found.sort((a,b)=>b.length-a.length)[0]||'';
  });
}

function split(text,mark){
  const at=text.indexOf(mark);
  return at<0?[text,text]:[text.slice(0,at).trim(),text.slice(at).trim()];
}

export function historyTimeline(body,data){
  const [heading,intro,carousel,closing]=[...body.children];
  const [pre,middle,mechanical,electronic]=slideTexts(data);
  const [zero,algorithm]=split(middle,'O termo');
  const [gears,babbage]=split(mechanical,'No século XIX');
  // [ano, título, texto, há um grande salto depois deste marco]
  const marks=[
    ['Pré-História','Pedra, madeira e ideias',pre,true],
    ['628','O zero',zero,false],
    ['825','A palavra "algoritmo"',algorithm,true],
    ['Séc. XVII','A era mecânica',gears,false],
    ['Séc. XIX','A Máquina Analítica',babbage,false],
    ['Hoje','Da eletrônica ao bolso',electronic,false]
  ];
  body.classList.add('history-screen');
  heading.replaceChildren('Uma breve história da Computação');

  const track=element('ol',{class:'hist-track'});
  const panel=element('div',{class:'hist-panel',id:'hist-panel','aria-live':'polite'});
  const timeline=element('div',{class:'hist',role:'group','aria-label':'Linha do tempo da computação'},
    element('div',{class:'hist-window'},track),element('div',{class:'hist-stem','aria-hidden':'true'}),panel);
  const buttons=marks.map(([year,,,gap],index)=>{
    const button=element('button',{type:'button',class:'plain hist-mark','aria-controls':'hist-panel','aria-pressed':'false'},
      element('span',{class:'hist-year'},year),element('span',{class:'hist-dot','aria-hidden':'true'}));
    const item=element('li',{class:gap?'gap-after':''},button);
    item.style.setProperty('--i',index);track.append(item);
    button.addEventListener('click',()=>open(index));
    button.addEventListener('keydown',event=>{
      const next=event.key==='ArrowRight'?index+1:event.key==='ArrowLeft'?index-1:-1;
      if(next<0||next>=marks.length)return;
      event.preventDefault();open(next);buttons[next].focus({preventScroll:true});
    });
    return button;
  });
  const invitation=element('p',{class:'hist-invitation'},'Clique em um ano para saber o que aconteceu.');
  panel.append(invitation);

  function open(index){
    const [,title,text]=marks[index];
    timeline.classList.add('open');
    timeline.style.setProperty('--sel',index);
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    const copy=element('div',{class:'hist-copy'},element('h2',{},title),element('p',{},text));
    const content=element('div',{class:'hist-content'},copy);
    panel.replaceChildren(content);
    if(matchMedia('(max-width:650px)').matches)panel.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      // O texto chega depois que a linha já está quase no lugar.
      content.animate([{opacity:0,translate:'0 14px'},{opacity:1,translate:'0 0'}],{duration:450,delay:380,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
    }
  }

  const eyebrow=element('p',{class:'hist-eyebrow'},'Saiba mais');
  closing.classList.add('hist-closing');
  carousel.remove();
  body.replaceChildren(eyebrow,heading,intro,timeline,closing);
}
