// M3-07: as quatro camadas soltas, em alturas diferentes, com setas de avanço e de volta.
// O texto do ponto escolhido aparece em uma faixa abaixo do diagrama. Títulos e textos vêm do curso.json.
const CORES=[['#d9d3ee','#b3a6dd'],['#c5e3ee','#7fbfd6'],['#fbe9a6','#e0bd45'],['#f9cbb7','#e8967a']];
const NS='http://www.w3.org/2000/svg';
const VW=1000,VH=285,W=200,H=Math.round(W*.45),T=Math.round(W*.035);
const POS=[[10,130],[265,40],[520,130],[775,35]];
const el=(tag,attrs={},...kids)=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));n.append(...kids.flat().filter(k=>k!=null));return n;};
const poly=(pts,attrs)=>{const p=document.createElementNS(NS,'polygon');p.setAttribute('points',pts.map(q=>q.join(',')).join(' '));for(const [k,v] of Object.entries(attrs))p.setAttribute(k,v);return p;};

function layerSvg(i){
  const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox',`0 0 ${W} ${H+T}`);svg.setAttribute('aria-hidden','true');
  const [top,edge]=CORES[i];const s={stroke:'#2b2b2b','stroke-width':1.5,'stroke-linejoin':'round'};
  svg.append(poly([[1,H/2],[W/2,H-1],[W-1,H/2],[W-1,H/2+T],[W/2,H-1+T],[1,H/2+T]],{fill:edge,...s}));
  svg.append(poly([[W/2,1],[W-1,H/2],[W/2,H-1],[1,H/2]],{fill:top,...s}));
  svg.append(poly([[W/2,H*.2],[W*.82,H/2],[W/2,H*.8],[W*.18,H/2]],{fill:'none',stroke:'#2b2b2b','stroke-opacity':.35,'stroke-width':1,'stroke-dasharray':'4 4'}));
  return svg;
}
function arrows(){
  const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox',`0 0 ${VW} ${VH}`);svg.setAttribute('class','m3f-arrows');svg.setAttribute('aria-hidden','true');
  svg.innerHTML=`<defs>
<marker id="m3f-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 L9 5 L1 9 Z" fill="#d75930"/></marker></defs>
<g stroke="#d75930" stroke-width="3" stroke-linecap="round" fill="none">
<path d="M218 176 C246 170 236 104 258 94" marker-end="url(#m3f-head)"/>
<path d="M474 90 C500 98 492 164 512 172" marker-end="url(#m3f-head)"/>
<path d="M728 176 C756 170 746 108 768 98" marker-end="url(#m3f-head)"/></g>`;
  return svg;
}

export function layersFlow(points){
  const root=el('section',{class:'m3f','aria-label':'Etapas do co-desenho'});
  const stage=el('div',{class:'m3f-stage'});
  const band=el('div',{class:'m3f-band','aria-live':'polite','aria-atomic':'true'});
  const layers=points.slice(0,4).map((point,i)=>{
    const b=el('button',{type:'button',class:'plain m3f-layer','aria-pressed':'false','aria-controls':'m3f-band'},
      el('span',{class:'m3f-shape'}),el('span',{class:'m3f-name'},`${i+1}  ${point.title}`));
    b.firstChild.append(layerSvg(i));
    b.style.setProperty('--n',String(i));b.style.setProperty('--x',`${POS[i][0]/VW*100}%`);b.style.setProperty('--y',`${POS[i][1]/VH*100}%`);b.style.setProperty('--w',`${W/VW*100}%`);
    b.addEventListener('click',()=>select(i));
    b.addEventListener('keydown',e=>{const n=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:-1;if(n<0||n>=layers.length)return;e.preventDefault();select(n);layers[n].focus({preventScroll:true});});
    stage.append(b);return b;
  });
  band.id='m3f-band';
  function select(i){
    layers.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    layers[i].dataset.seen='';
    const content=el('div',{class:'m3f-copy'},el('h2',{},points[i].title),el('p',{},points[i].description));
    band.replaceChildren(content);
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)content.animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:320,easing:'cubic-bezier(.22,1,.36,1)'});
  }
  root.append(stage,band);select(0);return root;
}
