// Mural das telas de fórum: envio anônimo da resposta e modal com as respostas selecionadas pela
// curadoria (plugin clic-curso: includes/rest.php e includes/admin.php).
//
// Só funciona com o WordPress, que informa o endereço da rota em window.CLIC_CURSO.answersApi.
// No GitHub Pages e no npm run dev não há essa chave: as telas ficam como antes, só com a anotação local.
//
// A resposta enviada não leva nada além do texto: nem conta, nem identificador do navegador.
// O navegador guarda só uma marca (hash) do texto enviado, para o botão mostrar "Enviada" até o texto mudar.

// Textos de interface do mural. O curso só existe em português (sem i18n); ficam aqui juntos para revisão.
const TEXT={
  notice:'Enviar para o mural é opcional. A resposta vai sem o seu nome e só aparece no mural depois de passar pela equipe do curso, que pode editar o texto. Não escreva nomes de pessoas nem de escolas. Depois de enviada, a resposta não pode ser apagada nem alterada por você.',
  send:'Enviar para o mural',
  sending:'Enviando…',
  sentButton:'Enviada',
  sent:'Resposta enviada. Ela aparece no mural depois de passar pela equipe do curso.',
  empty:'Escreva sua resposta antes de enviar.',
  tooLong:'Cada campo aceita até {max} caracteres. Encurte a resposta para enviar.',
  rateLimited:'Muitos envios a partir desta rede. Tente de novo mais tarde.',
  error:'Não foi possível enviar agora. Verifique a conexão e tente de novo.',
  trap:'Deixe este campo em branco',
  fieldGrade:'Ano escolar',
  fieldSkills:'Habilidades',
  fieldArtifact:'Artefato',
  muralOpen:'Ver mural',
  muralTitle:'Mural de respostas',
  muralIntro:'Respostas de outros participantes do curso, publicadas sem identificação depois de passar pela equipe do curso.',
  muralLoading:'Carregando respostas…',
  muralEmpty:'Ainda não há respostas no mural desta pergunta.',
  muralError:'Não foi possível carregar o mural.',
  muralRetry:'Tentar de novo',
  muralMore:'Carregar mais'
};
export const MURAL_TITLE=TEXT.muralTitle;

const API=typeof window!=='undefined'?window.CLIC_CURSO?.answersApi:null;
export const MAX_CHARS=2000;

// A pergunta e os campos vêm do data-note das caixas no curso.json: "m3-mural:grade" = pergunta m3-mural,
// campo grade. São IDs permanentes, que não dependem do código nem da posição da tela. O servidor só aceita
// as perguntas e os campos listados em includes/answers.php (clic_curso_questions): os dois precisam bater.
const NOTE_PATTERN=/^([a-z0-9-]+-mural):([a-z]+)$/;
function readQuestion(fields){
  const parts=fields.map(f=>NOTE_PATTERN.exec(f.dataset.note||''));
  if(!parts.length||parts.some(m=>!m||m[1]!==parts[0][1]))return null;
  return {question:parts[0][1],fieldNames:parts.map(m=>m[2])};
}
// Pergunta da tela aberta, usada pelo modal do mural.
let shown=null;

const el=(tag,props={},...children)=>{const n=document.createElement(tag);for(const[k,v]of Object.entries(props)){if(k==='class')n.className=v;else n.setAttribute(k,String(v));}n.append(...children.filter(c=>c!=null));return n;};

// Hash curto (não criptográfico) para reconhecer o texto já enviado sem guardar uma segunda cópia dele.
function signature(answer){let h=5381;const s=JSON.stringify(answer);for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36);}

/**
 * Acrescenta ao cartão de fórum o aviso, o botão "Enviar para o mural" e o "Ver mural".
 * helpers: {notify, readStore, saveStore} do app.js.
 */
export function attachAnswers(container,{notify,readStore,saveStore}){
  shown=null;
  const card=container.querySelector('.forum-card');
  if(!API||!card||card.querySelector('.answers-actions'))return;
  const fields=[...card.querySelectorAll('textarea')];
  const copy=card.querySelector('[data-copy]');
  const found=readQuestion(fields);
  if(!found||!copy)return;
  shown=found;
  const {question,fieldNames}=found;

  const noticeId=`answers-notice-${question}`;
  const notice=el('p',{class:'note-info answers-notice',id:noticeId},TEXT.notice);
  (card.querySelector('.note-info')||fields.at(-1)).after(notice);

  // Armadilha para robôs: campo fora da tela, que gente não vê nem alcança pelo teclado.
  const trap=el('input',{type:'text',name:'website',tabindex:'-1',autocomplete:'off'});
  const trapBox=el('label',{class:'answers-trap','aria-hidden':'true'},TEXT.trap,trap);

  const send=el('button',{type:'button',class:'answers-send','aria-describedby':noticeId},TEXT.send);
  const open=el('button',{type:'button',class:'secondary answers-open','aria-haspopup':'dialog','aria-controls':'modal'},TEXT.muralOpen);
  open.addEventListener('click',()=>document.dispatchEvent(new CustomEvent('clic:open-modal',{detail:{key:'mural',trigger:open}})));

  const actions=el('div',{class:'answers-actions'},open);
  copy.replaceWith(actions);
  actions.append(copy,send,trapBox);

  const storeKey=`mural-enviada:${question}`;
  const current=()=>Object.fromEntries(fieldNames.map((name,i)=>[name,fields[i].value.trim()]));
  let sending=false;
  const refresh=()=>{
    if(sending)return;
    const sent=readStore(storeKey,null)===signature(current());
    send.textContent=sent?TEXT.sentButton:TEXT.send;
    send.disabled=sent;
  };
  for(const field of fields)field.addEventListener('input',refresh);
  refresh();

  send.addEventListener('click',async()=>{
    const answer=current();
    if(!Object.values(answer).some(Boolean)){notify(TEXT.empty);fields[0].focus();return;}
    const long=fields.find((f,i)=>answer[fieldNames[i]].length>MAX_CHARS);
    if(long){notify(TEXT.tooLong.replace('{max}',MAX_CHARS));long.focus();return;}
    sending=true;send.disabled=true;send.setAttribute('aria-busy','true');send.textContent=TEXT.sending;
    let status=0;
    try{
      const response=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',body:JSON.stringify({question,answer,website:trap.value})});
      status=response.status;
    }catch{status=0;}
    sending=false;send.removeAttribute('aria-busy');
    if(status===201){saveStore(storeKey,signature(answer));notify(TEXT.sent);}
    else notify(status===429?TEXT.rateLimited:TEXT.error);
    refresh();
    if(send.disabled)open.focus({preventScroll:true});
  });
}

// 'dez/2026'. O servidor manda só ano e mês ('2026-12').
function formatMonth(value){
  const [year,month]=String(value).split('-').map(Number);
  if(!year||!month)return '';
  const name=new Intl.DateTimeFormat('pt-BR',{month:'short'}).format(new Date(year,month-1,1)).replace('.','');
  return `${name}/${year}`;
}

function renderItem(answer,fieldNames){
  const filled=fieldNames.filter(name=>answer[name]);
  const body=fieldNames.length===1
    ?el('p',{class:'mural-text'},answer[fieldNames[0]]||'')
    :el('dl',{class:'mural-fields'},...filled.flatMap(name=>[el('dt',{},TEXT['field'+name[0].toUpperCase()+name.slice(1)]),el('dd',{},answer[name])]));
  return body;
}

/** Conteúdo do modal do mural (chamado pelo openModal do app.js, com o modal já limpo). */
export function renderMural(target){
  if(!API||!shown)return;
  const {question,fieldNames}=shown;
  const list=el('ul',{class:'mural-list'});
  const status=el('p',{class:'mural-status',role:'status'});
  const more=el('button',{type:'button',class:'secondary mural-more',hidden:''},TEXT.muralMore);
  target.append(el('p',{class:'mural-intro'},TEXT.muralIntro),status,list,more);
  let page=0,loading=false;

  async function load(){
    if(loading)return;loading=true;
    more.hidden=true;status.replaceChildren(TEXT.muralLoading);
    try{
      const response=await fetch(`${API}?question=${encodeURIComponent(question)}&page=${page+1}`,{credentials:'omit'});
      if(!response.ok)throw Error(response.status);
      const data=await response.json();
      page+=1;
      const items=data.items.map(item=>el('li',{class:'mural-item',tabindex:'-1'},renderItem(item.answer,fieldNames),el('p',{class:'mural-date'},formatMonth(item.month))));
      list.append(...items);
      status.replaceChildren(list.children.length?'':TEXT.muralEmpty);
      more.hidden=page>=data.pages;
      // Depois de "Carregar mais", o foco vai para a primeira resposta nova.
      if(page>1&&items[0])items[0].focus();
    }catch{
      const retry=el('button',{type:'button',class:'secondary mural-retry'},TEXT.muralRetry);
      retry.addEventListener('click',()=>{retry.remove();load();});
      status.replaceChildren(TEXT.muralError,' ',retry);
      more.hidden=true;
    }finally{loading=false;}
  }
  more.addEventListener('click',load);
  load();
}
