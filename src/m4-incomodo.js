// M4-04: post-it com a pergunta, segundo parágrafo ao lado e faixa com o fecho abaixo.
// Os textos de curso.json são preservados; só o primeiro parágrafo é dividido na fronteira da frase.
const el=(tag,attrs={},...kids)=>{
  const node=document.createElement(tag);
  for(const [key,value]of Object.entries(attrs))node.setAttribute(key,String(value));
  node.append(...kids.flat().filter(kid=>kid!=null));
  return node;
};
const emphasize=(text,phrase)=>{
  const at=text.indexOf(phrase);
  if(at<0)return [text];
  return [text.slice(0,at),el('strong',{class:'m4i-em'},phrase),text.slice(at+phrase.length)].filter(part=>part!=='');
};

export function composeM4Incomodo(body,screen){
  if(screen.code!=='M4-04'||body.classList.contains('m4-incomodo-screen'))return false;
  const heading=body.querySelector('h1');
  const [first,second]=[...body.querySelectorAll(':scope > p')];
  const closing=body.querySelector('[data-name="Frase em destaque (compacta)"] p');
  if(!heading||!first||!second||!closing)return false;
  const firstText=first.textContent.trim();
  const cut=firstText.indexOf('. ');
  if(cut<0)return false;
  const lead=firstText.slice(0,cut+1);
  const question=firstText.slice(cut+2);

  heading.classList.add('m4i-heading');
  const note=el('div',{class:'m4i-note'},
    el('span',{class:'m4i-tape','aria-hidden':'true'}),
    el('p',{class:'m4i-lead'},lead),' ',
    el('p',{class:'m4i-question'},question));
  const aside=el('p',{class:'m4i-aside'},...emphasize(second.textContent.trim(),'lineares por natureza'));
  const band=el('div',{class:'m4i-band'},
    el('span',{class:'m4i-bar','aria-hidden':'true'}),
    el('p',{class:'m4i-band-text'},...emphasize(closing.textContent.trim(),'concreto, manipulável e público')));

  body.classList.add('m4-incomodo-screen');
  body.replaceChildren(heading,el('div',{class:'m4i-row'},note,aside),band);
  return true;
}
