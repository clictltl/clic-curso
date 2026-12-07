// Abertura do Módulo 4: o numeral 4 ao fundo e quatro faixas sobrepostas no tempo, sobre um eixo
// com cinco marcos. O desenho vem do quadro "M4-00 · B" do Figma (618:1059), em coordenadas do quadro
// de 1856 px. A faixa vermelha, que no quadro vaza pela borda, termina aqui na borda do eixo.
const FOUR='M389.125 0Q378.5 0 371.25 7.25Q364 14.5 364 25.125V137.5H53.375Q42.75 137.5 35.5 144.75Q28.25 152 28.25 162.625V258Q28.25 266.875 31.5 274.625Q34.75 282.375 39.25 288.625L330.125 683Q343.375 700 367.125 700H512.5Q523.125 700 530.375 692.75Q537.625 685.5 537.625 674.875V286.875H626.125Q638 286.875 644.9375 279.625Q651.875 272.375 651.875 261.75V162.625Q651.875 152 644.625 144.75Q637.375 137.5 626.75 137.5H537.625V25.125Q537.625 14.5 530.375 7.25Q523.125 0 512.5 0ZM200.375 280H368.375V515.875Z';
const BARS=[
  [1056,290,430,'#D75930'],
  [1240,402,540,'#50A554'],
  [1130,514,380,'#2A4687'],
  [1420,626,436,'#A53237']
];
const STEMS=[1110,1290,1470,1650,1810];
const MARKS=[1110,1290,1470,1650,1810];

export function m4OpeningArt(){
  const bars=BARS.map(([x,y,w,fill],index)=>`<rect class="m4-open-bar" style="--i:${index}" x="${x+1.5}" y="${y+1.5}" width="${w-3}" height="53" rx="26.5" fill="${fill}" stroke="#2B2B2B" stroke-width="2.5" vector-effect="non-scaling-stroke"/>`).join('');
  const stems=STEMS.map(x=>`<line x1="${x}" y1="340" x2="${x}" y2="812" stroke="#2B2B2B" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="5 6"/>`).join('');
  const marks=MARKS.map(x=>`<circle cx="${x}" cy="830" r="10.5" fill="#E9BF49" stroke="#2B2B2B" stroke-width="2.5" vector-effect="non-scaling-stroke"/>`).join('');
  const wrap=document.createElement('div');
  wrap.className='m4-open-art';
  wrap.setAttribute('aria-hidden','true');
  wrap.innerHTML=`<svg viewBox="1038 214 822 640" preserveAspectRatio="xMaxYMid meet" focusable="false" aria-hidden="true">
<path d="${FOUR}" transform="translate(1180 829.5) scale(.86 -.86)" fill="#EED597"/>
<rect x="1040" y="828.5" width="816" height="3" rx="1.5" fill="#2B2B2B"/>
${stems}${bars}${marks}
</svg>`;
  return wrap;
}
