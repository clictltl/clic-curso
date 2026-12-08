// Mural das telas de fórum: envio anônimo da resposta e modal com as respostas selecionadas pela
// curadoria (plugin clic-curso: includes/rest.php e includes/admin.php).
//
// Só funciona com o WordPress, que informa o endereço da rota em window.CLIC_CURSO.answersApi.
// No GitHub Pages e no npm run dev não há essa chave: as telas ficam como antes, só com a anotação local.
//
// A resposta enviada não leva nada além do texto: nem conta, nem identificador do navegador.
// O navegador guarda só uma marca (hash) do texto enviado, para o botão mostrar "Enviada" até o texto mudar.
import {t,LOCALE} from './i18n.js';

const API=typeof window!=='undefined'?window.CLIC_CURSO?.answersApi:null;
export const MAX_CHARS=2000;

// Telas que aceitam envio e os campos de cada uma, na ordem das caixas de texto da tela.
// Os mesmos códigos e nomes estão em includes/answers.php (clic_curso_questions).
export const QUESTIONS={'M1-14':['answer'],'M2-17':['answer'],'M3-18':['grade','skills','artifact'],'M4-25-F':['answer']};

const el=(tag,props={},...children)=>{const n=document.createElement(tag);for(const[k,v]of Object.entries(props)){if(k==='class')n.className=v;else n.setAttribute(k,String(v));}n.append(...children.filter(c=>c!=null));return n;};

// Hash curto (não criptográfico) para reconhecer o texto já enviado sem guardar uma segunda cópia dele.
function signature(answer){let h=5381;const s=JSON.stringify(answer);for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36);}

/**
 * Acrescenta ao cartão de fórum o aviso, o botão "Enviar para o mural" e o "Ver mural".
 * helpers: {notify, readStore, saveStore} do app.js.
 */
export function attachAnswers(container,code,{notify,readStore,saveStore}){
  const fieldNames=QUESTIONS[code];
  const card=container.querySelector('.forum-card');
  if(!API||!fieldNames||!card||card.querySelector('.answers-actions'))return;
  const fields=[...card.querySelectorAll('textarea')];
  const copy=card.querySelector('[data-copy]');
  if(fields.length!==fieldNames.length||!copy)return;

  const noticeId=`answers-notice-${code}`;
  const notice=el('p',{class:'note-info answers-notice',id:noticeId},t('course.answers.notice'));
  (card.querySelector('.note-info')||fields.at(-1)).after(notice);

  // Armadilha para robôs: campo fora da tela, que gente não vê nem alcança pelo teclado.
  const trap=el('input',{type:'text',name:'website',tabindex:'-1',autocomplete:'off'});
  const trapBox=el('label',{class:'answers-trap','aria-hidden':'true'},t('course.answers.trap'),trap);

  const send=el('button',{type:'button',class:'answers-send','aria-describedby':noticeId},t('course.answers.send'));
  const open=el('button',{type:'button',class:'secondary answers-open','aria-haspopup':'dialog','aria-controls':'modal'},t('course.mural.open'));
  open.addEventListener('click',()=>document.dispatchEvent(new CustomEvent('clic:open-modal',{detail:{key:'mural',trigger:open}})));

  const actions=el('div',{class:'answers-actions'},open);
  copy.replaceWith(actions);
  actions.append(copy,send,trapBox);

  const storeKey=`mural-enviada:${code}`;
  const current=()=>Object.fromEntries(fieldNames.map((name,i)=>[name,fields[i].value.trim()]));
  let sending=false;
  const refresh=()=>{
    if(sending)return;
    const sent=readStore(storeKey,null)===signature(current());
    send.textContent=sent?t('course.answers.sentButton'):t('course.answers.send');
    send.disabled=sent;
  };
  for(const field of fields)field.addEventListener('input',refresh);
  refresh();

  send.addEventListener('click',async()=>{
    const answer=current();
    if(!Object.values(answer).some(Boolean)){notify(t('course.answers.empty'));fields[0].focus();return;}
    const long=fields.find((f,i)=>answer[fieldNames[i]].length>MAX_CHARS);
    if(long){notify(t('course.answers.tooLong',{max:MAX_CHARS}));long.focus();return;}
    sending=true;send.disabled=true;send.setAttribute('aria-busy','true');send.textContent=t('course.answers.sending');
    let status=0;
    try{
      const response=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',body:JSON.stringify({question:code,answer,website:trap.value})});
      status=response.status;
    }catch{status=0;}
    sending=false;send.removeAttribute('aria-busy');
    if(status===201){saveStore(storeKey,signature(answer));notify(t('course.answers.sent'));}
    else notify(t(status===429?'course.answers.rateLimited':'course.answers.error'));
    refresh();
    if(send.disabled)open.focus({preventScroll:true});
  });
}

// 'dez/2026'. O servidor manda só ano e mês ('2026-12').
function formatMonth(value){
  const [year,month]=String(value).split('-').map(Number);
  if(!year||!month)return '';
  const name=new Intl.DateTimeFormat(LOCALE,{month:'short'}).format(new Date(year,month-1,1)).replace('.','');
  return `${name}/${year}`;
}

function renderItem(answer,fieldNames){
  const filled=fieldNames.filter(name=>answer[name]);
  const body=fieldNames.length===1
    ?el('p',{class:'mural-text'},answer[fieldNames[0]]||'')
    :el('dl',{class:'mural-fields'},...filled.flatMap(name=>[el('dt',{},t('course.answers.fields.'+name)),el('dd',{},answer[name])]));
  return body;
}

/** Conteúdo do modal do mural (chamado pelo openModal do app.js, com o modal já limpo). */
export function renderMural(target,code){
  const fieldNames=QUESTIONS[code];
  if(!API||!fieldNames)return;
  const list=el('ul',{class:'mural-list'});
  const status=el('p',{class:'mural-status',role:'status'});
  const more=el('button',{type:'button',class:'secondary mural-more',hidden:''},t('course.mural.more'));
  target.append(el('p',{class:'mural-intro'},t('course.mural.intro')),status,list,more);
  let page=0,loading=false;

  async function load(){
    if(loading)return;loading=true;
    more.hidden=true;status.replaceChildren(t('course.mural.loading'));
    try{
      const response=await fetch(`${API}?question=${encodeURIComponent(code)}&page=${page+1}`,{credentials:'omit'});
      if(!response.ok)throw Error(response.status);
      const data=await response.json();
      page+=1;
      const items=data.items.map(item=>el('li',{class:'mural-item',tabindex:'-1'},renderItem(item.answer,fieldNames),el('p',{class:'mural-date'},formatMonth(item.month))));
      list.append(...items);
      status.replaceChildren(list.children.length?'':t('course.mural.empty'));
      more.hidden=page>=data.pages;
      // Depois de "Carregar mais", o foco vai para a primeira resposta nova.
      if(page>1&&items[0])items[0].focus();
    }catch{
      const retry=el('button',{type:'button',class:'secondary mural-retry'},t('course.mural.retry'));
      retry.addEventListener('click',()=>{retry.remove();load();});
      status.replaceChildren(t('course.mural.error'),' ',retry);
      more.hidden=true;
    }finally{loading=false;}
  }
  more.addEventListener('click',load);
  load();
}
