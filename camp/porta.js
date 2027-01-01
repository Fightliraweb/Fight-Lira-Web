// A sala abre no aplicativo (jan/2027): tela trancada no navegador, pedido de avisos, aluno sem nota e "esqueci a senha".
// Vale onde elOn() vale. O professor entra pela chave dele e nunca é trancado. Quem paga mensalidade paga por aqui também.
const ptApp=()=>matchMedia('(display-mode: standalone),(display-mode: fullscreen),(display-mode: minimal-ui)').matches||navigator.standalone===true;
let ptVer='',ptInst=false;// ptVer: exemplo que o professor está vendo ('porta' ou 'semnota')
const ptEx=()=>!!D&&D.alunoId===NV_EXEMPLO;
const ptTranca=()=>elOn()&&(ptVer==='porta'&&ptEx()||(!ADMIN&&!D.navegador&&!ptApp()));
const ptZap=t=>'https://wa.me/'+String((D&&D.whatsapp)||'5535999101762').replace(/\D/g,'')+'?text='+encodeURIComponent(t);
function ptSai(){ptVer='';tab='hoje';render();scrollTo(0,0)}
function ptExemplo(q){ptVer=q;if(q==='semnota')tab='tec';render();scrollTo(0,0)}
// ---- tela trancada
function ptPorta(){const nome=String(D.nomeCompleto||D.nome||'').trim().split(/\s+/)[0],f=fotoHero(D.foto)?D.foto:SIL,pg=ptVer==='porta'?{status:'x'}:pagInfo(),deve=pg&&pg.status!=='pago';
 return `<div class="elt pt"><div class="fd"></div><img class="br" src="n/brasao.webp" alt=""><img class="ph" src="${esc(f)}" alt=""><div class="vs"></div>
 ${ptVer==='porta'?`<div class="tp"><span class="elx">Exemplo</span><button class="elb" onclick="ptSai()">Voltar</button></div>`:''}
 <div class="bx"><div class="pl">${esc(nome)}</div><h2>${ptInst?'Instalado. Abra pelo ícone.':'Sua Sala de Guerra abre no aplicativo'}</h2>
 <p>${ptInst?'Feche esta tela e toque no ícone do Camp Fight Lira no seu celular.':'Seu desempenho, seu treino e seu cartaz estão lá. Instalar leva menos de um minuto.'}</p>
 ${ptInst?'':`<button class="elcta" onclick="window.instFolha&&instFolha()">Instalar</button>`}
 ${deve?`<button class="elb lg" onclick="pagAbrir()">Pagar mensalidade</button>`:''}
 <p class="pq">${ptInst?'':'Já instalou? Abra pelo ícone na tela do celular. '}<a href="${ptZap('Professor, não consegui instalar o aplicativo da Sala de Guerra. Sou '+(D.nomeCompleto||nome)+'.')}" target="_blank" rel="noopener">Não consegui instalar</a></p></div></div>`}
{const v0=render0;render0=function(){if(ptVer==='semnota'&&tab!=='tec')ptVer='';const t=!!D&&ptTranca();document.body.classList.toggle('pt-on',t);if(!t){v0();if(D&&elOn())ptDepois();return}
  document.body.classList.add('el','nv');document.querySelector('.nav').classList.add('hide');$('#view').innerHTML=ptPorta()}}
{const v0=pagPos;pagPos=function(){if(D&&ptTranca())return;v0()}}
addEventListener('appinstalled',()=>{ptInst=true;if(D&&ptTranca())render()});
// ---- depois de montar a sala: registra que abriu pelo aplicativo e pede os avisos
let ptReg=false;
function ptDepois(){if(avOn==null&&avMinha())avVe();
 if(!ptApp()||!TOK||!avMinha())return;
 if(!ptReg){ptReg=true;rpc('camp_app_visto',{p_token:TOK,p_plataforma:avApple()?'iphone':/android/i.test(navigator.userAgent)?'android':'outro'}).catch(()=>{ptReg=false})}
 clearTimeout(ptDepois.t);ptDepois.t=setTimeout(()=>{if(!D||!elOn()||!avTem()||Notification.permission!=='default'||!$('#modal').classList.contains('hide')||$('#vda')||Date.now()-(store.get('camp-av-ped')||0)<2*864e5)return;ptAviso()},700)}
function ptAviso(ex){if(!ex)store.set('camp-av-ped',Date.now());const m=$('#modal'),T=elTeste();m.classList.remove('hide');
 m.innerHTML=`<div class="in ptav">${ex?'<span class="elx">Exemplo</span>':''}<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#d9b36a" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 10a6 6 0 0 1 12 0c0 5 2 6 2 7H4c0-1 2-2 2-7zM10 20a2 2 0 0 0 4 0"/></svg>
 <h3>Ligue os avisos</h3><p>${T?'O dia do seu teste, o':'O'} cartaz pronto e o recado do professor chegam no seu celular.</p><button class="elcta" onclick="${ex?'fechar()':'ptLiga(this)'}">Ligar avisos</button><button class="elb lg" onclick="fechar()">Agora não</button></div>`}
async function ptLiga(b){b.disabled=true;b.textContent='Ligando';await avLiga();fechar()}
// ---- aluno que ainda não foi avaliado
const ptSemNota=()=>!Object.keys(D.notas||{}).some(k=>k.startsWith('mt:')&&D.notas[k].nota);
{const v0=nvRaioX;nvRaioX=function(){if(!elOn()||!D.programa||!(ptVer==='semnota'&&ptEx()||ptSemNota()))return v0();
 return `<div class="ptsn">${ptVer==='semnota'?'<button class="elb" onclick="ptSai()">Voltar</button>':''}<svg viewBox="0 90 390 570" aria-hidden="true"><image href="n/corpo.webp" x="2" y="98" width="373.33" height="560"/><image href="n/brasao-p.webp" width="35.4" height="44" transform="translate(170.7 378) rotate(9) skewY(-4) translate(-17.7 -22)"/></svg>
 <div class="tx">${ptVer==='semnota'?'<span class="elx">Exemplo</span>':''}<h2>Sua primeira avaliação é na próxima aula</h2><p>O professor avalia golpe por golpe. Depois, o lutador acende aqui: verde está bom, amarelo pede atenção, vermelho é o que treinar.</p></div></div>`}}
// ---- o que só o professor vê, na sala dele
const ptLista=()=>!ptEx()?'':`<details class="ptex"><summary>Só você vê: telas de exemplo</summary>${vdExemplo()?elLin('O que o aluno vê quando fica verde','Hora da aprovação','vdDemo()'):''}${elLin('Quem abre pelo link, sem instalar','Tela trancada',"ptExemplo('porta')")}${elLin('Primeira vez no aplicativo','Pedido de avisos','ptAviso(true)')}${elLin('Quem você ainda não avaliou','Raio-X sem nota',"ptExemplo('semnota')")}</details>`;
// ---- entrada: esqueci a senha
{const v0=quemSou;quemSou=function(){const h=v0();if(CAD||CRIAR||!(D.alunos||[]).length)return h;const i=h.lastIndexOf('</div>');return h.slice(0,i)+`<button class="btn ghost" style="margin-top:10px" onclick="ptEsqueci()">ESQUECI A SENHA</button>`+h.slice(i)}}
function ptEsqueci(){const s=$('#fnome'),n=s&&s.value;if(!n){$('#ferr').textContent='Escolha o seu nome primeiro.';return}window.open(ptZap(`Professor, esqueci a senha da Sala de Guerra. Sou ${n}. Pode zerar para mim?`),'_blank')}
if(D)render();
