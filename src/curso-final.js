import {asset} from './base.js';
// Textos das telas finais F-01 e F-02, usados por curso-fim.js. Fontes dos fatos: títulos e tópicos dos módulos e
// compreensões vêm de `summary` e `understandings` do curso.json; "Uma sequência viva" é o texto de M4-31; fórum,
// materiais e Novelo são os textos de M4-25 (M4-28 e M4-29 são seus alias); descrições das duas sequências, de M3-17;
// texto do Novelo, do modal do Novelo (app.js); Caramelo e Grafite, do PROJETO.md (seção Formato e ferramentas) e de
// M3-17. Textos novos (propostas, para o AGY revisar) ficam marcados com "// NOVO".

// NOVO (proposta): frases de ligação das duas telas.
export const F1_LEAD='Você percorreu quatro módulos, da pergunta sobre o que é computação até uma sequência didática vivida do começo ao fim.';
export const F2_LEAD='O CLIC é uma iniciativa do Transformative Learning Technologies Lab (Universidade Columbia) voltada à integração da computação na Educação Básica. Ancorado na BNCC Computação e no construcionismo, promove o codesenho de sequências didáticas interdisciplinares, ferramentas sob medida e formação de professores.';
// Textos reaproveitados de M4-31 e M4-25.
export const LIVING=['Uma sequência viva','O planejamento é um artefato aberto, que se reconstrói a cada nova turma.'];
export const ACTIONS=[
  {title:'Fórum do Módulo 4',text:'Compartilhe suas ideias com os colegas de curso no fórum deste módulo.',href:'/modulo-4/forum/',route:true,label:'Ir ao fórum'},
  {title:'Materiais da sequência',text:'Consulte os materiais da sequência no CLIC, especialmente o Material do Professor e os Slides de Apoio.',href:'https://clic.tltlab.org/unidades/linha-do-tempo-na-idade-media/',route:false,label:'Acessar os materiais no CLIC'},
  {title:'Novelo',text:'Abra a plataforma do Novelo e explore livremente a interface.',href:'https://clic.tltlab.org/app/novelo/editor',route:false,label:'Abrir o Novelo'}
];
// M3-17.
export const SEQUENCES=[
  {kind:'timeline',title:'Linha do tempo na Idade Média',text:'Aqui juntamos História e Computação para aprender mais sobre o conceito de linha do tempo e a história e acontecimentos de diferentes povos no período da Idade Média.',href:'https://clic.tltlab.org/unidades/linha-do-tempo-na-idade-media/',label:'Conheça a unidade'},
  {kind:'grid',title:'Criando desenhos com o Caramelo',text:'Nesta sequência as crianças descobrem maneiras diferentes de criar algoritmos e desenhos divertidos usando o Caramelo, um cachorrinho que se move na malha quadriculada.',href:'https://clic.tltlab.org/unidades/612/',label:'Conheça a unidade'}
];
export const TOOLS=[
  {kind:'caramelo',name:'Caramelo',logo:asset('/assets/ferramentas/caramelo.svg'),text:'Descubra como a lógica de programação funciona na prática ao mover o Caramelo pelo grid, transformando sequências de blocos em desenhos.',href:'https://clic.tltlab.org/app/caramelo/',moreHref:'https://clic.tltlab.org/ferramentas/caramelo/',label:'Acesse a ferramenta',tint:3},
  {kind:'grafite',name:'Grafite',logo:asset('/assets/ferramentas/grafite.svg'),text:'Descubra uma nova maneira de organizar, visualizar e comparar informações a partir do Grafite, uma ferramenta que simplifica a construção de grafos.',href:'https://clic.tltlab.org/app/grafite/',moreHref:'https://clic.tltlab.org/ferramentas/grafite/',label:'Acesse a ferramenta',tint:2},
  {kind:'novelo',name:'Novelo',logo:asset('/assets/ferramentas/novelo.svg'),text:'Descubra como a lógica de programação funciona na prática ao criar chatbots interativos que tomam decisões e constroem diálogos personalizados.',href:'https://clic.tltlab.org/app/novelo/',moreHref:'https://clic.tltlab.org/ferramentas/novelo/',label:'Acesse a ferramenta',tint:1}
];
