// Figura de M1-09: o estudante que recebe frases prontas e, depois, cria.
// O desenho do personagem é da autora (Figma, guia de estudos, nós 462:3112 e 462:3120).
const NS='http://www.w3.org/2000/svg';
const SVG=`<svg viewBox="-32 -222 600 960" role="img" aria-label="Primeiro, de olhos fechados, a cabeça recebe frases prontas. Depois, de olhos abertos, dela saem o Caramelo, um novelo, um grafo, um desenho, planetas, estrelas e palavras">
<defs><clipPath id="banco-acima"><rect x="-32" y="-222" width="600" height="385"/></clipPath><clipPath id="banco-pele"><path d="M0 0H536V390H334V445H191V390H0Z"/></clipPath></defs>
<g clip-path="url(#banco-acima)"><g id="banco-frases"></g></g>
<g id="banco-coisas"></g>
<g id="banco-figura">
<path clip-path="url(#banco-pele)" d="M345 162.5H144.5L141.5 274L148.5 330C149.333 335.333 154 346 166 346H194.5L189 433.5C144.5 426.833 51.2 430.9 34 500.5C26.1667 528.5 9.7 591.6 6.5 620C3.3 648.4 0.83 710.5 0 738H521C523.333 682.833 525.6 559.8 516 509L515.833 508.116C503.938 445.162 497.112 409.035 414 416.5C352.338 422.039 335.353 428.855 334.023 432.231L339 267.5C343.333 270.333 356.6 265.1 375 221.5C380.333 206 382.4 177.6 348 188V170.5Z" fill="#f8eac6"/>
<path d="M86.0361 442C8.83614 461.6 -2.46385 649.167 1.53615 738.5L521.536 737C539.036 648.5 541.446 604.195 521.536 487.5C503.536 382 369.036 410.5 334.036 433L335.536 392C285.936 407.6 218.869 401.5 191.536 396.5L189.036 434C167.036 434 157.536 423.847 86.0361 442Z" fill="#d75930"/>
<g fill="none" stroke="#2b2b2b" stroke-width="2.2" stroke-linecap="round"><path d="M219 205C194.167 231.833 160.8 282.6 226 271"/><path d="M346 200.001C357.333 196.001 376.3 196.601 361.5 231.001C346.7 265.401 338 253.667 335.5 243.5"/><path d="M408 520.5C396 551 372.1 637.1 372.5 737.5M97 542.5C104.333 558.667 115.6 620.3 102 737.5"/><path d="M189.536 436C214.202 450.167 277.036 470 331.036 436"/><path d="M201.536 398.5C202.702 408 205.136 429.7 199.536 440.5M216.036 400.5C216.869 411.667 217.436 436.4 213.036 446M229.536 401.5C236.036 407.5 239.036 433 229.536 451M249.536 402.5C253.036 419.5 254.536 435.5 245.036 453.5M265.036 402.5C268.536 419.5 269.536 436.5 260.036 454.5M282.536 402C286.036 419 287.036 436 277.536 454M300.036 400C303.536 417 304.036 433 294.536 451M317.036 397.5C320.536 414.5 322.036 427 312.536 445"/></g>
<g id="banco-fechado"><g fill="none" stroke="#2b2b2b" stroke-width="2.2" stroke-linecap="round"><path d="M283.5 207C276 213.667 255.9 223 235.5 207M202.5 207C195.5 213.333 176.1 222.6 154.5 209"/><path d="M235.5 311.5C234 306.666 224.4 297.3 198 298.5"/></g></g>
<g id="banco-aberto" style="display:none"><g id="banco-olhos"><path d="M187.798 196.653C191.398 204.253 188.911 211.495 187.078 214.328C194.018 212.593 199.442 209.267 202.5 206.5C197.435 201.435 192.49 198.324 187.798 196.653Z" fill="white"/><path d="M167.426 197.752C173.165 195.037 180.146 193.929 187.798 196.653C191.398 204.253 188.911 211.495 187.078 214.328C181.814 215.645 175.678 216.046 169.041 214.593C165.041 207.793 167.426 197.752 167.426 197.752Z" fill="#2B2B2B"/><path d="M169.041 214.593C165.041 207.793 167.426 197.752 167.426 197.752C161.681 200.47 157.181 204.798 154.5 208.5C159.507 211.653 164.397 213.577 169.041 214.593Z" fill="white"/><path d="M251.942 196.228C250.442 198.562 248.431 207.041 252.031 215.041C258.811 216.505 265.136 215.796 270.473 214.125C274.073 206.125 267.851 198.012 264.518 195.512C260.053 194.684 255.804 195.09 251.942 196.228Z" fill="#2B2B2B"/><path d="M264.518 195.512C267.851 198.012 274.073 206.125 270.473 214.125L270.48 214.123L270.485 214.121C276.151 212.346 280.702 209.488 283.5 207.001C277.063 200.048 270.591 196.639 264.518 195.512Z" fill="white"/><path d="M252.031 215.041C248.431 207.041 250.442 198.562 251.942 196.228C251.877 196.247 251.812 196.267 251.747 196.286C244.633 198.437 238.854 203.063 235.5 207.001C241.119 211.408 246.715 213.893 252.031 215.041Z" fill="white"/><path d="M167.426 197.752C167.426 197.752 165.041 207.793 169.041 214.593M202.5 206.5C197.435 201.435 192.49 198.324 187.798 196.653C180.146 193.929 173.165 195.037 167.426 197.752M187.078 214.328C181.814 215.645 175.678 216.046 169.041 214.593C164.397 213.577 159.507 211.653 154.5 208.5C157.181 204.798 161.681 200.47 167.426 197.752M187.078 214.328C188.911 211.495 191.398 204.253 187.798 196.653M187.078 214.328C178.131 216.566 166.664 216.159 154.5 208.5M187.078 214.328C194.018 212.593 199.442 209.267 202.5 206.5M187.798 196.653C172.483 191.201 159.858 201.1 154.5 208.5M251.942 196.228C250.442 198.562 248.431 207.041 252.031 215.041M251.747 196.286C251.812 196.267 251.877 196.247 251.942 196.228C255.804 195.09 260.053 194.684 264.518 195.512C270.591 196.639 277.063 200.048 283.5 207.001M270.48 214.123L270.485 214.121C276.151 212.346 280.702 209.488 283.5 207.001C272.25 194.851 260.895 193.522 251.747 196.286C244.633 198.437 238.854 203.063 235.5 207.001C241.119 211.408 246.715 213.893 252.031 215.041M252.031 215.041C258.811 216.505 265.136 215.796 270.473 214.125M264.518 195.512C267.851 198.012 274.073 206.125 270.473 214.125M270.473 214.125L270.48 214.123M270.473 214.125C270.475 214.124 270.478 214.124 270.48 214.123M235.5 207.001C248.288 217.03 260.958 217.105 270.48 214.123M154.5 208.5C161.5 198.834 180.9 184.901 202.5 206.5C195.5 212.833 176.1 222.1 154.5 208.5Z" fill="none" stroke="#2b2b2b" stroke-width="1.4" stroke-linejoin="round"/></g><g fill="none" stroke="#2b2b2b" stroke-width="2.2" stroke-linecap="round"><path d="M243 291C241.2 298.745 229.68 313.754 198 311.831"/></g></g>
</g>
<path id="banco-tampa" d="M345 162.5 L491 0 C497.667 12.1667 512.2 43.5 517 71.5 C523 106.5 487.5 162.5 441.5 181 C404.7 195.8 363.833 180.167 348 170.5 Z" fill="#f8eac6" stroke="#f8eac6" stroke-width="1.5" stroke-linejoin="round"/>
</svg>`;
const CARAMELO=`<ellipse fill='#d9a066' stroke='#2b2b2b' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' cx='59.4' cy='20' rx='16' ry='18'/><ellipse fill='#a9682f' stroke='#2b2b2b' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' cx='91.4' cy='86' rx='13' ry='15'/><ellipse fill='#a9682f' stroke='#2b2b2b' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' cx='27.4' cy='86' rx='13' ry='15'/><path fill='#c68642' stroke='#2b2b2b' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' d='M60.8,164c-8.5,5.7-15.6,12.6-12.8,16,2.8,2.3,9.9,0,14.2-5.7,2.8-3.4,2.8-8-1.4-10.3Z'/><ellipse fill='#a9682f' stroke='#2b2b2b' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' cx='31.4' cy='146' rx='14' ry='16'/><ellipse fill='#a9682f' stroke='#2b2b2b' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' cx='87.4' cy='146' rx='14' ry='16'/><ellipse fill='#c68642' stroke='#2b2b2b' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' cx='59.4' cy='111' rx='42' ry='55'/><ellipse fill='#d9a066' stroke='#2b2b2b' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' cx='59.4' cy='54' rx='34' ry='32'/><path fill='#8b5a2b' stroke='#2b2b2b' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' d='M87.1,49.3c18.1,3.1,30.3-1,28.2-11-6.2-6.5-20.4-5.9-29.2,2.4l.9,8.7Z'/><ellipse fill='#2b2b2b' cx='59.4' cy='6' rx='6' ry='5'/><path fill='#8b5a2b' stroke='#2b2b2b' stroke-linecap='round' stroke-linejoin='round' stroke-width='4' d='M30.5,52.2c-18.1,3.1-30.3-1-28.2-11,6.2-6.5,20.4-5.9,29.2,2.4l-.9,8.7Z'/>`;
const NOVELO=`<path d="M30 38C70 66 92 40 78 66S34 78 52 96" fill="none" stroke="#e9bf49" stroke-width="5" stroke-linecap="round"/><circle r="50" fill="#e9bf49"/><g fill="none" stroke="#2b2b2b" stroke-width="2.2" stroke-linecap="round"><path d="M-43 -24C-10 -34 28 -18 46 18M-49 -4C-18 -10 12 8 28 41M-48 16C-28 14 -8 26 4 49M-22 -45C-30 -14 -20 18 6 28M4 -50C-8 -26 -4 -4 14 6M30 -40C18 -30 14 -20 18 -8"/></g>`;
const GRAFO=`<path d="M-48 20L-10 -42L44 -14L20 40L-48 20L44 -14M-10 -42L20 40" fill="none" stroke="#2b2b2b" stroke-width="3"/><circle cx="-48" cy="20" r="14" fill="#d75930"/><circle cx="-10" cy="-42" r="17" fill="#a5a7ce"/><circle cx="44" cy="-14" r="13" fill="#e9bf49"/><circle cx="20" cy="40" r="16" fill="#2b4586"/>`;
const DESENHO=`<path class="traca" pathLength="1" stroke-dasharray="1 2" d="M0 -46L11 -14L45 -14L18 6L28 40L0 19L-28 40L-18 6L-45 -14L-11 -14Z" fill="none" stroke="#e9bf49" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
const PLANETA=`<path d="M-54 8C-60 -6 -30 -22 8 -24" fill="none" stroke="#e9bf49" stroke-width="5" stroke-linecap="round"/><circle r="32" fill="#d75930"/><path d="M-27 -12C-8 -6 14 -8 29 -14M-30 10C-8 16 12 14 30 8" fill="none" stroke="#f8eac6" stroke-width="3" stroke-linecap="round"/><path d="M-54 8C-48 22 4 20 34 6S62 -22 36 -24" fill="none" stroke="#e9bf49" stroke-width="5" stroke-linecap="round"/>`;
const PLANETINHA=`<circle r="21" fill="#a5a7ce"/><circle cx="-7" cy="-5" r="5" fill="#8588b8"/><circle cx="8" cy="7" r="3.5" fill="#8588b8"/><circle cx="7" cy="-10" r="2.5" fill="#8588b8"/>`;
const LUA=`<path d="M8 -26C-20 -24 -32 6 -14 22C0 34 22 28 28 14C2 20 -14 -4 8 -26Z" fill="#e9bf49"/>`;
const ESTRELA=`<path class="brilha" d="M0 -13C2 -4 4 -2 13 0C4 2 2 4 0 13C-2 4 -4 2 -13 0C-4 -2 -2 -4 0 -13Z" fill="#e9bf49"/>`;
const palavra=(txt,cor,tam)=>`<text fill="${cor}" style="font-size:${tam}px">${txt}</text>`;
// [desenho, x final, y final, inclinação, escala, ordem de saída]
const COISAS=[
 [`<g transform="translate(-58.8 -91.4)">${CARAMELO}</g>`,66,-70,-32,.78,0],
 [palavra('pergunta','#2b4586',38),236,-170,-4,1,1],
 [NOVELO,420,-112,0,.95,2],
 [DESENHO,232,-48,8,1,3],
 [palavra('autoria','#d75930',42),82,62,-7,1,4],
 [GRAFO,474,262,0,.95,5],
 [palavra('erro','#a53237',38),368,6,-10,1,6],
 [palavra('Por quê?','#2b4586',34),66,236,5,1,7],
 [palavra('E se...?','#6a6d9e',34),490,-196,6,1,8],
 [PLANETA,214,64,-14,1,9],
 [PLANETINHA,520,-30,0,1,10],
 [LUA,50,140,-10,1,11],
 [ESTRELA,2,-186,0,0.9,2],
 [ESTRELA,128,-130,0,0.6,5],
 [ESTRELA,334,-100,0,0.8,1],
 [ESTRELA,540,-140,0,0.7,4],
 [ESTRELA,150,-6,0,0.55,7],
 [ESTRELA,292,86,0,0.75,3],
 [ESTRELA,4,6,0,0.7,9],
 [ESTRELA,30,340,0,0.9,6],
 [ESTRELA,536,168,0,0.8,8],
 [ESTRELA,446,372,0,0.6,10],
 [ESTRELA,352,-194,0,0.55,11]];
const FRASES=['Copie igual','Decore o comando','Siga o modelo','Sem perguntas','Repita comigo','Clique aqui','Resposta pronta','Não invente','É assim e pronto','Faça igual','Sem errar','Só decore','Copie da lousa','Siga os passos','Apenas execute','Anote tudo','Modelo pronto','Não mude nada','Aperte o botão','Já está feito','Só assista','Sem rascunho','Não pergunte','Igual ao meu'];
// Cada frase sai um pouco antes e cai um pouco mais depressa que a anterior.
const QUEDAS=(()=>{let quando=.55;return FRASES.map((frase,i)=>{
  const queda=[quando,Math.max(.75,1.55-i*.045),245+[-6,7,-9,9,-5,6][i%6],[-5,4,-3,6,-7,3][i%6]];
  quando+=Math.max(.13,.46-i*.022);return queda;});})();
const FECHA=Math.max(...QUEDAS.map(([quando,dura])=>quando+dura))+.1;
const OLHOS=FECHA+1.4,ABRE=OLHOS+.6,BROTA=ABRE+.6;
const lim=v=>Math.max(0,Math.min(1,v));
const suave=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;

export function bankingFigure(){
  const node=document.createElement('div');node.className='banking-figure';node.innerHTML=SVG;
  const peca=nome=>node.querySelector('#banco-'+nome);
  const tampa=peca('tampa'),figura=peca('figura'),fechado=peca('fechado'),aberto=peca('aberto'),olhos=peca('olhos');
  const cria=(nome,pai)=>{const e=document.createElementNS(NS,nome);pai.append(e);return e;};
  const textos=FRASES.map((frase,i)=>{const t=cria('text',peca('frases'));t.textContent=frase;t.setAttribute('fill',i%3===1?'#d75930':'#2b4586');return t;});
  const coisas=COISAS.map(([html,x,y,giro,esc,ordem])=>{
    const g=cria('g',peca('coisas'));g.innerHTML=html;
    return {g,x,y,giro,esc,ordem,traco:g.querySelector('.traca'),brilha:g.querySelector('.brilha')};
  });

  function quadro(t){
    const feliz=t>=OLHOS;
    fechado.style.display=feliz?'none':'';aberto.style.display=feliz?'':'none';
    olhos.setAttribute('transform',`translate(0 206) scale(1 ${.08+.92*suave(lim((t-OLHOS)/.45))}) translate(0 -206)`);
    coisas.forEach(c=>{
      const dt=t-BROTA-c.ordem*.3,p=1-Math.pow(1-lim(dt/1.5),3),q=1-p;
      c.g.style.display=dt>0?'':'none';
      const mx=245+(c.x-245)*.25,my=Math.min(c.y,0)-70;
      const x=q*q*245+2*q*p*mx+p*p*c.x,y=q*q*215+2*q*p*my+p*p*c.y;
      const flutua=5*Math.sin((t+c.ordem*1.7)*1.1)*lim((dt-1.3)/1.2);
      c.g.setAttribute('transform',`translate(${x} ${y+flutua}) rotate(${c.giro*p}) scale(${c.esc*(.25+.75*p)})`);
      if(c.brilha)c.brilha.setAttribute('opacity',.65+.35*Math.sin(t*2.3+c.x));
      if(c.traco)c.traco.setAttribute('stroke-dashoffset',1-suave(lim((dt-.9)/2)));
    });
    // A tampa fica sempre aberta, em todos os quadros e momentos.
    const abertura=1;
    let tranco=0;
    textos.forEach((el,i)=>{
      const [quando,dura,cx,giro]=QUEDAS[i],p=(t-quando)/dura;
      el.style.display=p>0&&p<1?'':'none';
      const y=-245+440*(.55*p+.45*p*p),perto=lim((y-40)/125);
      el.setAttribute('transform',`translate(${cx+(245-cx)*perto} ${y}) rotate(${giro*(1-perto)}) scale(${1-.14*perto})`);
      const bate=(t-(quando+dura*.88))/.2;
      if(bate>0&&bate<1)tranco=Math.max(tranco,Math.sin(bate*Math.PI));
    });
    const baque=(t-FECHA-.4)/.35;
    if(baque>0&&baque<1)tranco=Math.max(tranco,2.4*Math.sin(baque*Math.PI));
    const desce=tranco*3,a=abertura;
    figura.setAttribute('transform',`translate(0 ${desce})`);
    tampa.setAttribute('transform',`translate(0 ${desce+1.6*(1-lim(a))}) translate(345 162.5) rotate(${-132*(1-a)}) scale(${.925+.075*lim(a)}) translate(-345 -162.5)`);
  }

  let pedido=0;
  function play(mode){
    cancelAnimationFrame(pedido);
    const criar=mode==='produzir';
    // Sem movimento, cada momento vira um quadro parado.
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){quadro(criar?BROTA+9:3.2);return;}
    const inicio=criar?OLHOS-.3:0,fim=criar?Infinity:FECHA+1.1,zero=performance.now();
    quadro(inicio);
    const roda=agora=>{
      if(!node.isConnected)return;
      const t=Math.min(inicio+Math.max(0,agora-zero)/1000,fim);
      quadro(t);
      if(t<fim)pedido=requestAnimationFrame(roda);
    };
    pedido=requestAnimationFrame(roda);
  }
  return {node,play};
}
