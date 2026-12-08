// Prefixos de endereço do curso. O curso.json e o código usam caminhos "lógicos", relativos à raiz
// do curso (/modulo-1/abertura/, /assets/logo-clic.svg). Este módulo converte esses caminhos para o
// endereço real onde o curso está publicado (/curso/ no npm run dev, /clic-curso/ no GitHub Pages).
//
// ASSET_ROOT: onde ficam os arquivos (pasta public/ do Vite). ROUTE_ROOT: onde ficam as telas.
// No dev e no Pages, os dois vêm da base do Vite. No WordPress, o build é único para o site local
// (/meu-site/curso/) e para a produção (/curso/): o PHP informa os dois em window.CLIC_CURSO
// (arquivos na pasta dist/ do plugin, telas em /curso/).
const runtime=typeof window!=='undefined'?window.CLIC_CURSO:null;
export const ASSET_ROOT=runtime?.assetBase||import.meta.env.BASE_URL;
export const ROUTE_ROOT=runtime?.routeBase||import.meta.env.BASE_URL;

// '/assets/x.svg' → '/clic-curso/assets/x.svg'. Aceita também prefixos ('/assets/composicao/').
export const asset=path=>typeof path==='string'&&path.startsWith('/assets/')?ASSET_ROOT+path.slice(1):path;

// Caminho lógico → endereço real: '/modulo-1/abertura/' → '/clic-curso/modulo-1/abertura/'.
export const toUrl=path=>typeof path==='string'&&path.startsWith('/')&&!path.startsWith(ROUTE_ROOT)?ROUTE_ROOT+path.slice(1):path;

// Endereço real → caminho lógico. Aceita os dois formatos, para os links ainda não convertidos.
// A base sem a barra final (/curso) e com index.html (/curso/index.html) valem como a raiz do curso.
export const fromUrl=url=>{
  const path=String(url??'');
  if(path===ROUTE_ROOT.replace(/\/$/,'')||path===ROUTE_ROOT+'index.html')return '/';
  return path.startsWith(ROUTE_ROOT)?'/'+path.slice(ROUTE_ROOT.length):path;
};

// Caminho lógico da página atual.
export const currentPath=()=>fromUrl(location.pathname);

// Troca, no conteúdo carregado do curso.json, todo texto que começa com /assets/ pelo endereço real.
// O arquivo continua com os caminhos lógicos (portável); só a cópia em memória muda.
// Alguns atributos guardam JSON dentro de texto (data-steps, lido com JSON.parse depois): ali o caminho
// aparece logo depois de uma aspa, por isso a troca vale no início do texto e depois de cada aspa.
export function resolveAssets(value){
  if(typeof value==='string')return value.replace(/(^|")\/assets\//g,(_,before)=>before+ASSET_ROOT+'assets/');
  if(Array.isArray(value))return value.map(resolveAssets);
  if(value&&typeof value==='object'){for(const key of Object.keys(value))value[key]=resolveAssets(value[key]);}
  return value;
}

// Os links de tela (a[data-route]) são criados com o caminho lógico em vários módulos. Em vez de mexer em
// cada um, este observador converte o href para o endereço real assim que o link entra na página, para que
// "abrir em nova aba" e "copiar endereço" funcionem. Links não carregam nada, então a troca tardia é segura.
function convertRouteLinks(root){
  const links=root.matches?.('a[data-route]')?[root]:[];
  links.push(...(root.querySelectorAll?.('a[data-route]')||[]));
  for(const link of links){const href=link.getAttribute('href');const url=toUrl(href);if(url!==href)link.setAttribute('href',url);}
}
export function watchRouteLinks(){
  convertRouteLinks(document.body);
  new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes)if(node.nodeType===1)convertRouteLinks(node);})
    .observe(document.body,{childList:true,subtree:true});
}
