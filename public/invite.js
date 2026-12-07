// Convite ao clique: um anel suave pulsa nos controles que a pessoa ainda não abriu.
// Cada anel some no primeiro clique no seu controle. Com "reduzir movimento", fica parado.
const TARGETS=[
  ['.hist-dot','.hist-mark'],
  ['.m4w-pill','.m4w-pill'],
  ['.m3b-dot','.m3b-mark'],
  ['.m3s-ring','.m3s-item'],
  ['.reader-tab','.reader-tab'],
  ['.understanding-toggle','.understanding-toggle'],
  ['.banking-toggle','.banking-toggle'],
  ['.coloring-tab','.coloring-tab'],
  ['.m4p3-tab','.m4p3-tab'],
  ['.m4p4-card-editar','.m4p4-card-editar'],
  ['.m2o-gears-card','.m2o-gears']
];
export function markInvites(root){
  let order=0;
  for(const [selector,owner] of TARGETS){
    for(const node of root.querySelectorAll(selector)){
      const button=node.closest(owner)||node;
      if(button.getAttribute('aria-pressed')==='true'||button.getAttribute('aria-expanded')==='true'||button.getAttribute('aria-selected')==='true')continue;
      node.dataset.invite='';
      node.style.setProperty('--invite-delay',`${(order++%6)*.25}s`);
      const clear=()=>{delete node.dataset.invite;};
      button.addEventListener('click',clear,{once:true});
    }
  }
}
