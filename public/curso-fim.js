// F-01 e F-02: as duas telas de encerramento do curso, sem o menu lateral (as telas ficam no módulo 0 para o site tratá-las
// como telas soltas, com o cabeçalho do CLIC). Não usam a estrutura de passos. F-01 marca a conclusão (confetes, selo,
// fio com as quatro bolotas e três colunas: o que vimos, o que fica, uma sequência viva); F-02 apresenta o CLIC.
// Textos: módulos e compreensões vêm de `summary` e `understandings` do curso.json; "Uma sequência viva" é o de M4-31.
// Textos novos (propostas, para o AGY revisar): "Módulo 4 concluído", "Você concluiu o curso" e as frases de abertura.
import {el,svg,bolota,BOLOTAS} from './m4-passo1.js';
import {F1_LEAD,F2_LEAD,LIVING,ACTIONS,SEQUENCES,TOOLS} from './curso-final.js';

const TINT=['#dfe6f5','#e3f1e4','#fdf3cf','#fbe3d9','#f3dcdd'];
let stopConfetti=null;
export function clearCursoFimConfetti(){
  stopConfetti?.();
  stopConfetti=null;
  document.querySelectorAll('.cfim-canvas').forEach(node=>node.remove());
}

// Confetes em tela cheia, em estilo de fogos de artifício: três disparos coordenados saem da base (esquerda, direita e
// centro) em arcos altos e largos rumo ao topo da tela e caem com gravidade firme. Cerca de um terço das peças pousa e
// fica acumulado na base livre de botões; após assentar, o loop para mantendo o quadro estático até sair de F-01.
// Toda a física usa tempo real (dt), respeita movimento reduzido e limpa o canvas assim que a pessoa sai de F-01.
function launchConfetti(body){
  clearCursoFimConfetti();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  if(document.body.dataset.screen!=='F-01'||!body?.isConnected)return;
  const canvas=document.createElement('canvas');
  canvas.className='cfim-canvas';
  canvas.setAttribute('aria-hidden','true');
  document.body.append(canvas);
  const ctx=canvas.getContext('2d');
  if(!ctx){canvas.remove();return;}
  let width=innerWidth,height=innerHeight,dpr=Math.min(devicePixelRatio||1,2);
  let rafId=0,stopped=false,fired=0,elapsed=0;
  let navZones=[];
  const settled=[];
  const getNavZones=()=>{
    const zones=[];
    for(const btn of document.querySelectorAll('.page-nav a,.page-nav button')){
      const r=btn.getBoundingClientRect();
      if(r.width>0&&r.height>0&&r.bottom>=height-48)zones.push([r.left-10,r.right+10]);
    }
    return zones;
  };
  const hitsNav=x=>navZones.some(([left,right])=>x>=left&&x<=right);
  const drawPiece=(q,alpha)=>{
    ctx.save();
    ctx.globalAlpha=alpha;
    ctx.translate(q.x,q.y);
    ctx.rotate(q.rot);
    if(q.kind<=1&&q.img.complete&&q.img.naturalWidth>0)ctx.drawImage(q.img,-q.s/2,-q.s*0.43,q.s,q.s*0.86);
    else{
      ctx.fillStyle=q.color;
      if(q.kind===2){ctx.beginPath();ctx.arc(0,0,q.s/2,0,6.283);ctx.fill();}
      else if(q.kind===3)ctx.fillRect(-q.s/4,-q.s*1.4,q.s/2,q.s*2.8);
      else ctx.fillRect(-q.s/2,-q.s*0.8,q.s,q.s*1.6);
    }
    ctx.restore();
  };
  const drawSettled=()=>{
    ctx.clearRect(0,0,width,height);
    for(const q of settled){
      if(q.x>=8&&q.x<=width-8&&!hitsNav(q.x))drawPiece(q,1);
    }
  };
  const cleanup=()=>{
    if(stopped)return;
    stopped=true;
    cancelAnimationFrame(rafId);
    rafId=0;
    removeEventListener('resize',resize);
    canvas.remove();
    if(stopConfetti===cleanup)stopConfetti=null;
  };
  const finishAnimation=()=>{
    cancelAnimationFrame(rafId);
    rafId=0;
    if(settled.length)drawSettled();
    else cleanup();
  };
  const resize=()=>{
    if(stopped||document.body.dataset.screen!=='F-01'||!body.isConnected||!canvas.isConnected){cleanup();return;}
    width=innerWidth;height=innerHeight;dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    navZones=getNavZones();
    for(const q of settled){q.x=q.rx*width;q.y=height-q.bottomOffset;}
    if(!rafId&&settled.length)drawSettled();
  };
  resize();
  addEventListener('resize',resize);
  const imgs=BOLOTAS.map(b=>{
    const im=new Image();
    im.addEventListener('load',()=>{if(!stopped&&!rafId&&settled.length)drawSettled();},{once:true});
    im.src=b.src;
    return im;
  });
  const colors=['#a53237','#2a4687','#50a554','#e9bf49','#d75930','#8e86c6'];
  const shots=[
    {t:0,ox:0.08,oy:1.02,tx:0.72,minRise:0.86,maxRise:1.16,spreadX:0.3,n:68},
    {t:0.16,ox:0.92,oy:1.02,tx:0.28,minRise:0.86,maxRise:1.16,spreadX:0.3,n:68},
    {t:0.46,ox:0.5,oy:1.02,tx:0.5,minRise:0.9,maxRise:1.18,spreadX:0.48,n:78},
    // Chuva leve vinda do topo, depois dos três jatos
    {t:0.95,rain:true,n:64}
  ];
  const dragX=0.6,dragUp=0.2,dragDown=1.65,fadeWindow=0.45,maxDuration=3.6;
  const binCount=24,bins=new Uint8Array(binCount);
  const parts=[];
  const gravity=()=>Math.max(1750,height*2.55);
  const fire=shot=>{
    const g=gravity(),x0=shot.ox*width,y0=shot.oy*height;
    for(let i=0;i<shot.n;i++){
      if(shot.rain){
        const kind=Math.floor(Math.random()*5);
        parts.push({
          x:width*(0.04+Math.random()*0.92),y:-height*(0.03+Math.random()*0.32),vx:(Math.random()-0.5)*140,vy:60+Math.random()*180,kind,
          color:colors[Math.floor(Math.random()*colors.length)],
          img:imgs[Math.floor(Math.random()*imgs.length)],
          s:kind<=1?20+Math.random()*10:8+Math.random()*9,
          rot:Math.random()*6.283,vr:(Math.random()-0.5)*12,
          life:2.9+Math.random()*0.3,age:0,
          canSettle:Math.random()<0.5,baseOffset:5+Math.random()*15,settling:false,settleAge:0,floorY:height-10
        });
        continue;
      }
      const rise=height*(shot.minRise+Math.random()*(shot.maxRise-shot.minRise));
      const vy=-Math.sqrt(2*g*rise)*1.04;
      const tApex=(-vy/g)*0.93;
      const effT=(1-Math.exp(-dragX*(tApex*1.85)))/dragX;
      const targetX=(shot.tx+(Math.random()*2-1)*shot.spreadX)*width;
      const vx=(targetX-x0)/effT;
      const kind=Math.floor(Math.random()*5);
      const canSettle=Math.random()<0.68;
      parts.push({
        x:x0,y:y0,vx,vy,kind,
        color:colors[Math.floor(Math.random()*colors.length)],
        img:imgs[Math.floor(Math.random()*imgs.length)],
        s:kind<=1?20+Math.random()*10:8+Math.random()*9,
        rot:Math.random()*6.283,vr:(Math.random()-0.5)*14,
        life:canSettle?2.95+Math.random()*0.35:2.55+Math.random()*0.45,age:0,
        canSettle,baseOffset:5+Math.random()*15,settling:false,settleAge:0,floorY:height-10
      });
    }
  };
  stopConfetti=cleanup;
  canvas.dispose=cleanup;
  const t0=performance.now();
  let last=t0;
  const frame=now=>{
    if(stopped||document.body.dataset.screen!=='F-01'||!body.isConnected||!canvas.isConnected){cleanup();return;}
    const realElapsed=(now-t0)/1000;
    if(realElapsed>maxDuration){
      for(const q of parts){
        if(q.settling&&q.x>10&&q.x<width-10&&!hitsNav(q.x)){
          q.y=q.floorY;q.rx=q.x/width;q.bottomOffset=Math.max(4,height-q.y);settled.push(q);
        }
      }
      parts.length=0;
      finishAnimation();
      return;
    }
    const dt=Math.min(Math.max((now-last)/1000,0),0.05);
    last=now;
    elapsed+=dt;
    while(fired<shots.length&&elapsed>=shots[fired].t){
      fire(shots[fired]);
      fired++;
      if(fired===shots.length)navZones=getNavZones();
    }
    const g=gravity();
    const dampX=Math.exp(-dragX*dt),dampUp=Math.exp(-dragUp*dt),dampDown=Math.exp(-dragDown*dt);
    const settleDampX=Math.exp(-10*dt),settleDampR=Math.exp(-9*dt);
    ctx.clearRect(0,0,width,height);
    for(const q of settled){
      if(q.x>=8&&q.x<=width-8&&!hitsNav(q.x))drawPiece(q,1);
    }
    for(let i=parts.length-1;i>=0;i--){
      const q=parts[i];
      q.age+=dt;
      if(q.settling){
        q.settleAge+=dt;
        q.vx*=settleDampX;
        q.vr*=settleDampR;
        q.x+=q.vx*dt;
        q.rot+=q.vr*dt;
        if(q.y<q.floorY){q.vy+=g*dt;q.y=Math.min(q.floorY,q.y+q.vy*dt);}
        else q.vy=0;
        if(q.settleAge>=0.22||(Math.abs(q.vx)<10&&Math.abs(q.vr)<0.4&&q.y>=q.floorY)){
          if(q.x>10&&q.x<width-10&&!hitsNav(q.x)){
            q.y=q.floorY;q.rx=q.x/width;q.bottomOffset=Math.max(4,height-q.y);
            settled.push(q);
            drawPiece(q,1);
          }
          parts.splice(i,1);
          continue;
        }
        drawPiece(q,1);
        continue;
      }
      q.vy+=g*dt;
      q.vx*=dampX;
      q.vy*=q.vy<0?dampUp:dampDown;
      q.x+=q.vx*dt;
      q.y+=q.vy*dt;
      q.rot+=q.vr*dt;
      if(q.canSettle&&q.vy>0&&q.x>12&&q.x<width-12&&!hitsNav(q.x)){
        const bin=Math.min(binCount-1,Math.max(0,Math.floor((q.x/width)*binCount)));
        const pile=Math.min(bins[bin]*2.5,7);
        const floorY=height-(q.baseOffset+pile);
        if(q.y>=floorY){
          q.y=floorY;q.floorY=floorY;
          q.vy=-Math.min(q.vy*0.12,95);
          q.vx*=0.45;q.vr*=0.4;
          q.settling=true;
          bins[bin]++;
          drawPiece(q,1);
          continue;
        }
      }
      if(q.age>=q.life||q.y>height+48){parts.splice(i,1);continue;}
      drawPiece(q,q.canSettle?1:Math.min(1,(q.life-q.age)/fadeWindow));
    }
    if(parts.length||fired<shots.length)rafId=requestAnimationFrame(frame);
    else finishAnimation();
  };
  rafId=requestAnimationFrame(frame);
}
const route=(a,label)=>a.route?el('a',{class:'cfim-pill',href:a.href,'data-route':''},label):el('a',{class:'cfim-pill',href:a.href,target:'_blank',rel:'noopener noreferrer'},label);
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
    column(LIVING[0],4,TINT[2],el('p',{},LIVING[1]),el('div',{class:'cfim-actions'},route(living[0],'Ir ao fórum do Módulo 4'),route(living[1],'Acessar os materiais no CLIC'))));
  body.classList.add('cfim-screen');
  body.replaceChildren(el('div',{class:'cfim-top'},badge,heading,lead),thread,cards);
  clearCursoFimConfetti();
  const startId=requestAnimationFrame(()=>launchConfetti(body));
  stopConfetti=()=>{cancelAnimationFrame(startId);stopConfetti=null;};
  return true;
}

// ---------- F-02 ----------
const cardArrow=()=>svg('svg',{class:'cfim-go',viewBox:'0 0 24 12','aria-hidden':'true',focusable:'false'},svg('path',{d:'M1,6 H21 M16,1.5 L21.5,6 L16,10.5',fill:'none',stroke:'currentColor','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round'}));
function composeClic(body){
  clearCursoFimConfetti();
  const heading=body.querySelector('h1');if(!heading)return false;
  heading.classList.add('cfim-title');
  const seqs=SEQUENCES.map((s,i)=>el('li',{class:'cfim-seq',style:`--bg:${TINT[i?3:2]}`},
    el('h3',{},s.title),
    el('p',{},s.text),
    s.href?el('a',{class:'cfim-seq-link',href:s.href,target:'_blank',rel:'noopener noreferrer'},s.label||'Conheça a unidade',cardArrow()):el('p',{class:'cfim-note'},'Link disponível em breve.')));
  const tools=TOOLS.map(t=>el('article',{class:'cfim-tool'},
    el('h3',{class:'cfim-tool-logo'},el('img',{src:t.logo,alt:t.name,loading:'lazy'})),
    el('p',{class:'cfim-tool-desc'},t.text),
    el('div',{class:'cfim-tool-actions'},
      el('a',{class:'cfim-tool-btn',href:t.href,target:'_blank',rel:'noopener noreferrer'},t.label||'Acesse a ferramenta'),
      t.moreHref?el('a',{class:'cfim-tool-more',href:t.moreHref,target:'_blank',rel:'noopener noreferrer'},'Saiba mais',el('span',{'aria-hidden':'true'},'→')):null)));
  body.classList.add('cfim-screen','cfim-clic');
  body.replaceChildren(el('div',{class:'cfim-top cfim-top-left'},heading,el('p',{class:'cfim-lead'},F2_LEAD)),
    el('div',{class:'cfim-two'},
      el('section',{class:'cfim-col'},el('h2',{class:'cfim-sub'},'Sequências didáticas'),el('ul',{class:'cfim-seqs'},...seqs)),
      el('section',{class:'cfim-col'},el('h2',{class:'cfim-sub'},'Ferramentas'),el('div',{class:'cfim-tools'},...tools))));
  return true;
}

export function composeCursoFim(body,screen,data){
  if(body.classList.contains('cfim-screen'))return false;
  const done=screen.code==='F-01'?composeFim(body,data):composeClic(body);
  if(done&&screen.code==='F-01')requestAnimationFrame(()=>{
    if(document.body.dataset.screen!=='F-01'||!body.isConnected)return;
    const next=document.querySelector('.page-nav>a:last-child');
    if(next)next.textContent='Conhecer o CLIC';
  });
  return done;
}
