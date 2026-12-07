// Abertura do Módulo 3: um lápis desenha a linha que liga as bolotas. O desenho vem do quadro
// "E · ponte desenhada" do Figma (524:6557) e funciona como fundo estático da tela.
const LINE='M681.06 106.22C769.73 100.12 862.2 132 828 282C922.833 312.667 1062.8 425.4 864 631C888.5 592.833 961.8 510 1059 484';
// Bolota real do CLIC (public/assets/composicao/bolota-*.svg): forma de preenchimento e contorno desenhado.
const BOLOTA_FILL='M2.19298 2.79643C3.86994 0.913525 6.67958 0.663451 9.20974 0.5899C11.3868 0.531059 13.6228 0.531123 15.697 1.20779C19.5216 2.44345 22.5666 6.54756 21.5958 10.4458C17.3151 27.5538 -6.66258 12.6817 2.19298 2.78171V2.79643Z';
const BOLOTA_LINE='M2.14883 2.75236C3.9729 0.766482 6.87082 0.383973 9.41568 0.133899C11.9753 -0.116175 14.8143 -0.14561 17.3003 1.22244C20.8602 3.25245 22.9932 7.68029 21.5369 11.5785C19.5363 19.5073 11.3133 20.8165 5.135 16.5506C0.486573 13.6968 -2.08772 7.07716 2.14883 2.73764V2.75236ZM2.25177 2.85535C-4.85327 11.5491 12.9167 22.9201 19.2274 14.7118C22.9344 10.284 22.0664 4.7971 16.7413 2.31107C14.5642 1.28136 12.0047 1.20775 9.43036 1.06065C6.94434 0.957679 4.06112 0.869465 2.25177 2.85535Z';
const BOLOTA_W=22,BOLOTA_H=18.9432;
const TIP=[21.4492,350.97];

function pencil(){
  return `<path d="M52.4797 271.596L234.067 55.188L275.817 90.2199L94.2291 306.627L52.4797 271.596Z" fill="#E9BF49" stroke="#2D2D2E" stroke-width="1.5"/>
<rect x="63.6797" y="281.973" width="284" height="5" transform="rotate(-50 63.6797 281.973)" fill="#D4A82F"/>
<rect x="78.2346" y="294.186" width="284" height="5" transform="rotate(-50 78.2346 294.186)" fill="#D4A82F"/>
<path d="M235.031 54.0389L254.636 30.6745L296.386 65.7065L276.781 89.0708L235.031 54.0389Z" fill="#A5A7CE" stroke="#2D2D2E" stroke-width="1.5"/>
<path d="M21.4492 350.97L51.423 271.688L94.3215 307.684L21.4492 350.97Z" fill="#F4EAD9" stroke="#2D2D2E" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M21.4493 350.97L31.1441 323.859L46.465 336.714L21.4493 350.97Z" fill="#2D2D2E"/>`;
}

// Centro e largura de cada bolota, no sistema de coordenadas do quadro do Figma (1280 × 720).
function blob(cx,cy,width,fill){
  const k=width/BOLOTA_W;
  return `<g transform="translate(${cx} ${cy}) scale(${k}) translate(${-BOLOTA_W/2} ${-BOLOTA_H/2})"><path d="${BOLOTA_FILL}" fill="${fill}"/><path d="${BOLOTA_LINE}" fill="#424242"/></g>`;
}

export function m3OpeningArt(){
  const svg=`<svg viewBox="560 0 720 720" preserveAspectRatio="xMaxYMid meet" aria-hidden="true" focusable="false">
<text x="955" y="555" text-anchor="middle" font-family="Rubik, sans-serif" font-weight="700" font-size="600" fill="#bddeea">3</text>
<path d="${LINE}" fill="none" stroke="#2B2B2B" stroke-width="2" stroke-linecap="round"/>
${blob(662.6,120.5,92,'#e9bf49')}
${blob(797.4,306.6,92,'#2b4586')}
${blob(893.7,593,131,'#d75930')}
${blob(1153.6,548.7,127,'#50a554')}
<g transform="translate(${1059-TIP[0]} ${484-TIP[1]})">${pencil()}</g>
</svg>`;
  const wrap=document.createElement('div');
  wrap.className='m3-open-art';
  wrap.innerHTML=svg;
  return wrap;
}
