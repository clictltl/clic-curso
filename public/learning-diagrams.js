// As duas reações da turma de M4-06. O desenho da linha do tempo saiu; o bloco só guarda o texto das falas,
// que m4-passo1.js lê (`.reactions-timeline .timeline-quote > p`) para montar a parte "reações".
const element=(tag,className,text)=>{const node=document.createElement(tag);if(className)node.className=className;if(text)node.textContent=text;return node;};
export function reactionsTimeline(){
  const timeline=element('figure','reactions-timeline');
  const quotes=['“Por que você tirou o dia em que ganhei meu cachorro?”','“Você colocou a viagem para a praia, mas o nascimento da minha irmã era muito mais importante!”'];
  for(const text of quotes){const quote=element('blockquote','timeline-quote');quote.append(element('p','',text));timeline.append(quote);}
  return timeline;
}
