# Como integrar Computação ao Currículo (plugin clic-curso)

Curso do CLIC para professores da Educação Básica, publicado em `clic.tltlab.org/curso/` por este plugin de WordPress. Há também uma versão de teste no GitHub Pages: https://clictltl.github.io/clic-curso/.

**Autoria.** Conteúdo, desenho e código original de Fernanda Mascheti, no repositório [femascheti/clic-avamec](https://github.com/femascheti/clic-avamec), trazido para cá com todo o histórico (`git log` mostra os commits dela). As alterações novas devem ser feitas **neste** repositório.

O curso é um site estático em JavaScript puro, sem framework. O build usa o [Vite](https://vite.dev). O WordPress não é necessário para trabalhar no curso.

## Trabalhar no curso (sem WordPress)

Requer Node.js 20.19 ou mais recente (ou 22.12+), exigência do Vite. Na primeira vez, instale as dependências:

```sh
npm install
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Abre o curso em `http://localhost:5173/curso/` e recarrega a página sozinho a cada arquivo salvo. É o comando do dia a dia. |
| `npm run build` | Gera em `dist/` a versão do WordPress (é a pasta que o plugin serve). |
| `npm run build:pages` | Gera em `dist-pages/` a versão do GitHub Pages (endereço base `/clic-curso/`). |
| `npm run preview` | Serve o `dist-pages/` em `http://127.0.0.1:4173/clic-curso/`, como o GitHub Pages serviria. Rode depois do `build:pages` para conferir o resultado antes de publicar. `PORT=4192 npm run preview` muda a porta. |

As anotações e o progresso ficam no `localStorage` do navegador, que é separado por endereço. Por isso, o que você escreve no `dev` não aparece no `preview`.

## Organização

```
src/
  index.html           casca única: cabeçalho do curso, <main>, diálogos e as folhas de estilo
  base.js              endereços: converte caminhos do curso para o endereço publicado (ver abaixo)
  answers.js, answers.css   mural das telas de fórum: envio da resposta e modal (só no WordPress); os textos do mural ficam na constante TEXT
  app.js               roteamento, renderização, menu lateral, Sumário, percurso, balões, modais, anotações
  composition.js       montagem das telas por código (composeScreen) e transições entre telas
  m1-*, m2-*, m3-*, m4-*   um .js e/ou .css por tela ou família de telas
  curso-fim.*          telas finais F-01 e F-02; curso-final.js guarda os textos delas
  mobile-*.css         ajustes de celular por módulo
  tokens.css, app.css, course-components.css, module-layout.css, grouped-screens.css, composition.css   base visual
  content/curso.json   todo o conteúdo do curso
  public/assets/       imagens, fontes e logos, copiados sem transformação (figma-*.svg, fotos WebP, subpastas por assunto)
clic-curso.php         plugin: registra /curso/ e entrega a página (sem o tema do site)
includes/page.php      404, redirecionamentos 301 e montagem da página a partir de dist/index.html
includes/install.php   tabela das respostas do mural (versão em CLIC_CURSO_DB_VERSION)
includes/answers.php   perguntas aceitas, status e acesso à tabela
includes/rest.php      rotas do mural: POST e GET /wp-json/clic/v1/course/answers
includes/admin.php, includes/class-answers-table.php   curadoria no painel (Curso › Respostas)
scripts/routes.mjs      depois do build, cria uma página por endereço, o 404.html e o routes.json
server.mjs             servidor do npm run preview (sem dependências)
vite.config.js         endereço base de cada modo e pasta de saída
.github/workflows/pages.yml   publicação no GitHub Pages
REVISAO.md             registro histórico das primeiras rodadas de revisão (24/11/2026)
```

### Endereços (`src/base.js`)

O `curso.json` e o código usam caminhos **relativos à raiz do curso**: `/modulo-1/abertura/` para telas e `/assets/logo-clic.svg` para arquivos. Eles não mudam conforme o lugar onde o curso é publicado. O `base.js` faz a conversão para o endereço real: `/curso/` no `dev` e `/clic-curso/` no Pages, ambos pela base do Vite. No WordPress, o mesmo build serve o site local (`/meu-site/curso/`) e a produção (`/curso/`), e o PHP informa os endereços em `window.CLIC_CURSO`, com as telas em `/curso/` e os arquivos na pasta `dist/` do plugin:

- `asset('/assets/...')`: use em todo arquivo citado no JavaScript (`src`, `href` de imagens).
- `resolveAssets()`: aplica a mesma troca no conteúdo do `curso.json` logo depois de carregá-lo.
- `toUrl()`, `fromUrl()` e `currentPath()`: convertem os endereços das telas. Links de tela (`<a data-route href="/modulo-1/...">`) podem ser criados com o caminho do curso; o `base.js` converte o `href` quando o link entra na página.
- No CSS e no `index.html`, `/assets/...` funciona direto, porque o Vite já acrescenta a base.

Ao criar uma imagem nova pelo JavaScript, use `asset()`. Sem isso, a imagem funciona no `dev` mas quebra no Pages e no site.

### Build

O `vite build` junta o JavaScript e o CSS em um arquivo cada, com hash no nome; o `curso.json` também sai com hash e compactado (no repositório ele fica formatado, com indentação, para que o diff e o merge mostrem só o que mudou: mantenha assim ao editar). Depois, o `scripts/routes.mjs` grava um `index.html` (a casca, com o `<title>` da tela) para cada `path`, `legacyPath` e endereço de alias, para o código de cada tela e alias (`/m4-06/`), para a raiz e para `/sumario/` e `/creditos/`, além do `404.html`. O GitHub Pages não reescreve endereços, e assim qualquer tela aberta direto responde normalmente. O script falha se um alias apontar para uma tela inexistente.

Ele também grava o `routes.json` (endereço → título e endereço atual), que o WordPress vai usar para responder 404 e redirecionar endereços antigos.

### Conteúdo (`src/content/curso.json`)

- `screens`: as 65 telas, na ordem do percurso (Voltar e Continuar seguem essa ordem). Cada uma tem `code` (por exemplo `M4-06`), `path` (endereço atual), `legacyPath` (endereço antigo, como `/e1/`), `title`, `module` (0 a 4), `figma` (nó de origem, só referência) e `body` (árvore de nós `{tag, props, children}` com o texto e a estrutura do Figma).
- `aliases`: 30 códigos de telas que foram reunidas em outras (por exemplo `M4-19`, hoje parte de `M4-18`). Cada alias tem `code`, `target` (tela de destino) e `paths` (endereços antigos que continuam abrindo a tela de destino). Os códigos de alias também valem na URL (`/m4-19/`) e no campo `screens` de `tips`.
- `summary`: os quatro módulos do Sumário, do menu lateral e do painel "Percurso", com título e os itens `[rótulo, código]`.
- `tips`: balões de definição e de fonte. Cada um tem `term`, `type`, `definition`, `link` opcional e `screens` (códigos de tela canônicos onde o termo recebe o balão).
- `variants`: slides usados por carrosséis e por telas compostas (`SlidesM103Desktop` e assim por diante), lidos por `data-carousel` no corpo da tela ou diretamente pelos módulos `m3-*` e `m4-*`.
- `modals`: conteúdo dos modais de Papert, Freire, Piaget, Engrenagens e Rotinas de pensamento. Os modais do Caramelo e do Novelo são montados em `app.js` e `caramelo-modal.js`.
- `animation`: quadros, faíscas e dimensões da animação de M1-02b (`coloring-animation.js`).
- `understandings`, `axes`, `markers`, `courseTitle`: as cinco grandes compreensões, os três eixos, os ícones das bolotas (laranja atual, verde visto, lilás novo) e o título do curso.

### Como as telas são montadas

`app.js` lê o endereço, encontra a tela (por `path`, `legacyPath`, alias ou código na URL), converte o `body` em elementos (`renderNode`) e entrega o resultado a `composeScreen` em `composition.js`. Essa função escolhe, pelo código da tela, o módulo que reorganiza o corpo (por exemplo `composeM4Passo1` para `M4-06`) ou uma composição própria (abertura, boas-vindas, Sumário de compreensões e outras). Telas sem composição própria mantêm o corpo vindo do JSON. Depois disso, `app.js` acrescenta o menu lateral, a navegação Voltar e Continuar, os campos de anotação, os balões de `tips` e os destaques.

As telas-passo do Módulo 4 e as telas finais usam `mountStepScreen` (`m4-passo1.js`): partes com `data-part`, submenu à direita e Continuar e Voltar que avançam as partes antes de mudar de tela.

### Dados no navegador

Tudo fica em `localStorage`, com o prefixo `clic-curso:`: `vistas` (códigos das telas vistas), `ultima` (última tela), `nota:<ID>` (anotações), `caramelo-atividade` e `mural-enviada:<pergunta>`. O menu lateral recolhido e a volta à M4 ficam em `sessionStorage` (`clic-curso:rail-collapsed` e `clic-curso:m4-voltou`). Até 08/12/2026 o prefixo era `clic-avamec:`.

**IDs das caixas de texto.** Cada caixa de texto do `curso.json` tem um `data-note` permanente, que é a chave da anotação no navegador: `m1-reflection` a `m4-reflection` nas reflexões e `m1-mural:answer` a `m4-mural:answer` nas telas de fórum (na M3-18, `m3-mural:grade`, `m3-mural:skills` e `m3-mural:artifact`). O ID não depende do código nem da posição da tela: dá para renumerar telas e mudar caixas de lugar sem perder as anotações de ninguém. Uma caixa nova precisa de um ID novo; nunca reaproveite nem renomeie um ID que já esteja no ar. Não há login, servidor de aplicação nem rastreadores. As atividades não bloqueiam o avanço.

## Publicação

### GitHub Pages (teste)

A cada push no `main`, a Action `.github/workflows/pages.yml` gera o `dist-pages/` e publica em https://clictltl.github.io/clic-curso/. Ela também pode ser rodada à mão, na aba Actions ("Run workflow"). A versão do Pages tem `noindex`, para não aparecer nos buscadores.

O Pages só funciona com o repositório **público**. Para ligar, use Settings → Pages → Source: "GitHub Actions". Se o repositório voltar a ser privado, a Action é pulada (aparece como "skipped") sem dar erro.

### Site do CLIC (WordPress)

O plugin serve o curso em `/curso/` como uma página independente do tema, sem o cabeçalho, o rodapé e o `wp_head` do site, porque o curso tem cabeçalho próprio. A página é a mesma para quem está logado e para quem não está. O `includes/page.php`:

- lê o `dist/routes.json`: endereços antigos, aliases, códigos de tela e a raiz `/curso/` levam ao endereço atual com 301; endereços desconhecidos recebem 404 (com `noindex`), e o curso mostra "Página não encontrada";
- entrega o `dist/index.html` com o `<title>` e o `rel=canonical` da tela, e os cabeçalhos `X-Content-Type-Options: nosniff` e `Referrer-Policy: strict-origin-when-cross-origin`.

### Mural das telas de fórum

Nas telas de fórum (hoje M1-14, M2-17, M3-18 e M4-25-F), além de salvar a anotação no navegador, quem faz o curso pode enviar a resposta para o mural e ver as respostas já publicadas, num modal. O botão "Enviar para o mural" abre uma confirmação com a resposta e as regras do envio; "Enviar e ver mural" envia e mostra o mural no mesmo modal.

- **Envio sem identificação:** o plugin grava só a pergunta, o texto e a data (sem hora). Não grava usuário, IP nem identificador do navegador. Cada envio é uma resposta nova; quem enviou não pode apagar nem editar. O navegador guarda só um hash do texto enviado, para o botão mostrar "Enviada" até o texto mudar.
- **Proteção:** campo escondido contra robôs e limite de 60 envios por hora para cada endereço de rede. O limite é contado num transient com o hash do IP, que expira em uma hora. Cada campo aceita até 2.000 caracteres.
- **Curadoria:** no painel, em Curso › Respostas, só para administradores. Cada resposta é **nova**, **selecionada** (aparece no mural) ou **não selecionada** (fica guardada fora do mural). Dá para editar o texto (o original não fica guardado) e remover de vez.
- **Mural:** mostra só as selecionadas da tela, das mais novas para as mais antigas, com mês e ano.
- **Fora do WordPress:** no GitHub Pages e no `npm run dev`, as telas de fórum ficam sem o envio e sem o mural, porque não há o `window.CLIC_CURSO.answersApi`.
- **Perguntas e campos:** o `answers.js` lê a pergunta e o campo do `data-note` das caixas (`m3-mural:grade` = pergunta `m3-mural`, campo `grade`). O servidor só aceita o que está em `includes/answers.php` (`clic_curso_questions`): uma pergunta nova de mural precisa entrar nos dois lugares. As respostas gravadas ficam ligadas a esse ID, não ao código da tela.

A tabela (`{prefixo}clic_course_answers`) é criada na ativação ou na primeira requisição depois da publicação. Ao alterá-la, suba `CLIC_CURSO_DB_VERSION` em `includes/install.php`.

Para publicar:

1. `npm run build`.
2. Enviar para `wp-content/plugins/clic-curso/`: `clic-curso.php`, `includes/` e `dist/`, além de `LICENSE` e `LICENSE-CONTEUDO.md`. Não enviar `src/`, `node_modules/`, `scripts/` nem `dist-pages/`. Dentro de `dist/`, envie primeiro `assets/` e por último `index.html` e `routes.json`.
3. Na primeira vez, ativar o plugin no painel. A ativação registra o endereço `/curso/`.
4. Limpar o cache do LiteSpeed, que guarda as páginas do curso para visitantes.
5. Os arquivos antigos de `dist/assets/` (com outro hash no nome) não são apagados pelo envio. Apague-os à mão logo depois de limpar o cache. Quem estiver com o curso aberto nesse momento pode ver "Não foi possível carregar o curso" e resolve recarregando a página.

## Repositório original

O repositório da Fernanda está configurado como `upstream`. Para trazer algo que ainda tenha sido feito lá:

```sh
git fetch upstream
git merge upstream/main
```

O git reconhece que `public/` passou a ser `src/` (e `src/public/assets/`) e `content/` passou a ser `src/content/`. Mudanças de conteúdo costumam entrar sem conflito; mudanças nos endereços de `app.js` podem conflitar com o `base.js`. Diferenças em relação ao repositório original: o build passou a usar o Vite (`build.mjs` e `vercel.json` saíram), e a simulação do cabeçalho do site (`clic-header-mock.*`, modo `?avamec`) saiu, porque o curso terá o próprio cabeçalho também no site.

## Fontes e créditos

Referência visual: https://www.figma.com/design/AM7X96pTWPps7viQql0LmP/CLIC-AVAMEC?node-id=5-5.

As fotografias seguem `rsc/referencias.md`, fornecido pela autora. A página `/creditos/` reúne autoria, fontes, licenças e a indicação de conversão para WebP. A Rubik acompanha sua licença OFL em `src/public/assets/LICENCA.txt`; os ícones adaptados têm aviso em `src/public/assets/composicao/LICENCAS-ICONES.txt`. Os links externos do curso apontam para `clic.tltlab.org`, `tltlab.org` e `www.tc.columbia.edu`, além das fontes das fotos (Unsplash, Wikimedia Commons, Creative Commons) e do vídeo citado em M2-11. Todos abrem em nova aba, com `rel="noopener noreferrer"`.
