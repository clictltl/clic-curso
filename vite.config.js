import {defineConfig} from 'vite';

// Endereço base de cada modo:
//   npm run dev         → /curso/       (mesmo endereço que o curso terá no site)
//   npm run build:pages → /clic-curso/  (GitHub Pages: https://clictltl.github.io/clic-curso/)
const BASES={development:'/curso/',pages:'/clic-curso/'};

export default defineConfig(({mode})=>({
  root:'src',
  base:BASES[mode]||'/curso/',
  // Arquivos citados por texto (curso.json, JS e CSS com /assets/...): copiados sem transformação.
  publicDir:'public',
  build:{
    outDir:mode==='pages'?'../dist-pages':'../dist',
    emptyOutDir:true,
    // app.js usa await no nível do módulo.
    target:'es2022',
    // O curso.json (~380 KB) sai como arquivo separado, com hash, e não embutido no JS.
    assetsInlineLimit:0
  },
  server:{port:5173,open:'/curso/'},
  plugins:[{
    // No GitHub Pages o curso é só para teste: não deve aparecer no Google.
    name:'clic-curso-noindex',
    transformIndexHtml:html=>mode==='pages'?html.replace('<head>','<head>\n  <meta name="robots" content="noindex, nofollow">'):html
  }]
}));
