function emphasize(paragraph, phrases){
  for(const phrase of phrases){
    const walker=document.createTreeWalker(paragraph,NodeFilter.SHOW_TEXT);
    let node;
    while((node=walker.nextNode())){
      const start=node.textContent.indexOf(phrase);
      if(start<0)continue;
      const range=document.createRange();
      range.setStart(node,start);range.setEnd(node,start+phrase.length);
      const strong=document.createElement('strong');
      range.surroundContents(strong);
      break;
    }
  }
}

export function composeM2Agency(body,screen){
  if(screen.code!=='M2-13'||body.classList.contains('m2-agency-screen'))return false;
  const opening=body.querySelector('[data-name="Frase central (desktop)"] p');
  const ending=body.lastElementChild;
  if(!opening||!ending||ending===opening||ending.tagName!=='P')return false;
  const heading=document.createElement('h1');
  heading.textContent=screen.title;
  opening.classList.add('m2-agency-opening');
  ending.classList.add('m2-agency-ending');
  emphasize(opening,['devolve a agência aos professores e estudantes']);
  emphasize(ending,['criar soluções para problemas locais','expressar a própria identidade cultural']);
  body.classList.add('m2-agency-screen');
  body.replaceChildren(heading,opening,ending);
  return true;
}
