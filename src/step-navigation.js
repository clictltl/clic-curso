// Telas com partes internas: Continuar e Voltar (e as setas do teclado) percorrem as partes antes de
// mudar de tela. A tela expõe no elemento raiz: goPart(n), partIndex() e partCount.
//
//   holdStepNavigation('.m4p1');                                   raiz procurada pelo seletor
//   holdStepNavigation('.m3-anatomy-screen',{when:()=>wide()});    só quando a condição vale
//
// Os ouvintes ficam no document, na fase de captura, para agir antes do roteador do app.js.
// Registre uma vez, no carregamento do módulo; a ordem de registro importa (quem vem antes pode
// interromper os seguintes com stopImmediatePropagation).
export function holdStepNavigation(selector,{when=()=>true}={}){
  const handler=event=>{
    if(!when())return;
    const root=document.querySelector(selector);
    if(!root||!root.goPart)return;
    const plain=!(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey);
    let direction=0;
    if(event.type==='click'&&plain&&event.button===0){
      if(event.target.closest('.page-nav>a:last-child'))direction=1;
      else if(event.target.closest('.page-nav>a:first-child'))direction=-1;
    }else if(event.type==='keydown'&&plain&&!event.target.closest('input,textarea,button,a,summary,dialog')){
      if(event.key==='ArrowRight')direction=1;else if(event.key==='ArrowLeft')direction=-1;
    }
    if(!direction)return;
    const at=root.partIndex();
    if((direction>0&&at>=root.partCount-1)||(direction<0&&at<=0))return;
    event.preventDefault();
    event.stopImmediatePropagation();
    root.goPart(at+direction);
  };
  if(typeof document!=='undefined'){
    document.addEventListener('click',handler,true);
    document.addEventListener('keydown',handler,true);
  }
}
