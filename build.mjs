import {cp, mkdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const data=JSON.parse(await readFile(path.join(root,'content/curso.json'),'utf8'));
await mkdir(path.join(root,'dist'),{recursive:true});
await cp(path.join(root,'public'),path.join(root,'dist'),{recursive:true});
await cp(path.join(root,'content/curso.json'),path.join(root,'dist/curso.json'));
const shell=await readFile(path.join(root,'public/index.html'),'utf8');
for(const screen of [...data.screens,{path:'/sumario/',title:'Sumário'},{path:'/creditos/',title:'Créditos das imagens'}]){
  const folder=path.join(root,'dist',screen.path);
  await mkdir(folder,{recursive:true});
  const title=(screen.code==='E1'?data.courseTitle:screen.title).replaceAll('&','&amp;').replaceAll('<','&lt;');
  await writeFile(path.join(folder,'index.html'),shell.replace(/<title>.*?<\/title>/,`<title>${title} | CLIC</title>`));
}
await writeFile(path.join(root,'dist/404.html'),shell);
console.log(`${data.screens.length} telas, Sumário e créditos exportados para dist/.`);
