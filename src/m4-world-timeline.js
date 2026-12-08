// M4-03: linhas do tempo paralelas da Idade Média acima do eixo de M4-02.
// Faixas clicáveis com traços verticais descendo até os marcos da Europa ocidental (476 a 1453).
// Os quatro textos vêm integralmente de data.variants.SlidesM403Desktop em curso.json.
const plain=node=>typeof node==='string'?node:node?.children?.map(plain).join('')||'';

function el(tag,attrs={},...kids){
  const node=document.createElement(tag);
  for(const [key,value]of Object.entries(attrs))node.setAttribute(key,String(value));
  node.append(...kids.flat().filter(kid=>kid!=null));
  return node;
}

const SVG_NS='http://www.w3.org/2000/svg';
function arrowRight(){
  const svg=document.createElementNS(SVG_NS,'svg');
  for(const [k,v]of Object.entries({class:'m4w-eu-arrow',viewBox:'0 0 14 20',width:14,height:20,'aria-hidden':'true',focusable:'false'}))svg.setAttribute(k,String(v));
  const path=document.createElementNS(SVG_NS,'path');
  for(const [k,v]of Object.entries({d:'M3 3 L11 10 L3 17',fill:'none',stroke:'currentColor','stroke-width':'2.8','stroke-linecap':'round','stroke-linejoin':'round'}))path.setAttribute(k,String(v));
  svg.append(path);
  return svg;
}

function slideItems(data){
  return (data.variants.SlidesM403Desktop||[]).filter(Boolean).map(slide=>{
    let title='';
    const paragraphs=[];
    (function walk(node){
      if(!node||typeof node!=='object')return;
      if(node.tag==='h2'&&!title)title=plain(node).trim();
      else if(node.tag==='p')paragraphs.push(plain(node).trim());
      for(const child of node.children||[])walk(child);
    })(slide);
    const body=paragraphs.filter(p=>p&&p!=='Anterior'&&p!=='Próximo'&&!/^\d+ de \d+$/.test(p)).join(' ');
    return {title,body};
  });
}

// Mesmos cinco marcos da linha do tempo de M4-02 (centros em 10%, 30%, 50%, 70% e 90%).
const EUROPE_MARKS=[
  {date:'476',label:'Queda do Império Romano do Ocidente'},
  {date:'Séc. VIII a IX',label:'Consolidação do feudalismo (feudos e castelos)'},
  {date:'1095',label:'Início das Cruzadas'},
  {date:'1347',label:'Peste bubônica'},
  {date:'1453',label:'Queda de Constantinopla'}
];

// Posições alinhadas aos cinco marcos da base (10% = 476, 30% = Séc. VIII a IX, 50% = 1095, 70% = 1347, 90% = 1453).
const REGIONS=[
  {period:'Séc. VIII a XIII',start:26,width:38,fill:'#e3e0f6',accent:'#8c8ec2',drop:233},
  {period:'Séc. V a XIII',start:12,width:54,fill:'#fbd9ca',accent:'#d75930',drop:169},
  {period:'Séc. VII a XIII',start:20,width:48,fill:'#cfe8f2',accent:'#5c9bb0',drop:105},
  {period:'Séc. V a XII',start:10,width:48,fill:'#d2ebd3',accent:'#4e9c52',drop:41}
];

function buildEuropeAxis(){
  const items=EUROPE_MARKS.map((mark,index)=>el('li',{class:'m4w-eu-mark'},
    el('div',{class:'m4w-eu-axis','aria-hidden':'true'},
      el('span',{class:'m4w-eu-dot'}),
      index===EUROPE_MARKS.length-1?arrowRight():null
    ),
    el('span',{class:'m4w-eu-date'},mark.date),
    el('span',{class:'m4w-eu-label'},mark.label)
  ));
  return el('div',{class:'m4w-europe',role:'group','aria-label':'Europa ocidental, de 476 a 1453'},
    el('ol',{class:'m4w-eu-track'},...items),
    el('p',{class:'m4w-eu-caption'},'Europa ocidental · 476 a 1453')
  );
}

export function composeM4WorldTimeline(body,screen,data){
  if(screen.code!=='M4-03'||body.classList.contains('m4-world-screen'))return false;
  const heading=body.querySelector('h1');
  const slides=slideItems(data);
  if(!heading||slides.length!==4||slides.some(s=>!s.title||!s.body))return false;

  heading.classList.add('m4w-heading');

  const panel=el('div',{class:'m4w-panel',id:'m4w-panel','aria-live':'polite'},
    el('p',{class:'m4w-invitation'},'Clique em uma faixa para descobrir o que acontecia nessa região.')
  );

  const lanes=el('ol',{class:'m4w-lanes'});
  const buttons=slides.map((slide,index)=>{
    const cfg=REGIONS[index];
    const pill=el('button',{
      type:'button',
      class:'plain m4w-pill',
      'aria-controls':'m4w-panel',
      'aria-pressed':'false'
    },
      el('span',{class:'m4w-pill-title'},slide.title),
      el('span',{class:'m4w-pill-period'},cfg.period),
      el('span',{class:'m4w-stem m4w-stem-start','aria-hidden':'true'}),
      el('span',{class:'m4w-stem m4w-stem-end','aria-hidden':'true'})
    );
    pill.style.setProperty('--start',`${cfg.start}%`);
    pill.style.setProperty('--width',`${cfg.width}%`);
    pill.style.setProperty('--fill',cfg.fill);
    pill.style.setProperty('--accent',cfg.accent);
    pill.style.setProperty('--drop',`${cfg.drop}px`);

    pill.addEventListener('click',()=>select(index));
    pill.addEventListener('keydown',event=>{
      const delta=event.key==='ArrowDown'||event.key==='ArrowRight'?1:event.key==='ArrowUp'||event.key==='ArrowLeft'?-1:0;
      if(!delta)return;
      const next=index+delta;
      if(next<0||next>=slides.length)return;
      event.preventDefault();
      select(next);
      buttons[next].focus({preventScroll:true});
    });

    lanes.append(el('li',{class:'m4w-lane-row'},pill));
    return pill;
  });

  const chart=el('div',{class:'m4w-chart'},lanes,buildEuropeAxis());
  const timeline=el('section',{
    class:'m4w',
    'aria-label':'Linhas do tempo paralelas entre os séculos V e XV'
  },chart,panel);

  function select(index){
    const slide=slides[index];
    const cfg=REGIONS[index];
    timeline.classList.add('open');
    buttons.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===index)));

    const badge=el('span',{class:'m4w-copy-dot','aria-hidden':'true'});
    badge.style.background=cfg.fill;
    badge.style.borderColor=cfg.accent;
    const copy=el('div',{class:'m4w-copy'},
      el('div',{class:'m4w-copy-head'},
        badge,
        el('h2',{},slide.title),
        el('span',{class:'m4w-copy-period'},cfg.period)
      ),
      el('p',{},slide.body)
    );
    panel.replaceChildren(copy);

    if(matchMedia('(max-width:700px)').matches){
      panel.scrollIntoView({
        block:'nearest',
        behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'
      });
    }
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      copy.animate(
        [{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],
        {duration:340,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}
      );
    }
  }

  body.classList.add('m4-world-screen');
  body.replaceChildren(heading,timeline);
  return true;
}
