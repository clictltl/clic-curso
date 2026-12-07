// F-01 e F-02: as duas telas de encerramento do curso, sem o menu lateral (as telas ficam no módulo 0 para o site tratá-las
// como telas soltas, com o cabeçalho do CLIC). Não usam a estrutura de passos. F-01 marca a conclusão (confetes, selo,
// fio com as quatro bolotas e três colunas: o que vimos, o que fica, uma sequência viva); F-02 apresenta o CLIC.
// Textos: módulos e compreensões vêm de `summary` e `understandings` do curso.json; "Uma sequência viva" é o de M4-31.
// Textos novos (propostas, para o AGY revisar): "Módulo 4 concluído", "Você concluiu o curso" e as frases de abertura.
import {el,svg,bolota,BOLOTAS} from './m4-passo1.js';
import {F1_LEAD,F2_LEAD,LIVING,ACTIONS,SEQUENCES,PENDING,TOOLS} from './curso-final.js';

const TINT=['#dfe6f5','#e3f1e4','#fdf3cf','#fbe3d9','#f3dcdd'];
// Confetes em tela cheia, como fogos: algumas explosões espalham peças (bolotas, retângulos, tiras e pontos) que caem
// com gravidade pela página inteira, mais uma chuva leve vinda do topo. Dura poucos segundos e some; não roda com
// movimento reduzido nem depois que a pessoa sai da tela.
function launchConfetti(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const canvas=document.createElement('canvas');canvas.className='cfim-canvas';canvas.setAttribute('aria-hidden','true');
  document.body.append(canvas);
  const ctx=canvas.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2);
  const resize=()=>{canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);};
  resize();addEventListener('resize',resize);
  const imgs=BOLOTAS.map(b=>{const im=new Image();im.src=b.src;return im;});
  const colors=['#a53237','#2a4687','#50a554','#e9bf49','#d75930','#8e86c6'];
  const parts=[];
  const make=(x,y,vx,vy)=>{
    const kind=Math.floor(Math.random()*5);
    parts.push({x,y,vx,vy,kind,color:colors[Math.floor(Math.random()*6)],img:imgs[Math.floor(Math.random()*5)],
      s:kind<=1?20+Math.random()*10:7+Math.random()*8,rot:Math.random()*6.28,vr:(Math.random()-.5)*.3,life:500,age:0});
  };
  const burst=(fx,fy,n)=>{
    const x=fx*innerWidth,y=fy*innerHeight;
    for(let i=0;i<n;i++){const a=Math.random()*6.283,sp=5+Math.random()*13;make(x,y,Math.cos(a)*sp,Math.sin(a)*sp-3);}
  };
  const plan=[];
  const t0=performance.now();let fired=0,last=t0,spawn=0;
  const frame=now=>{
    if(!document.querySelector('.cfim-screen')){removeEventListener('resize',resize);canvas.remove();return;}
    const t=(now-t0)/1000;
    while(fired<plan.length&&t>=plan[fired][0]){burst(plan[fired][1],plan[fired][2],70);fired++;}
    if(t<3.5){spawn+=(now-last)/1000*40;while(spawn>=1){spawn--;make(Math.random()*innerWidth,-20,(Math.random()-.5)*1.2,.8+Math.random()*1.6);}}
    ctx.clearRect(0,0,innerWidth,innerHeight);
    const step=Math.min((now-last)/16.7,3);last=now;
    for(let i=parts.length-1;i>=0;i--){
      const q=parts[i];q.age+=step;q.vy+=.12*step;q.vx*=Math.pow(.985,step);q.vy*=Math.pow(.97,step);
      q.x+=q.vx*step;q.y+=q.vy*step;q.rot+=q.vr*step;
      if(q.age>q.life||q.y>innerHeight+40){parts.splice(i,1);continue;}
      ctx.save();ctx.globalAlpha=Math.min(1,(q.life-q.age)/50);ctx.translate(q.x,q.y);ctx.rotate(q.rot);
      if(q.kind<=1&&q.img.complete)ctx.drawImage(q.img,-q.s/2,-q.s*.43,q.s,q.s*.86);
      else{
        ctx.fillStyle=q.color;
        if(q.kind===2){ctx.beginPath();ctx.arc(0,0,q.s/2,0,6.283);ctx.fill();}
        else if(q.kind===3)ctx.fillRect(-q.s/4,-q.s*1.4,q.s/2,q.s*2.8);
        else ctx.fillRect(-q.s/2,-q.s*.8,q.s,q.s*1.6);
      }
      ctx.restore();
    }
    if(parts.length||t<4.5)requestAnimationFrame(frame);
    else{removeEventListener('resize',resize);canvas.remove();}
  };
  requestAnimationFrame(frame);
}
const route=(a,label)=>el('a',{class:'cfim-pill',href:a.href,'data-route':''},label);
const column=(title,dot,tint,...kids)=>el('section',{class:'cfim-card',style:`--bg:${tint}`},
  el('h2',{class:'cfim-card-head'},bolota(dot,'m4p1-bolota cfim-card-dot'),title),...kids);

function composeFim(body,data){
  const heading=body.querySelector('h1');
  if(!heading||!data.summary?.length||data.understandings?.length!==5)return false;
  heading.classList.add('cfim-title');heading.textContent='Você concluiu o curso';
  const badge=el('p',{class:'cfim-badge'},bolota(3,'m4p1-bolota cfim-badge-dot'),'Módulo 4 concluído');
  const lead=el('p',{class:'cfim-lead'},F1_LEAD);
  const thread=el('div',{class:'cfim-fio','aria-hidden':'true'},el('span',{class:'cfim-thread'}),...[0,1,2,3].map(i=>bolota(i,'m4p1-bolota cfim-fio-dot')));
  const seen=data.summary.map(g=>`Módulo ${g.module}: ${g.title}`);
  const stays=data.understandings.map(u=>u.title.replace(/^\d+\.\s*/,''));
  const living=ACTIONS.slice(0,2);
  const cards=el('div',{class:'cfim-cards'},
    column('O que vimos',1,TINT[0],el('ul',{class:'cfim-list'},...seen.map(s=>el('li',{},s)))),
    column('O que fica',2,TINT[1],el('ul',{class:'cfim-list'},...stays.map(s=>el('li',{},s)))),
    column(LIVING[0],4,TINT[2],el('p',{},LIVING[1]),el('div',{class:'cfim-actions'},route(living[0],'Ir ao fórum do Módulo 4'),route(living[1],'Ver os materiais'))));
  body.classList.add('cfim-screen');
  body.replaceChildren(el('div',{class:'cfim-top'},badge,heading,lead),thread,cards);
  requestAnimationFrame(launchConfetti);
  return true;
}

// ---------- F-02 ----------
const botImg=(x,y,i,w)=>svg('image',{href:BOLOTAS[i].src,x:x-w/2,y:y-w*BOLOTAS[i].h/BOLOTAS[i].w/2,width:w,height:w*BOLOTAS[i].h/BOLOTAS[i].w});
function seqArt(kind){
  if(kind==='timeline')return el('div',{class:'cfim-art cfim-art-line','aria-hidden':'true'},el('span',{class:'cfim-art-thread'}),...BOLOTAS.map((_,i)=>bolota(i,'m4p1-bolota cfim-art-dot')));
  const cells=[];for(let r=0;r<3;r++)for(let c=0;c<9;c++)cells.push(svg('rect',{x:c*18+1,y:r*18+1,width:16,height:16,rx:2,fill:'#fff',stroke:'#d9d3c2','stroke-width':'1'}));
  return el('div',{class:'cfim-art cfim-art-grid','aria-hidden':'true'},svg('svg',{viewBox:'0 0 162 54',focusable:'false'},...cells,
    svg('path',{d:'M10,10 H46 V28 H82 V46 H118',fill:'none',stroke:'#d75930','stroke-width':'3','stroke-linecap':'round','stroke-linejoin':'round'}),botImg(118,46,3,18)));
}
function toolArt(kind){
  if(kind==='caramelo'){
    const cells=[];for(let r=0;r<3;r++)for(let c=0;c<6;c++)cells.push(svg('rect',{x:c*18+1,y:r*18+1,width:16,height:16,rx:2,fill:'#fff',stroke:'#e7b9a6','stroke-width':'1'}));
    return svg('svg',{viewBox:'0 0 108 54',focusable:'false'},...cells,svg('path',{d:'M10,10 H28 V28 H64 V46',fill:'none',stroke:'#d75930','stroke-width':'3','stroke-linecap':'round','stroke-linejoin':'round'}),botImg(64,46,4,18));
  }
  if(kind==='novelo'){
    const box=(x,y,color)=>svg('rect',{x,y,width:34,height:22,rx:5,fill:'#fff',stroke:color,'stroke-width':'2.5'});
    return svg('svg',{viewBox:'0 0 134 66',focusable:'false'},svg('path',{d:'M36,21 H50 M84,21 H98 M67,32 V41',fill:'none',stroke:'#8a8a8a','stroke-width':'2'}),box(2,10,'#50a554'),box(50,10,'#2a4687'),box(98,10,'#d75930'),box(50,40,'#2a4687'));
  }
  const nodes=[[14,30,3],[48,10,1],[48,50,2],[86,30,4],[116,12,0]];
  return svg('svg',{viewBox:'0 0 130 60',focusable:'false'},svg('path',{d:'M14,30 L48,10 M14,30 L48,50 M48,10 L86,30 M48,50 L86,30 M86,30 L116,12',fill:'none',stroke:'#8a8a8a','stroke-width':'2'}),...nodes.map(([x,y,i])=>botImg(x,y,i,22)));
}
const cardArrow=()=>svg('svg',{class:'cfim-go',viewBox:'0 0 24 12','aria-hidden':'true',focusable:'false'},svg('path',{d:'M1,6 H21 M16,1.5 L21.5,6 L16,10.5',fill:'none',stroke:'currentColor','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round'}));
function composeClic(body){
  const heading=body.querySelector('h1');if(!heading)return false;
  heading.classList.add('cfim-title');
  const seqs=SEQUENCES.map((s,i)=>el('li',{class:'cfim-seq',style:`--bg:${TINT[i?3:2]}`},el('h3',{},s.title),el('p',{},s.text),el('p',{class:'cfim-note'},'Link disponível em breve.')));
  const tools=TOOLS.map(t=>{
    const kids=[el('div',{class:'cfim-tool-art','aria-hidden':'true'},toolArt(t.kind)),el('h3',{},t.name),el('p',{},t.text)];
    if(t.href)kids.push(el('span',{class:'cfim-cta'},t.label,cardArrow()));
    const node=t.href?el('a',{class:'cfim-tool',href:t.href,target:'_blank',rel:'noopener noreferrer'},...kids):el('div',{class:'cfim-tool cfim-tool-plain'},...kids);
    node.style.setProperty('--bg',TINT[t.tint]);return node;
  });
  const site=el('a',{class:'cfim-site',href:'https://clic.tltlab.org/',target:'_blank',rel:'noopener noreferrer'},'Conhecer o CLIC',cardArrow());
  body.classList.add('cfim-screen','cfim-clic');
  body.replaceChildren(el('div',{class:'cfim-top cfim-top-left'},heading,el('p',{class:'cfim-lead'},F2_LEAD)),
    el('div',{class:'cfim-two'},
      el('section',{},el('h2',{class:'cfim-sub'},'Sequências didáticas'),el('ul',{class:'cfim-seqs'},...seqs)),
      el('section',{},el('h2',{class:'cfim-sub'},'Ferramentas'),el('div',{class:'cfim-tools'},...tools),site)));
  return true;
}

export function composeCursoFim(body,screen,data){
  if(body.classList.contains('cfim-screen'))return false;
  const done=screen.code==='F-01'?composeFim(body,data):composeClic(body);
  if(done&&screen.code==='F-01')requestAnimationFrame(()=>{const next=document.querySelector('.page-nav>a:last-child');if(next)next.textContent='Conhecer o CLIC';});
  return done;
}
