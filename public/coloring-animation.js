// Posições e rotações dos 25 quadros originais, no palco de 588 por 250.
export function createColoringAnimation(data){
  const make=(tag,className,text)=>{const n=document.createElement(tag);if(className)n.className=className;if(text)n.textContent=text;return n;};
  const section=make('section','coloring-demo');section.setAttribute('aria-label','Entrada, processamento e saída');
  const top=make('div','coloring-top'),tabs=make('div','coloring-tabs');tabs.setAttribute('aria-label','Etapas da animação');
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
  // O laço fica abaixo do cruzamento, como um e cursivo espelhado verticalmente.
  const exitPath=document.createElementNS('http://www.w3.org/2000/svg','path');
  exitPath.setAttribute('d','M303 140 C325 142 352 157 365 174 C382 198 358 218 338 199 C311 173 335 133 379 130 C420 127 472 133 525 120');
  const exitLength=exitPath.getTotalLength();
  function geometry(el,a,b,t){
    el.style.width=a.width+'px';el.style.height=a.height+'px';
    // Figma gira a partir da origem local. O eixo Y do CSS tem o mesmo sentido.
    el.style.transform=`translate(${lerp(a.x,b.x,t)}px,${lerp(a.y,b.y,t)}px) rotate(${-lerp(a.rotation,b.rotation,t)}deg)`;
  }
  const sparkNodes=Array.from({length:12},()=>{const n=make('span','coloring-spark');particles.append(n);return n;});
  function sparkle(index,t){
    const samples=Object.keys(data.sparks).map(id=>({index:frames.findIndex(f=>f.figma===id),nodes:data.sparks[id]})).sort((a,b)=>a.index-b.index);
    const point=index+t;
    if(point<17||point>=23){particles.hidden=true;return;}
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
  function draw(index,t){
    const a=frames[index],b=frames[Math.min(index+1,24)];
    parts.forEach((el,i)=>geometry(el,a[keys[i]],b[keys[i]],t));
    const exitProgress=index<22?0:index===22?t*.6:index===23?.6+t*.4:1;
    section.dataset.exitProgress=exitProgress.toFixed(3);
    if(index>=22){const p=exitPath.getPointAtLength(exitLength*exitProgress);ball.style.transform=`translate(${p.x-30}px,${p.y-30}px)`;}
    const phase=index>=22?2:index>=16?1:0;
    section.dataset.phase=['entrada','processamento','saida'][phase];
    section.dataset.frame=String(index+1);
    tabNodes.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===phase)));
    const text=frames[[0,16,23][phase]].caption;if(caption.textContent!==text)caption.textContent=text;
    const outputProgress=index<22?0:1;input.style.opacity=String(1-outputProgress);output.style.opacity=String(outputProgress);
    sparkle(index,t);
  }
  function stop(){playing=false;cancelAnimationFrame(raf);}
  const timeline=[];let total=800;
  for(let i=0;i<24;i++){
    // Os pontos das parábolas são contínuos. Há pausas somente entre as etapas.
    if(i===16)total+=120;if(i===22)total+=180;
    const duration=i===22?1100:i===23?800:frames[i].duration||100;timeline.push({index:i,start:total,end:total+duration});total+=duration;
  }
  function tick(now){
    if(!section.isConnected){disposed=true;stop();observer.disconnect();resize.disconnect();return;}
    if(!playing)return;
    const elapsed=now-started;
    if(elapsed>=total){draw(24,0);stop();replay.hidden=false;section.dataset.playing='false';return;}
    const segment=timeline.find(s=>elapsed<s.end);
    if(segment){let t=Math.max(0,(elapsed-segment.start)/(segment.end-segment.start));const easing=frames[segment.index].easing;if(segment.index<22&&easing==='EASE_OUT')t=1-(1-t)**2;if(segment.index<22&&easing==='EASE_IN')t=t*t;draw(segment.index,t);}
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
