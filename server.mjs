// Serve um build do curso como o GitHub Pages serviria. Sem dependências.
//
//   node server.mjs <pasta do build> <base>
//   ex.: node server.mjs dist-pages /clic-curso/   (é o que o npm run preview faz)
//
// Endereços fora da base vão para a base; endereços desconhecidos respondem 404 com o 404.html.
// PORT=4192 npm run preview muda a porta.
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const [dirArg='dist-pages',baseArg='/clic-curso/']=process.argv.slice(2);
const base=baseArg.endsWith('/')?baseArg:baseArg+'/';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),dirArg);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.gif':'image/gif','.ttf':'font/ttf','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'};

try{await stat(path.join(root,'index.html'));}
catch{console.error(`Não há build em ${dirArg}/. Rode antes: npm run build:pages`);process.exit(1);}

const send=async(res,status,file)=>{
  const body=await readFile(file);
  res.writeHead(status,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});
  res.end(body);
};

const server=createServer(async(req,res)=>{
  try{
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(!pathname.startsWith(base)){res.writeHead(302,{Location:base});res.end();return;}
    let file=path.resolve(root,'.'+pathname.slice(base.length-1));
    if(!file.startsWith(root+path.sep)&&file!==root){res.writeHead(403);res.end();return;}
    try{if((await stat(file)).isDirectory())file=path.join(file,'index.html');await stat(file);}
    catch{await send(res,404,path.join(root,'404.html'));return;}
    await send(res,200,file);
  }catch{res.writeHead(500);res.end('Não foi possível abrir esta página.');}
});
server.listen(Number(process.env.PORT||4173),'127.0.0.1',()=>console.log(`Local: http://127.0.0.1:${server.address().port}${base}`));
