import {asset} from './base.js';
// Composição aprovada no Figma, quadro 509:408. Os textos mantêm os nós originais.
export function composeM2Debugging(body){
  const heading=body.querySelector('h1');
  const lead=body.querySelector(':scope > p');
  const quote=body.querySelector('[data-name="Citação em destaque"] p');
  if(!heading||!lead||!quote)return false;
  const copy=document.createElement('div');
  copy.className='m2-debugging-copy';
  copy.append(lead,quote);
  const figure=document.createElement('figure');
  figure.className='m2-debugging-figure';
  const map=document.createElement('div');
  map.className='m2-debugging-map';
  const image=document.createElement('img');
  image.src=asset('/assets/composicao/labirinto-depuracao.svg');
  image.width=442;image.height=442;
  image.alt='Labirinto com duas hipóteses partindo da mesma entrada. O caminho pontilhado termina em uma passagem sem saída; o caminho contínuo percorre os corredores até a saída.';
  const entry=document.createElement('span');entry.className='m2-debugging-entry';entry.textContent='Entrada';
  const exit=document.createElement('span');exit.className='m2-debugging-exit';exit.textContent='Saída';
  map.append(exit,image,entry);
  const caption=document.createElement('figcaption');
  caption.className='m2-debugging-legend';
  for(const [className,label]of [['m2-debugging-trial','primeira hipótese'],['m2-debugging-revised','hipótese revisada']]){
    const item=document.createElement('span');item.className=className;item.textContent=label;caption.append(item);
  }
  figure.append(map,caption);
  const layout=document.createElement('div');layout.className='m2-debugging-layout';layout.append(copy,figure);
  body.classList.add('m2-debugging');body.replaceChildren(heading,layout);
  return true;
}
