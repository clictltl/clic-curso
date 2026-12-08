const element=(tag,className,text)=>{const node=document.createElement(tag);if(className)node.className=className;if(text)node.textContent=text;return node;};
export function reactionsTimeline(){
  const timeline=element('figure','reactions-timeline');
  const image=element('img','timeline-trace');image.src='/assets/reacoes-percurso.svg';image.alt='';image.setAttribute('aria-hidden','true');timeline.append(image);
  for(const x of [124,292,460,628,796]){const dot=element('span','timeline-dot');dot.style.left=`${x/928*100}%`;dot.setAttribute('aria-hidden','true');timeline.append(dot);}
  const quotes=['“Por que você tirou o dia em que ganhei meu cachorro?”','“Você colocou a viagem para a praia, mas o nascimento da minha irmã era muito mais importante!”'];
  quotes.forEach((text,i)=>{const quote=element('blockquote',`timeline-quote quote-${i+1}`);quote.append(element('p','',text));const face=element('span','reaction-face','🤨');face.setAttribute('aria-hidden','true');quote.append(face);timeline.append(quote);});
  const caption=element('figcaption','sr-only','Duas reações à seleção de cinco momentos para uma linha do tempo.');timeline.append(caption);return timeline;
}
