import {cp, mkdir, readFile, rm, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const data=JSON.parse(await readFile(path.join(root,'content/curso.json'),'utf8'));
// Limpa dist/ antes de copiar, para não sobrarem arquivos de builds antigos.
await rm(path.join(root,'dist'),{recursive:true,force:true});
await mkdir(path.join(root,'dist'),{recursive:true});
await cp(path.join(root,'public'),path.join(root,'dist'),{recursive:true});
await cp(path.join(root,'content/curso.json'),path.join(root,'dist/curso.json'));
const shell=await readFile(path.join(root,'public/index.html'),'utf8');
const plain=node=>typeof node==='object'&&node?(node.tag==='br'?' ':node.children.map(plain).join('')):String(node??'');
const walk=node=>node&&typeof node==='object'?[node,...node.children.flatMap(walk)]:[];
const pageTitle=screen=>screen.code==='E1'?data.courseTitle:
  plain((screen.body||[]).flatMap(walk).find(node=>node.tag==='h1')).replace(/\s+/g,' ').trim()||screen.title;
for(const screen of [...data.screens,{path:'/sumario/',title:'Sumário'},{path:'/creditos/',title:'Créditos das imagens'}]){
  const folder=path.join(root,'dist',screen.path);
  await mkdir(folder,{recursive:true});
  const title=pageTitle(screen).replaceAll('&','&amp;').replaceAll('<','&lt;');
  await writeFile(path.join(folder,'index.html'),shell.replace(/<title>.*?<\/title>/,`<title>${title} | CLIC</title>`));
  if(screen.legacyPath&&screen.legacyPath!==screen.path){
    const legacyFolder=path.join(root,'dist',screen.legacyPath);
    await mkdir(legacyFolder,{recursive:true});
    await writeFile(path.join(legacyFolder,'index.html'),shell.replace(/<title>.*?<\/title>/,`<title>${title} | CLIC</title>`));
  }
}
for(const alias of data.aliases||[]){
  const target=data.screens.find(screen=>screen.code===alias.target);
  if(!target)throw Error('Destino de alias ausente: '+alias.target);
  for(const aliasPath of alias.paths){const folder=path.join(root,'dist',aliasPath);await mkdir(folder,{recursive:true});await writeFile(path.join(folder,'index.html'),shell);}
}
await writeFile(path.join(root,'dist/404.html'),shell);
console.log(`${data.screens.length} telas, Sumário e créditos exportados para dist/.`);
