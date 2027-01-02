// Abertura da sala (jan/2027): mostra na hora a última sala aberta neste celular e atualiza por trás.
// Internet fraca nunca derruba o aluno para a tela de senha. Só volta para lá se o acesso não valer mais.
let cpT=null,cpIndo=false;
const cpRede=p=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('rede')),12000))]);
async function cpBusca(){if(!TOK||cpIndo)return;cpIndo=true;clearTimeout(cpT);const tinha=!!D;if(!tinha)enAbrindo();
 try{const r=await cpRede(rpc('camp_dados',{p_token:TOK}));
  if(r&&r.dados){if(!tinha){setD(r.dados);abrir()}else atualizar()}
  else if(r){sair();return}
 }catch(e){if(!tinha){enAbrindo(true);cpT=setTimeout(cpBusca,6000)}else toast('Internet fraca. Esta é a sua última atualização.')}
 finally{cpIndo=false}}
if(TOK){const u=store.get('camp-ult');// o mês virou: espera a internet, para não mostrar treino do mês passado
 if(u&&u.d&&u.m===cpMes()){try{setD(u.d);abrir()}catch(e){console.error(e);D=null;store.del('camp-ult');$('#app').classList.add('hide');$('#login').classList.remove('hide')}}
 cpBusca()}
addEventListener('online',cpBusca);
