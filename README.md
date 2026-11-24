# Como integrar Computação ao Currículo

Site estático navegável com 91 telas, a partir do protótipo CLIC-AVAMEC no Figma. O percurso contém quatro telas de entrada e 19, 19, 18 e 31 telas nos módulos 1 a 4. Sumário, créditos e dois modais complementam o percurso.

## Executar

Requer Node.js 22 ou superior. Não há dependências para instalar.

```sh
npm run dev
```

Abra `http://127.0.0.1:4173`. Para gerar os arquivos de publicação, execute `npm run build`. O resultado fica em `dist/`, com um diretório e um `index.html` por endereço.

## Organização

- `content/curso.json` guarda as telas, os textos, a referência dos nós do Figma, os slides e as dicas.
- `public/app.js` implementa navegação, Sumário, modais, slides, campos e armazenamento local.
- `public/tokens.css` reutiliza os tokens e a Rubik do site CLIC já presente no workspace.
- `public/app.css` adapta os componentes ao navegador e às larguras de celular e desktop.
- `public/course-components.css` reúne a trilha do Sumário, os cartões de grandes compreensões com tamanho fixo e a moldura da animação.
- `public/coloring-animation.js` reproduz as posições e rotações dos 25 quadros de bola e caixa recuperados do Figma, com movimento contínuo e controle das etapas. Os dados originais estão em `content/curso.json`.
- `public/assets/` contém os gráficos do Figma, as fontes e cópias otimizadas das imagens fornecidas pela autora. Os originais ficam preservados em `rsc/` no projeto editorial.
- `REVISAO.md` registra o que ainda precisa de conferência editorial ou visual.

## Comportamento

Cada tela tem endereço próprio. Voltar e avançar no navegador preservam o histórico de leitura. As respostas e a última tela lida ficam somente no armazenamento local, sem login, servidor de aplicação ou rastreadores. Limpar os dados do navegador apaga esses registros. As atividades não bloqueiam o avanço.

Os links dos fóruns e de alguns materiais ainda precisam ser fornecidos. Os botões de cópia funcionam sem esses endereços. Imagens sem arquivo correspondente permanecem como pendências de revisão. A interface não exibe as marcações de texto novo.

## Publicação

O repositório GitHub contém somente esta pasta do site e é privado. O projeto da Vercel usa `npm run build`, com saída em `dist/` e sem framework. Os arquivos `vercel.json` e `package.json` documentam a configuração.

Para desfazer uma versão, restaure o commit desejado e publique novamente. O histórico de deploys da Vercel também permite recuperar uma publicação anterior.

## Fontes e créditos

Referência visual: https://www.figma.com/design/AM7X96pTWPps7viQql0LmP/CLIC-AVAMEC?node-id=5-5.

As fotografias seguem `rsc/referencias.md`, fornecido pela autora. A página `/creditos/` reúne autoria, fontes, licenças e a indicação de conversão para WebP. A Rubik acompanha sua licença OFL em `public/assets/LICENCA.txt`.
