// M3-19: fechamento do Módulo 3. As três ideias viram uma lista com bolotas pequenas como marcadores,
// e o desenho que abriu o módulo (lápis, linha e bolotas) volta ao lado. Textos do curso preservados.
import {m3OpeningArt} from './m3-opening.js';
const el=(tag,attrs={},...kids)=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));n.append(...kids.flat().filter(k=>k!=null));return n;};

export function composeM3Closing(body,screen){
  if(screen.code!=='M3-19'||body.classList.contains('m3-closing-screen'))return false;
  const [heading,group,next]=[...body.children];
  if(!heading||!group||!next)return false;
  const rows=[...group.children].map(row=>{
    const img=row.querySelector('img');const ps=row.querySelectorAll('[data-name="texto"] p');
    return img&&ps.length>=2?{src:img.getAttribute('src'),title:ps[0].textContent.trim(),text:ps[1].textContent.trim()}:null;
  });
  if(rows.length!==3||rows.some(r=>!r))return false;
  const list=el('ul',{class:'m3c-list'},...rows.map(r=>el('li',{},
    el('img',{src:r.src,alt:'',width:26,height:22,class:'m3c-dot'}),
    el('div',{},el('h2',{},r.title),el('p',{},r.text)))));
  const left=el('div',{class:'m3c-left'},list,el('p',{class:'m3c-next'},next.textContent.trim()));
  const art=m3OpeningArt();art.classList.add('m3c-art');art.querySelector('svg').setAttribute('viewBox','560 0 790 720');
  body.classList.add('m3-closing-screen');
  body.replaceChildren(heading,el('div',{class:'m3c-layout'},left,art));
  return true;
}
