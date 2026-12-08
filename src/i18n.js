// Textos de interface do curso que passam por tradução. O curso só existe em português; os textos
// antigos ainda estão no código e no curso.json, mas os novos entram aqui, para uma tradução futura.
//   t('course.mural.title')               → texto
//   t('course.answers.tooLong',{max:2000}) → troca {max} pelo valor
const PT_BR={
  'course.answers.notice':'Enviar para o mural é opcional. A resposta vai sem o seu nome e só aparece no mural depois de passar pela equipe do curso, que pode editar o texto. Não escreva nomes de pessoas nem de escolas. Depois de enviada, a resposta não pode ser apagada nem alterada por você.',
  'course.answers.send':'Enviar para o mural',
  'course.answers.sending':'Enviando…',
  'course.answers.sentButton':'Enviada',
  'course.answers.sent':'Resposta enviada. Ela aparece no mural depois de passar pela equipe do curso.',
  'course.answers.empty':'Escreva sua resposta antes de enviar.',
  'course.answers.tooLong':'Cada campo aceita até {max} caracteres. Encurte a resposta para enviar.',
  'course.answers.rateLimited':'Muitos envios a partir desta rede. Tente de novo mais tarde.',
  'course.answers.error':'Não foi possível enviar agora. Verifique a conexão e tente de novo.',
  'course.answers.trap':'Deixe este campo em branco',
  'course.answers.fields.grade':'Ano escolar',
  'course.answers.fields.skills':'Habilidades',
  'course.answers.fields.artifact':'Artefato',
  'course.mural.open':'Ver mural',
  'course.mural.title':'Mural de respostas',
  'course.mural.intro':'Respostas de outros participantes do curso, publicadas sem identificação depois de passar pela equipe do curso.',
  'course.mural.loading':'Carregando respostas…',
  'course.mural.empty':'Ainda não há respostas no mural desta pergunta.',
  'course.mural.error':'Não foi possível carregar o mural.',
  'course.mural.retry':'Tentar de novo',
  'course.mural.more':'Carregar mais',
  'course.notes.copied':'Anotação salva neste navegador e copiada.'
};
export const LOCALE='pt-BR';
export function t(key,vars={}){
  const text=PT_BR[key];
  if(text==null){console.warn('i18n: chave sem texto',key);return key;}
  return text.replace(/\{(\w+)\}/g,(match,name)=>name in vars?String(vars[name]):match);
}
