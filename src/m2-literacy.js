import {asset} from './base.js';
const element=(tag,className,text)=>{
  const node=document.createElement(tag);
  if(className)node.className=className;
  if(text)node.textContent=text;
  return node;
};

export function composeM2Literacy(body,screen){
  if(screen.code!=='M2-09'||body.classList.contains('m2-literacy-screen'))return false;
  const [heading,introduction,explanation]=body.children;
  if(!heading||!introduction||!explanation)return false;
  const text=explanation.textContent;
  const computingStart=text.indexOf('a computação pode mudar');
  const endingStart=text.indexOf('Para o letramento computacional');
  if(computingStart<0||endingStart<=computingStart)return false;

  const comparison=element('div','m2-literacy-comparison');
  const excerpts=[text.slice(0,computingStart).trim(),text.slice(computingStart,endingStart).trim()];
  for(const [index,excerpt] of excerpts.entries()){
    const part=element('div','m2-literacy-part');
    const marker=element('img','m2-literacy-marker');
    marker.src=asset(`/assets/composicao/letramento-${index===0?'escrita':'computacao'}.svg`);
    marker.alt='';marker.setAttribute('aria-hidden','true');marker.width=44;marker.height=40;
    part.append(marker,element('p','m2-literacy-analogy',excerpt));
    comparison.append(part);
  }
  const ending=element('div','m2-literacy-ending');
  ending.append(element('p','',text.slice(endingStart).trim()));
  introduction.classList.add('m2-literacy-introduction');
  body.classList.add('m2-literacy-screen');
  body.replaceChildren(heading,introduction,comparison,ending);
  return true;
}
