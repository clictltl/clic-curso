// Simulação do cabeçalho do site do CLIC, só para avaliação local. Os itens não navegam.
// Não aparece fora de localhost. Para ver a versão sem ele (AVAMEC): ?avamec  Para voltar: ?site
const query=new URLSearchParams(location.search);
if(query.has('avamec'))sessionStorage.setItem('sem-cabecalho-clic','1');
if(query.has('site'))sessionStorage.removeItem('sem-cabecalho-clic');

export const clicHeaderMock=['localhost','127.0.0.1'].includes(location.hostname)&&!sessionStorage.getItem('sem-cabecalho-clic');

if(clicHeaderMock){
  const header=document.createElement('div');
  header.className='clic-mock-header';header.setAttribute('aria-hidden','true');
  header.innerHTML='<div><img src="/assets/logo-clic.svg" alt=""><span class="clic-mock-items"><span>Home</span><span>Sobre o CLIC</span><span>Unidades</span><span>Ferramentas</span><span>Contato</span><span class="clic-mock-enter">Entrar</span><span class="clic-mock-language">Português (BR)</span></span></div>';
  document.body.prepend(header);document.body.classList.add('clic-mock');
}
