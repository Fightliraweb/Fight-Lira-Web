// Entrada (jan/2027): turma + nome + 4 números. Sem senha de turma e sem lista de nomes.
// Senha nova, troca de senha e aluno novo viram pedido: só valem depois que o professor libera no painel.
// Boxe (jan/2027): a turma só aparece na entrada para quem abrir o link com ?boxe. EN_BOXE=true abre para todos.
const EN_BOXE=false;
if(/[?&]boxe\b/.test(location.search))store.set('camp-boxe',1);
const EN_T=[['personal','Personal'],['muaythai','Muay Thai'],['jiujitsu','Jiu-Jitsu']].concat(EN_BOXE||store.get('camp-boxe')?[['boxe','Boxe']]:[]),EN_F=['branca','azul','roxa','marrom','preta','cinza','amarela','laranja','verde'];
let enM='entrar',enT=(store.get('camp-ent')||{}).t||'',enN=(store.get('camp-ent')||{}).n||'',enF='',enV=2,enP='',enR=null;
const enErr=t=>{const e=$('#enerr');if(e)e.textContent=t||''};
const enRede=e=>e&&(e.message==='rede'||/fetch|load failed|network/i.test(e.message))?'Sem conexão. Tente de novo.':'Não deu certo. Tente de novo.';
const enPin=(id,l,ph)=>`<input id="${id}" class="field enpin" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" placeholder="${ph}" aria-label="${l}">`;
// guarda o que já foi digitado quando a tela é refeita (tocar na turma não apaga os 4 números)
let enQ={};
function enPega(){const n=$('#ennome');if(n)enN=n.value;for(const i of ['enp1','enp2']){const e=$('#'+i);if(e)enQ[i]=e.value}}
function enVai(m){enPega();enQ={};enM=m;clearInterval(enR);enTela()}
function enTurma(t){enPega();enT=t;enTela()}
function enTela(){const v=$('#ent'),tb=`<div class="ent3"${EN_T.length>3?' style="grid-template-columns:1fr 1fr"':''} role="group" aria-label="Sua turma">${EN_T.map(([k,t])=>`<button class="${enT===k?'on':''}" aria-pressed="${enT===k}" onclick="enTurma('${k}')">${t}</button>`).join('')}</div>`,nm=`<input id="ennome" class="field" placeholder="Seu nome" autocapitalize="words" autocomplete="name" maxlength="40" value="${esc(enN)}" aria-label="Seu nome">`;
 if(enM==='prof')v.innerHTML=`<p>Chave do professor</p><input id="enkey" class="field enpin" style="letter-spacing:6px" placeholder="CHAVE" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="12" aria-label="Chave do professor"><button class="btn" id="enb" onclick="enProf()">ENTRAR</button><div class="err" id="enerr"></div><button class="enlk" onclick="enVai('entrar')">Voltar</button>`;
 else if(enM==='espera')v.innerHTML=`<p>Pedido enviado</p><div class="encx"><b>${esc(enN)}</b><span>Peça para o professor liberar. Assim que ele liberar, a sua sala abre aqui sozinha.</span><i></i></div><div class="err" id="enerr"></div><button class="enlk" onclick="enP='';enVai('entrar')">Voltar</button>`;
 else if(enM==='novo')v.innerHTML=`<p>Crie os seus 4 números</p>${tb}${enT==='jiujitsu'?`<select id="enfx" class="field" onchange="enF=this.value" aria-label="Sua faixa"><option value="">Sua faixa</option>${EN_F.map(f=>`<option value="${f}"${enF===f?' selected':''}>${f[0].toUpperCase()+f.slice(1)}${EN_F.indexOf(f)>4?' (kids)':''}</option>`).join('')}</select>`:''}${nm}
  ${enT==='personal'||enT==='boxe'?`<div class="ent3 v" role="group" aria-label="Treinos por semana">${[2,3].map(n=>`<button class="${enV===n?'on':''}" aria-pressed="${enV===n}" onclick="enPega();enV=${n};enTela()">${n}x por semana</button>`).join('')}</div>`:''}
  ${enPin('enp1','Crie 4 números','4 NÚMEROS')}${enPin('enp2','Repita os 4 números','REPITA')}<button class="btn" id="enb" onclick="enPede()">PEDIR ACESSO</button><div class="err" id="enerr"></div><button class="enlk" onclick="enVai('entrar')">Já tenho meus 4 números</button>`;
 else v.innerHTML=`<p>Entre na sua Sala de Guerra</p>${tb}${nm}${enPin('enp1','Seus 4 números','••••')}<button class="btn" id="enb" onclick="enEntra()">ENTRAR</button><div class="err" id="enerr"></div><button class="btn ghost" onclick="enVai('novo')">PRIMEIRO ACESSO OU ESQUECI A SENHA</button><button class="enlk" onclick="enVai('prof')">Sou o professor</button>`;
 v.querySelectorAll('.enpin').forEach(i=>{if(enQ[i.id])i.value=enQ[i.id]});
 v.querySelectorAll('.enpin').forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter')$('#enb').click()}))}
function enAbre(r){enQ={};clearInterval(enR);enP='';enM='entrar';TOK=r.token;store.set('camp-tok',TOK);setD(r.dados);tab='hoje';abrir();scrollTo(0,0)}
function enOk(){enPega();enN=enN.trim().replace(/\s+/g,' ');if(!enT){enErr('Toque na sua turma.');const g=$('.ent3');if(g){g.classList.remove('falta');void g.offsetWidth;g.classList.add('falta');g.scrollIntoView({block:'center',behavior:'smooth'})}return false}if(enN.length<2){enErr('Escreva o seu nome.');return false}return true}
async function enEntra(){if(!enOk())return;const p=$('#enp1').value.trim(),b=$('#enb');if(!/^\d{4}$/.test(p)){enErr('A senha tem 4 números.');return}
 enErr('');b.disabled=true;b.textContent='ENTRANDO...';
 try{const r=await rpc('camp_entrada',{p_turma:enT,p_nome:enN,p_pin:p});if(r.token){store.set('camp-ent',{t:enT,n:enN});enAbre(r);return}
  if(r.erro==='espera'){enP=p;enEspera();return}
  enErr({bloqueado:'Muitas tentativas. Espere 15 minutos ou fale com o professor.',completo:'Escreva o seu nome completo.',turma:'Toque na sua turma.'}[r.erro]||'Turma, nome ou senha não conferem.');$('#enp1').value=''}
 catch(e){enErr(enRede(e))}b.disabled=false;b.textContent='ENTRAR'}
async function enPede(){if(!enOk())return;const p=$('#enp1').value.trim(),b=$('#enb');if(enT==='jiujitsu'&&!enF){enErr('Escolha a sua faixa.');return}
 if(!/^\d{4}$/.test(p)){enErr('Escolha 4 números.');return}if(p!==$('#enp2').value.trim()){enErr('Os números não são iguais. Repita.');return}
 enErr('');b.disabled=true;b.textContent='ENVIANDO...';
 try{const r=await rpc('camp_pedir',{p_turma:enT,p_nome:enN,p_pin:p,p_faixa:enF||null,p_vezes:enT==='personal'||enT==='boxe'?enV:null});if(r.ok){store.set('camp-ent',{t:enT,n:enN});enP=p;enEspera();return}
  enErr({nome:'Escreva só o seu nome, com letras.',faixa:'Escolha a sua faixa.',bloqueado:'Muitos pedidos agora. Fale com o professor.'}[r.erro]||'Não deu certo. Fale com o professor.')}
 catch(e){enErr(enRede(e))}b.disabled=false;b.textContent='PEDIR ACESSO'}
// enquanto espera, confere sozinho. Os 4 números ficam só na memória desta tela.
function enEspera(){enQ={};enM='espera';enTela();clearInterval(enR);enR=setInterval(async()=>{if(document.hidden||!enP)return;
 try{const r=await rpc('camp_entrada',{p_turma:enT,p_nome:enN,p_pin:enP});if(enM!=='espera')return;if(r.token){enAbre(r);toast('Acesso liberado. Bem-vindo à sua Sala de Guerra.');return}
  if(r.erro!=='espera'){clearInterval(enR);enP='';enErr(r.erro==='completo'?'Liberado. Volte e entre com o nome completo.':'O professor não liberou este pedido. Fale com ele.')}}catch(e){}},8000)}
async function enProf(){const k=$('#enkey').value.trim().toUpperCase(),b=$('#enb');if(k.length<3){enErr('Escreva a chave.');return}enErr('');b.disabled=true;
 try{const r=await rpc('camp_entrar',{p_nome:'professor',p_senha:k});if(r.token){enAbre(r);return}enErr(r.erro==='bloqueado'?'Muitas tentativas. Espere 15 minutos.':'Chave não confere.');$('#enkey').value=''}catch(e){enErr(enRede(e))}b.disabled=false}
// já tem conta neste celular: mostra "abrindo", nunca a tela de senha
function enAbrindo(semNet){enM='abrindo';$('#ent').innerHTML=`<div class="encx" style="margin-top:22px"><b>${semNet?'Internet fraca':'Abrindo a sua sala'}</b><span>${semNet?'Você continua na sua conta. Assim que a internet voltar, a sala abre sozinha.':'Só um instante.'}</span><i></i></div>${semNet?'<button class="btn" onclick="cpBusca()">TENTAR AGORA</button><button class="enlk" onclick="sair()">Entrar com outra conta</button>':''}`}
if(TOK)enAbrindo();else enTela();
