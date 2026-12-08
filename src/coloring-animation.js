// Posições e rotações dos 25 quadros originais, no palco de 588 por 250.
export function createColoringAnimation(data){
  const make=(tag,className,text)=>{const n=document.createElement(tag);if(className)n.className=className;if(text)n.textContent=text;return n;};
  const section=make('section','coloring-demo');section.setAttribute('aria-label','Entrada, processamento e saída');
  const top=make('div','coloring-top'),tabs=make('div','coloring-tabs');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Etapas da animação');
  const replay=make('button','plain coloring-replay','De novo');replay.type='button';replay.hidden=true;
  top.append(tabs,replay);
  const viewport=make('div','coloring-viewport'),scene=make('div','coloring-scene');viewport.append(scene);viewport.setAttribute('aria-hidden','true');
  const back=make('div','coloring-box-back'),ball=make('div','coloring-ball'),front=make('div','coloring-box-front'),label=make('div','coloring-box-label','colorir'),particles=make('div','coloring-particles');
  const input=make('img','coloring-ink input'),output=make('img','coloring-ink output');input.src=data.input;output.src=data.output;input.alt='';output.alt='';ball.append(input,output);
  scene.append(back,ball,front,label,particles);
  const caption=make('p','coloring-caption');caption.setAttribute('aria-live','polite');caption.setAttribute('aria-atomic','true');section.append(top,viewport,caption);
  const frames=data.frames,reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let raf=0,started=0,playing=false,disposed=false;
  const parts=[back,ball,front,label];
  const keys=['back','ball','front','label'];
  const lerp=(a,b,t)=>a+(b-a)*t;
  // Saída: a caixa desliza até o lado esquerdo e permanece ali; a bola salta para fora em arco e quica ao pousar.
  const EXIT_MS=3200,BOX_FINAL_X=50,BALL_GROUND=120,BALL_START_Y=110;
  const smooth=t=>t*t*(3-2*t);
  const arc=(s,x0,x1,y0,y1,lift)=>({x:lerp(x0,x1,s),y:lerp(y0,y1,s)-4*lift*s*(1-s)});
  function exitState(p){
    const slide=smooth(Math.max(0,Math.min(1,p/.2))),boxX=lerp(241,BOX_FINAL_X,slide);
    const rideX=boxX+25;
    let ball;
    if(p<.2)ball={x:rideX,y:BALL_START_Y};
    else if(p<.66)ball=arc((p-.2)/.46,rideX,300,BALL_START_Y,BALL_GROUND,95);
    else if(p<.86)ball=arc((p-.66)/.2,300,365,BALL_GROUND,BALL_GROUND,38);
    else ball=arc(Math.min(1,(p-.86)/.14),365,390,BALL_GROUND,BALL_GROUND,12);
    return{boxX,ball};
  }
  function geometry(el,a,b,t){
    el.style.width=a.width+'px';el.style.height=a.height+'px';
    // Figma gira a partir da origem local. O eixo Y do CSS tem o mesmo sentido.
    el.style.transform=`translate(${lerp(a.x,b.x,t)}px,${lerp(a.y,b.y,t)}px) rotate(${-lerp(a.rotation,b.rotation,t)}deg)`;
  }
  const sparkNodes=Array.from({length:12},()=>{const n=make('span','coloring-spark');particles.append(n);return n;});
  function sparkle(index,t,override){
    const samples=Object.keys(data.sparks).map(id=>({index:frames.findIndex(f=>f.figma===id),nodes:data.sparks[id]})).sort((a,b)=>a.index-b.index);
    const point=override===undefined?index+t:override;
    if(point<17||point>=22){particles.hidden=true;return;}
    particles.hidden=false;
    let a=samples[0],b=samples.at(-1);
    for(let i=0;i<samples.length-1;i++)if(point>=samples[i].index&&point<=samples[i+1].index){a=samples[i];b=samples[i+1];break;}
    const phase=Math.max(0,Math.min(1,(point-a.index)/Math.max(1,b.index-a.index)));
    sparkNodes.forEach((el,i)=>{
      const p=a.nodes[i],q=b.nodes[i];geometry(el,p,q,phase);
      el.style.width=lerp(p.width,q.width,phase)+'px';el.style.height=lerp(p.height,q.height,phase)+'px';
      el.style.background=`rgb(${p.colors[0].r*255} ${p.colors[0].g*255} ${p.colors[0].b*255})`;
      el.classList.toggle('star',p.type==='STAR');el.style.opacity=String(Math.min(1,(point-17)*3,(23-point)*2));
    });
  }
  const tabNodes=['Entrada','Processamento','Saída'].map((name,i)=>{
    const button=make('button','plain coloring-tab',name);button.type='button';
    button.addEventListener('click',()=>{stop();draw([0,17,24][i],0);replay.hidden=false;});tabs.append(button);return button;
  });
  function draw(index,t,sparkPoint){
    const a=frames[index],b=frames[Math.min(index+1,24)];
    parts.forEach((el,i)=>geometry(el,a[keys[i]],b[keys[i]],t));
    const exitProgress=index<22?0:index===22?t*.6:index===23?.6+t*.4:1;
    section.dataset.exitProgress=exitProgress.toFixed(3);
    if(index>=22){
      const{boxX,ball:bp}=exitState(exitProgress);
      geometry(ball,{...a.ball,x:bp.x,y:bp.y,rotation:0},{...a.ball,x:bp.x,y:bp.y,rotation:0},0);
      geometry(back,{...a.back,x:boxX,y:94,rotation:0},{...a.back,x:boxX,y:94,rotation:0},0);
      geometry(front,{...a.front,x:boxX,y:124,rotation:0},{...a.front,x:boxX,y:124,rotation:0},0);
      geometry(label,{...a.label,x:boxX+23.5,y:141,rotation:0},{...a.label,x:boxX+23.5,y:141,rotation:0},0);
    }
    const phase=index>=22?2:index>=16?1:0;
    section.dataset.phase=['entrada','processamento','saida'][phase];
    section.dataset.frame=String(index+1);
    tabNodes.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===phase)));
    const text=index===24?'Regra aplicada: colorir. A bolinha entrou lilás e saiu laranja.':frames[[0,16,23][phase]].caption;if(caption.textContent!==text)caption.textContent=text;
    const outputProgress=index<22?0:1;input.style.opacity=String(1-outputProgress);output.style.opacity=String(outputProgress);
    sparkle(index,t,sparkPoint);
  }
  function stop(){playing=false;cancelAnimationFrame(raf);}
  const timeline=[];let total=800;
  // Processamento: o ciclo de chacoalhar (quadros 18 a 23) se repete, no total 14 passos de 140 ms (antes 6, 840 ms).
  const shake=[16,17,18,19,20,21,18,19,20,21,18,19,20,21];
  for(let i=0;i<16;i++){timeline.push({index:i,start:total,end:total+(frames[i].duration||100)});total+=frames[i].duration||100;}
  total+=120;
  shake.forEach((i,k)=>{const d=140;timeline.push({index:i,start:total,end:total+d,spark:[16+6*k/shake.length,16+6*(k+1)/shake.length]});total+=d;});
  total+=180;
  // Saída: 3200 ms (antes 1900 ms), dividida em dois segmentos que preservam a leitura do progresso 0,6 e 1.
  timeline.push({index:22,start:total,end:total+EXIT_MS*.6});total+=EXIT_MS*.6;
  timeline.push({index:23,start:total,end:total+EXIT_MS*.4});total+=EXIT_MS*.4;
  function tick(now){
    if(!section.isConnected){disposed=true;stop();observer.disconnect();resize.disconnect();return;}
    if(!playing)return;
    const elapsed=now-started;
    if(elapsed>=total){draw(24,0);stop();replay.hidden=false;section.dataset.playing='false';return;}
    const segment=timeline.find(s=>elapsed<s.end);
    if(segment){let t=Math.max(0,(elapsed-segment.start)/(segment.end-segment.start));const easing=frames[segment.index].easing;if(segment.index<22&&segment.index===16&&easing==='EASE_OUT')t=1-(1-t)**2;if(segment.index<22&&easing==='EASE_IN')t=t*t;draw(segment.index,t,segment.spark?lerp(segment.spark[0],segment.spark[1],t):undefined);}
    raf=requestAnimationFrame(tick);
  }
  function play(){
    if(disposed)return;stop();draw(0,0);replay.hidden=true;section.dataset.playing='true';
    if(reduced.matches){draw(24,0);replay.hidden=false;section.dataset.playing='false';return;}
    playing=true;started=performance.now();raf=requestAnimationFrame(tick);
  }
  replay.addEventListener('click',play);
  const resize=new ResizeObserver(()=>{scene.style.transform=`scale(${viewport.clientWidth/data.width})`;});resize.observe(viewport);
  const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();if(!reduced.matches)play();else replay.hidden=false;}},{threshold:.4});observer.observe(viewport);
  section.dispose=()=>{disposed=true;stop();observer.disconnect();resize.disconnect();};
  draw(0,0);
  return section;
}
