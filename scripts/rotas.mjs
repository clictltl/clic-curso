// Depois do vite build: cria uma página por endereço do curso e o mapa de rotas.
//
//   node scripts/rotas.mjs <pasta do build> [--sem-paginas]
//   ex.: node scripts/rotas.mjs dist-pages
//        node scripts/rotas.mjs dist --sem-paginas   (WordPress: só o rotas.json; o PHP serve as telas)
//
// - <pasta>/<rota>/index.html: cópia da casca (index.html do build) com o <title> da tela, para cada
//   path, legacyPath e alias, para o código de cada tela e de cada alias (/m4-06/, /m3-10/), que o
//   app.js também aceita, além de /sumario/ e /creditos/. Servidores sem reescrita de endereço
//   (GitHub Pages, npm run preview) respondem 200 em qualquer tela; o app.js leva os endereços antigos
//   ao endereço atual.
// - <pasta>/404.html: a mesma casca, para endereços desconhecidos (o curso mostra "Página não encontrada").
// - <pasta>/rotas.json: { "/caminho/": { "title": "...", "canonical": "/caminho-atual/" } }, com caminhos
//   lógicos (sem a base). Será usado pelo WordPress para responder 404 e redirecionar endereços antigos.
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const [outArg,...flags]=process.argv.slice(2);
const withPages=!flags.includes('--sem-paginas');
if(!outArg){console.error('Uso: node scripts/rotas.mjs <pasta do build>');process.exit(1);}
const out=path.resolve(root,outArg);

const data=JSON.parse(await readFile(path.join(root,'src/content/curso.json'),'utf8'));
const shell=await readFile(path.join(out,'index.html'),'utf8');

const plain=node=>typeof node==='object'&&node?(node.tag==='br'?' ':node.children.map(plain).join('')):String(node??'');
const walk=node=>node&&typeof node==='object'?[node,...node.children.flatMap(walk)]:[];
const pageTitle=screen=>screen.code==='E1'?data.courseTitle:
  plain((screen.body||[]).flatMap(walk).find(node=>node.tag==='h1')).replace(/\s+/g,' ').trim()||screen.title;
const escape=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;');

const routes={};
const add=(route,title,canonical)=>{
  if(routes[route]&&routes[route].canonical!==canonical)throw Error(`Endereço repetido com destinos diferentes: ${route}`);
  routes[route]={title,canonical};
};
for(const screen of data.screens){
  const title=pageTitle(screen);
  add(screen.path,title,screen.path);
  if(screen.legacyPath&&screen.legacyPath!==screen.path)add(screen.legacyPath,title,screen.path);
}
for(const alias of data.aliases||[]){
  const target=data.screens.find(screen=>screen.code===alias.target);
  if(!target)throw Error('Destino de alias ausente: '+alias.target);
  for(const aliasPath of alias.paths)add(aliasPath,pageTitle(target),target.path);
}
// Código da tela ou do alias no endereço (/m4-06/): o app.js aceita; só entra se não houver outro endereço igual.
const byCode=code=>`/${code.toLowerCase()}/`;
for(const screen of data.screens)if(!routes[byCode(screen.code)])add(byCode(screen.code),pageTitle(screen),screen.path);
for(const alias of data.aliases||[]){
  const target=data.screens.find(screen=>screen.code===alias.target);
  if(!routes[byCode(alias.code)])add(byCode(alias.code),pageTitle(target),target.path);
}
// A raiz do curso abre a primeira tela.
const first=data.screens[0];
add('/',pageTitle(first),first.path);
add('/sumario/','Sumário','/sumario/');
add('/creditos/','Créditos das imagens','/creditos/');

if(withPages)for(const [route,{title}] of Object.entries(routes)){
  const folder=path.join(out,route);
  await mkdir(folder,{recursive:true});
  // Função no replace: um título com $& ou $' não vira padrão especial.
  await writeFile(path.join(folder,'index.html'),shell.replace(/<title>.*?<\/title>/s,()=>`<title>${escape(title)} | CLIC</title>`));
}
if(withPages)await writeFile(path.join(out,'404.html'),shell);
await writeFile(path.join(out,'rotas.json'),JSON.stringify(routes,null,1));
console.log(`${Object.keys(routes).length} endereços (${data.screens.length} telas) gravados em ${outArg}/${withPages?'':'rotas.json'}.`);
