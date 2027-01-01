// Avisos no celular. O aluno liga com um toque; quem manda é o painel do professor.
const AV_FN='https://nvwmxcgxmevvnlhvzvza.supabase.co/functions/v1/camp-aviso';
const avTem=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const avApple=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&'ontouchend' in document);
let avOn=null,avEnd='';
async function avPede(b,tok){const r=await fetch(AV_FN,{method:'POST',headers:Object.assign({apikey:SBK,'Content-Type':'application/json'},tok?{'x-camp-token':tok}:{}),body:JSON.stringify(b)});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.erro||'rede');return j}
// ligado neste celular para este aluno?
async function avVe(){try{if(!avTem()||Notification.permission!=='granted')avOn=false;else{const s=await (await navigator.serviceWorker.ready).pushManager.getSubscription();avEnd=s?s.endpoint:'';avOn=!!s&&store.get('camp-aviso')===AID()+'|'+s.endpoint}}catch(e){avOn=false}avPinta()}
const avB64=s=>{const t=atob((s+'==='.slice((s.length+3)%4)).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(t,c=>c.charCodeAt(0))};
// o professor entra pela chave dele: liga o aviso só na sala dele
const avMinha=()=>!ADMIN||AID()===NV_EXEMPLO;
function avSala(){if(ADMIN)ADMIN.grupos.forEach(g=>g.salas.forEach(s=>{if(s.dados.alunoId===NV_EXEMPLO)entrarSala(s.id)}))}
{const v0=entrarSala;entrarSala=function(id){v0(id);if(elOn()&&avMinha())avVe()}}
async function avLiga(){if(!avMinha()||!TOK){toast('Entre pela sua sala para ligar.');return}
 if(!avTem()){if(avApple())toast('No iPhone, instale o app primeiro e abra pelo ícone.');else toast('Este navegador não aceita avisos. Abra no Chrome.');return}
 if(Notification.permission==='denied'){toast('Os avisos estão bloqueados nas configurações do celular.');return}
 document.querySelectorAll('.avbt em').forEach(e=>e.textContent='Ligando');
 try{if(await Notification.requestPermission()!=='granted'){avVe();return}
  const {chave}=await avPede({acao:'chave'}),r=await navigator.serviceWorker.ready,k=avB64(chave);let s=await r.pushManager.getSubscription();
  if(s){const a=s.options&&s.options.applicationServerKey;if(!a||String(new Uint8Array(a))!==String(k)){await s.unsubscribe();s=null}}
  if(!s)s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k});
  const j=s.toJSON();await avPede({acao:'assinar',endpoint:s.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth},TOK);store.set('camp-aviso',AID()+'|'+s.endpoint);avOn=true;avEnd=s.endpoint;toast('Avisos ligados. Um teste vai chegar agora.')}
 catch(e){console.error(e);avOn=false;toast('Não ligou. Confira a internet e tente de novo.')}avPinta()}
async function avDesliga(){try{const s=await (await navigator.serviceWorker.ready).pushManager.getSubscription();if(s){await avPede({acao:'sair',endpoint:s.endpoint},TOK).catch(()=>{});await s.unsubscribe()}store.del('camp-aviso');avOn=false;toast('Avisos desligados')}catch(e){toast('Não desligou. Tente de novo.')}avPinta()}
const avHtml=aba=>avOn==null||!avMinha()?'':avOn?(aba?elLin('Avisos no celular','Ligados','avDesliga()','<em>Desligar</em>'):''):`<div class="avbt">${elLin('Dia do teste, cartaz pronto e recado','Ligar avisos no celular','avLiga()','<em>Ligar</em>')}</div>`;
function avPinta(){document.querySelectorAll('.avs').forEach(e=>e.innerHTML=avHtml(e.dataset.a==='1'))}
if(elOn())avVe();
// abriu pelo aviso: vai direto para a tela certa
function avIr(t){if(/^(hoje|postar|fechar|historia|avisos|tec|evol|teste|golpe:[\w-]+|g:[\w-]+:[\w-]+)$/.test(t||'')&&D&&elOn()){const m=t.match(/^g:([\w-]+):([\w-]+)$/);if(m)elCartaz(m[1],m[2]);else ir(t)}}
let avDest=new URLSearchParams(location.search).get('ir');
{const v0=abrir;abrir=function(){v0();if(ADMIN&&avDest)avSala();if(elOn()){avVe();if(avDest){const t=avDest;avDest=null;try{history.replaceState(null,'','./')}catch(e){}avIr(t)}}}}
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',async e=>{if(!e.data||!e.data.ir)return;if(ADMIN){avSala();avIr(e.data.ir);return}try{const r=await rpc('camp_dados',{p_token:TOK});if(r.dados)setD(r.dados)}catch(x){}avIr(e.data.ir)});
