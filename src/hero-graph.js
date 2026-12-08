import {asset} from './base.js';
// Ilustração animada da abertura do curso (E1), baseada no quadro "G · Grafo com o Caramelo em linha de tinta"
// do Figma (666:158). As arestas se desenham conectando os seis nós a partir do Caramelo, com pulsos suaves
// circulando pelas conexões. Com "reduzir movimento", o grafo aparece completo e estático.
const SVG_NS='http://www.w3.org/2000/svg';
const BASE=asset('/assets/abertura-grafo/');

const EDGES=[
  {d:'M1180 480L1054 249',len:264,delay:0.20,color:'#8e86c6',pulse:0.4},
  {d:'M1180 480L985 585',len:222,delay:0.32,color:'#d75930',pulse:1.6},
  {d:'M1180 480L1300 330',len:193,delay:0.44,color:'#e9bf49',pulse:2.8},
  {d:'M1054 249L880 415',len:241,delay:0.62,color:'#5c9bb0',pulse:0.9},
  {d:'M985 585L880 415',len:200,delay:0.70,color:'#d75930',pulse:2.1},
  {d:'M1054 249L1300 330',len:260,delay:0.78,color:'#e9bf49',pulse:3.3},
  {d:'M1180 480L1290 655',len:207,delay:0.88,color:'#50a554',pulse:1.2},
  {d:'M985 585L1290 655',len:313,delay:0.96,color:'#50a554',pulse:2.5}
];

const NODES=[
  {file:'no-caramelo.svg',x:1124,y:424,w:112,h:112,cx:1180,cy:480,delay:0.05},
  {file:'no-cpu.svg',x:1001.6,y:196.6,w:104.8,h:104.8,cx:1054,cy:249,delay:0.48},
  {file:'no-pasta.svg',x:937,y:537,w:96,h:96,cx:985,cy:585,delay:0.60},
  {file:'no-post.svg',x:1254.1,y:284.1,w:91.8,h:91.8,cx:1300,cy:330,delay:0.72},
  {file:'no-caderno.svg',x:829.2,y:364.2,w:101.6,h:101.6,cx:880,cy:415,delay:0.92},
  {file:'no-sd.svg',x:1247.7,y:612.7,w:84.6,h:84.6,cx:1290,cy:655,delay:1.16}
];

function svgNode(tag,attrs={}){
  const node=document.createElementNS(SVG_NS,tag);
  for(const [k,v]of Object.entries(attrs))node.setAttribute(k,String(v));
  return node;
}

export function heroGraphArt(){
  const wrap=document.createElement('div');
  wrap.className='hero-art hero-graph';
  wrap.setAttribute('role','img');
  wrap.setAttribute('aria-label','Grafo conectando o Caramelo, um computador, um caderno, um cartão, uma pasta e um cartão de memória.');

  const svg=svgNode('svg',{viewBox:'808 176 560 544',focusable:'false','aria-hidden':'true'});

  const edgesGroup=svgNode('g',{class:'hero-graph-edges'});
  const pulsesGroup=svgNode('g',{class:'hero-graph-pulses'});
  for(const edge of EDGES){
    const line=svgNode('path',{
      d:edge.d,
      class:'hero-graph-edge',
      style:`--len:${edge.len};--delay:${edge.delay}s`
    });
    edgesGroup.append(line);

    const pulse=svgNode('path',{
      d:edge.d,
      class:'hero-graph-pulse',
      style:`--len:${edge.len};--pulse-color:${edge.color};--pulse-delay:${edge.pulse}s`
    });
    pulsesGroup.append(pulse);
  }

  const nodesGroup=svgNode('g',{class:'hero-graph-nodes'});
  for(const item of NODES){
    const g=svgNode('g',{
      class:'hero-graph-node',
      style:`--cx:${item.cx}px;--cy:${item.cy}px;--delay:${item.delay}s`
    });
    g.append(svgNode('image',{
      href:BASE+item.file,
      x:item.x,
      y:item.y,
      width:item.w,
      height:item.h,
      preserveAspectRatio:'xMidYMid meet'
    }));
    nodesGroup.append(g);
  }

  svg.append(edgesGroup,pulsesGroup,nodesGroup);
  wrap.append(svg);
  return wrap;
}
