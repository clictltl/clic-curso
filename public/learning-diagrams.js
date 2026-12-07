const element=(tag,className,text)=>{const node=document.createElement(tag);if(className)node.className=className;if(text)node.textContent=text;return node;};
export function sequencePath(points){
  const section=element('section','sequence-explorer');section.setAttribute('aria-label','Etapas do co-desenho');
  const diagram=element('div','sequence-path');
  const image=element('img');image.src='/assets/percurso-sequencia.svg';image.alt='';image.setAttribute('aria-hidden','true');diagram.append(image);
  const panel=element('div','sequence-panel');panel.id='sequence-description';panel.setAttribute('aria-live','polite');panel.setAttribute('aria-atomic','true');
  const title=element('h2'),description=element('p');panel.append(title,description);
  const positions=[[200,228,86],[365,106,121],[530,226,82],[695,108,95]];
  const visited=new Set();
  const buttons=points.map((point,index)=>{
    const button=element('button','plain sequence-point',String(index+1));button.type='button';
    button.setAttribute('aria-label',`${index+1}. ${point.title}`);button.setAttribute('aria-controls',panel.id);
    const [x,y,size]=positions[index];button.style.setProperty('--x',`${x/928*100}%`);button.style.setProperty('--y',`${y/330*100}%`);button.style.setProperty('--diameter',`${size/928*100}%`);
    button.addEventListener('click',()=>select(index));diagram.append(button);return button;
  });
  function select(index){visited.add(index);buttons.forEach((button,i)=>button.classList.toggle('visited',visited.has(i)));buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));title.textContent=points[index].title;description.textContent=points[index].description;}
  section.append(diagram,panel);select(0);return section;
}
export function reactionsTimeline(){
  const timeline=element('figure','reactions-timeline');
  const image=element('img','timeline-trace');image.src='/assets/reacoes-percurso.svg';image.alt='';image.setAttribute('aria-hidden','true');timeline.append(image);
  for(const x of [124,292,460,628,796]){const dot=element('span','timeline-dot');dot.style.left=`${x/928*100}%`;dot.setAttribute('aria-hidden','true');timeline.append(dot);}
  const quotes=['“Por que você tirou o dia em que ganhei meu cachorro?”','“Você colocou a viagem para a praia, mas o nascimento da minha irmã era muito mais importante!”'];
  quotes.forEach((text,i)=>{const quote=element('blockquote',`timeline-quote quote-${i+1}`);quote.append(element('p','',text));const face=element('span','reaction-face','🤨');face.setAttribute('aria-hidden','true');quote.append(face);timeline.append(quote);});
  const caption=element('figcaption','sr-only','Duas reações à seleção de cinco momentos para uma linha do tempo.');timeline.append(caption);return timeline;
}
