// Som dos botões e atualização automática (jan/2027). Vale onde elOn() vale e na chave do professor.
// Som feito na hora pelo celular, sem arquivo. Usa o mesmo canal do gongo (vdCtx, em vida.js).
const smVale=()=>!!D&&(!!ADMIN||elOn()),smLig=()=>store.get('camp-som')!==0;
let smR=null,smUlt=0;
// acorda o som do celular. No iPhone o canal também para quando o app fica em segundo plano ("interrupted").
function smCtx(f){try{vdCtx=vdCtx||new (window.AudioContext||window.webkitAudioContext)();vdCtx.state==='running'?f(vdCtx):vdCtx.resume().then(()=>f(vdCtx)).catch(()=>{})}catch(e){}}
// "tchiu": sopro que corre (golpe cortando o ar) + um assobio curto que desce. tipo: 0 comum, 1 botão principal, 2 menu, 3 voltar/fechar
function smTchiu(c,tipo){const t=c.currentTime+.005,[a,b,d,v]=[[2600,900,.13,.34],[3000,620,.2,.46],[2100,1150,.1,.3],[900,2300,.13,.3]][tipo];
 if(!smR||smR.sampleRate!==c.sampleRate){const n=c.sampleRate*.3|0;smR=c.createBuffer(1,n,c.sampleRate);const q=smR.getChannelData(0);for(let i=0;i<n;i++)q[i]=Math.random()*2-1}
 const env=(p,x)=>{const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(p,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+x);g.connect(c.destination);return g};
 const s=c.createBufferSource(),f=c.createBiquadFilter();s.buffer=smR;f.type='bandpass';f.Q.value=1.6;f.frequency.setValueAtTime(a*1.9,t);f.frequency.exponentialRampToValueAtTime(b*1.5,t+d);s.connect(f);f.connect(env(v,d));s.start(t);s.stop(t+d+.02);
 const o=c.createOscillator();o.type='triangle';o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d*.8);o.connect(env(v*.45,d*.9));o.start(t);o.stop(t+d)}
function smTipo(e){return e.closest('.nav')?2:/painel\(\)|fecha|hide|voltar|sair/i.test((e.getAttribute('onclick')||'')+' '+(e.className.baseVal??e.className))||/^(←|×|✕|voltar|fechar|ver depois|todas as salas)/i.test(e.textContent.trim())?3:e.matches('.elcta,.btn')?1:0}
document.addEventListener('click',ev=>{const e=ev.target.closest&&ev.target.closest('button,a[href],summary,[onclick],[role="button"]');
 if(!e||e.disabled||e.id==='vdv'&&/vdMostra/.test(e.getAttribute('onclick')||'')||!smVale()||!smLig())return; // "Ver resultado" já toca o gongo
 const h=performance.now();if(h-smUlt<60)return;smUlt=h;const k=smTipo(e);smCtx(c=>smTchiu(c,k))},true);
function smTroca(b){const l=!smLig();store.set('camp-som',l?1:0);b.textContent=l?'Som dos botões: ligado':'Som dos botões: desligado';if(l)smCtx(c=>smTchiu(c,1))}
const smBotao=()=>`<button class="nvsair" onclick="smTroca(this)">${smLig()?'Som dos botões: ligado':'Som dos botões: desligado'}</button>`;

// ---- versão nova: ao voltar para o app, recarrega sozinho se saiu atualização
const smVer=t=>(t.match(/(?:elite|vida|som|novo|avisos|porta|entrada)\.js\?v=\d+/g)||[]).sort().join();
const smEu=smVer([...document.scripts].map(s=>s.src).join(' '));let smVi=0;
async function smNovo(){if(document.hidden||!smVale()||Date.now()-smVi<60000)return;smVi=Date.now();
 try{const t=await (await fetch('./index.html?n='+Date.now(),{cache:'no-store'})).text(),n=smVer(t),a=document.activeElement;
  if(n&&n!==smEu&&$('#modal').classList.contains('hide')&&!$('#vda')&&!(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.value)&&store.get('camp-ver')!==n){store.set('camp-ver',n);location.reload()}}catch(e){}}
document.addEventListener('visibilitychange',smNovo);setInterval(smNovo,300000);
