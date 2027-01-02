// Visual novo do Personal e do Muay Thai (jan/2027). Liberado para todos em 01/01/2027. EL_TODOS=false volta só para a sala do David.
// Nada aqui grava presença, nota, senha nem mensalidade.
const EL_IDS=['7e68fe85-a478-453d-8cdc-61ffe5823173'];
const EL_TODOS=true;// true = liga para todos do Personal e do Muay Thai, e tranca a sala no navegador
const elOn=()=>nvLigado()&&(EL_IDS.includes(D.alunoId)||EL_TODOS&&/^(personal|muaythai|boxe)$/.test(D.salaId||''));
const elTurma=()=>D.salaId==='boxe'?'Boxe':D.salaId==='muaythai'?'Muay Thai':'Personal Fight';
const EL_NIVEIS=[30,40,50],EL_ROUNDS=['Corda','Manopla','Abdominal','Luta'];
// exemplos da sala do David: aparecem com a etiqueta "Exemplo" e não são gravados
const EL_EX={teste:{dia:'2027-01-29',nivel:1},rec:[['14','treinos seguidos, maior sequência'],['12','treinos no melhor mês'],['62','chutes em 1 minuto']],dica:{bx_hook_corpo:'Dobre os joelhos para descer. Não abaixe a cabeça nem solte a outra mão.',bx_direto_corpo:'Desça com as pernas e gire o quadril até o fim.',sok_ngat:'Suba o cotovelo junto com o quadril. Você está batendo só com o braço.',sok_tad:'Cotovelo na altura do ombro. Gire o pé de trás até o fim.',khao_khong:'Puxe a cabeça dele para baixo antes de subir o joelho.'}};
const elEx=()=>!!(nvEx.pres||nvEx.notas);
const elTeste=()=>D.elTeste||(nvDono()?EL_EX.teste:null);
const elDica=g=>((D.notas||{})['dica:'+g]||{}).rotulo||(nvEx.notas?EL_EX.dica[g]:'')||'';
const elIso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const elDt=s=>new Date(s+'T12:00:00'),elBr=s=>s.slice(8,10)+'/'+s.slice(5,7);
const elV=(t,f)=>`<button class="elbk" onclick="${f||"ir('tec')"}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>${t}</button>`;
const elSt='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d9b36a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const elLin=(r,t,f,x)=>`<button class="elr" onclick="${f}"><div><small>${r}</small><b>${t}</b></div>${x||''}${elSt}</button>`;
const elH=(t,s)=>`<div class="elh"><h2>${t}</h2>${s?`<span>${s}</span>`:''}</div>`;
function elGolpe(id){let r=null;D.programa.categorias.forEach((c,i)=>c.golpes.forEach(g=>{if(g.id===id)r={g,c,i}}));return r}
function elNomeG(id){const r=elGolpe(id);return r?nvGolpeNome({go:'grupo:'+r.i,txt:r.g.nome}):''}
// golpe para estudar: o pior avaliado, dando preferência a quem já tem correção escrita ou vídeo
function elProx(){const P=D.programa;if(!P)return null;const nt=mtNotas();let m=null,ps=99;P.categorias.forEach(c=>c.golpes.forEach(g=>{const a=P.contextos.map(([x])=>nt(`mt:${g.id}:${x}`)).filter(n=>n);if(!a.length||Math.min(...a)===3)return;const p=Math.min(...a)*10-(elDica(g.id)?6:0)-(VID('mt:'+g.id)?3:0);if(p<ps){ps=p;m=g.id}}));return m}
// golpes que o professor deixou verdes, do mais novo para o mais antigo
function elVerdes(){const H=D.historico||{},L=[];if(!D.programa)return L;Object.entries(D.notas||{}).forEach(([k,v])=>{const [a,g,x]=k.split(':'),c=D.programa.contextos.find(q=>q[0]===x);if(a!=='mt'||!c||v.nota!==3)return;const h=(H[k]||[]).filter(e=>e[1]===3).pop(),d=h?h[0]:'';L.push({g,x,et:nvCtx(c[1]),d:d.slice(0,5),o:d.split('/').reverse().join(''),n:D.programa.contextos.indexOf(c)})});return L.sort((a,b)=>b.o.localeCompare(a.o)||b.n-a.n)}
// ---- semana: dias treinados e semanas sem falta
function elSemana(){const L=D.presencasDias||[],P=D.presencas||[],hj=nvEx.pres&&L.length?L[L.length-1]:elIso(new Date()),h=elDt(hj),s=new Date(h);s.setDate(h.getDate()-(h.getDay()+6)%7);
 const DN=['dom','seg','ter','qua','qui','sex','sab'],tr=String(D.dias||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,''),dias=[];
 for(let i=0;i<7;i++){const d=new Date(s);d.setDate(s.getDate()+i);const k=elIso(d),j=L.indexOf(k);dias.push({n:['S','T','Q','Q','S','S','D'][i],st:j>=0?P[j]:'',hoje:k===hj,prev:tr.includes(DN[d.getDay()])||vdRepo(k)})}
 const W={};L.forEach((k,i)=>{const d=elDt(k);d.setDate(d.getDate()-(d.getDay()+6)%7);const q=elIso(d);W[q]=W[q]||{t:0,f:0};P[i]==='f'?W[q].f++:W[q].t++});let n=0;for(const q of Object.keys(W).sort().reverse()){if(W[q].f||!W[q].t)break;n++}
 return `<div class="elw"><div class="d" role="img" aria-label="Treinos desta semana">${dias.map(d=>`<div class="${d.st||(d.prev?'v':'')}${d.hoje?' h':''}"><i></i>${d.n}</div>`).join('')}</div><p>${n?`<b>${n}</b> ${n>1?'semanas':'semana'} sem faltar`:'Feche a semana sem faltar'}</p></div>`}
// ---- primeira tela
function elHome(){const nome=String(D.nomeCompleto||D.nome||'').trim().split(/\s+/),f=fotoHero(D.foto)?D.foto:'',ex=extras(),px=elProx(),R=D.recado,T=elTeste();
 const pg=nvPag(),n1=nome[0]||'',n2=nome.slice(1).join(' ');
 return `<div class="elt${pg?' pg':''}"><div class="fd"></div><img class="br" src="n/brasao.webp" alt=""><img class="ph" src="${f?esc(f):SIL}" alt=""><div class="vs"></div>${f||!podeFoto()?'':'<div class="sf">Sua foto aqui</div>'}
 <div class="tp">${ADMIN?'<button class="elb" onclick="painel()">Todas as salas</button>':nvEx.pres?'<span class="elx">Exemplo</span>':'<span></span>'}${podeFoto()?`<button class="elc" onclick="fotoAbrir()" aria-label="Trocar foto"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#f3f0ea" stroke-width="1.5" stroke-linejoin="round"><path d="M2 7h5l2-3h6l2 3h5v13H2z"/><circle cx="12" cy="13" r="4"/></svg></button>`:''}</div>
 <div class="bx"><div class="pl">${elTurma()}</div><h1 id="elnm"><span>${esc(n1)}</span>${n2?`<b>${esc(n2)}</b>`:''}</h1>
 <div class="nu"><button onclick="ir('evol')"><b>${presentes()}<small>/${D.aulasMes||0}</small></b>${ex?'+'+ex+' extra':'treinos'}</button><button onclick="ir('evol')"><b>${sequencia()}</b>sem faltar</button><button onclick="ir('tec')"><b class="ix">${`<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#d9b36a" stroke-width="1.1" aria-hidden="true">${ICO.nvcorpo}</svg>`}</b>Raio-X</button></div>
 ${pg}<button class="elcta" onclick="ir('postar')">Postar treino</button></div></div>
 <div class="elp">${ptLista()}${elSemana()}<div class="avs">${avHtml(false)}</div>${flyerCard()}${vdTrilha(true)}${px?elLin('Estude antes do treino',esc(elNomeG(px)),`ir('golpe:${px}')`):''}${D.foco?elLin('Foco da semana',esc(D.foco),"ir('tec')"):''}${R&&(R.texto||R.audio)?elLin('Do professor','Recado para você',"ir('avisos')",recadoNovo()?'<em>Novo</em>':''):''}${contagem()}${matchMedia('(display-mode: standalone)').matches||navigator.standalone?'':elLin('Na tela do celular','Instalar o app',"const b=document.getElementById('inst-b');if(b)b.click()")}${smBotao()}<button class="nvsair" onclick="sair()">Sair da conta</button></div>`}
// ---- tela de estudo do golpe
function elEstudo(id){const r=elGolpe(id);if(!r)return nvRaioX();const P=D.programa,nt=mtNotas(),N=P.contextos.map(([x,t])=>({x,t,n:nt(`mt:${id}:${x}`)})),s=nvNota(N.map(q=>q.n)),v=VID('mt:'+id),dica=elDica(id),H=D.historico||{},zi=NV_Z.findIndex(z=>z.c.includes(r.c.id)),vz=elVerdes().filter(q=>q.g===id),yt=v&&ytId(v.url);
 const fl=N.find(q=>q.n&&q.n<3)||N.find(q=>!q.n);
 return `<div class="nvz elz">${zi>=0?nvBoneco(NV_Z[zi].vb,false):''}${elV(zi>=0?NV_Z[zi].n:r.c.nome,`ir('${zi>=0?'zona:'+NV_Z[zi].k:'grupo:'+r.i}')`)}<div class="tt"><b class="an">${esc(elNomeG(id))}</b><span style="color:${NV_ST[s][1]}">${NV_ST[s][0]}</span>${r.g.thai?`<i>${esc(r.g.thai)}</i>`:''}${nvTag(nvEx.notas)}</div></div><div class="elp">
 ${v?`<button class="elvd" onclick="verVideo('mt:${id}')" aria-label="Ver o vídeo do golpe">${yt?`<img src="https://i.ytimg.com/vi/${yt}/hqdefault.jpg" alt="">`:''}<span class="pl"><svg width="26" height="26" viewBox="0 0 24 24" fill="#0b0b0c"><path d="M7 4l14 8-14 8z"/></svg></span><b>Veja o golpe certo</b></button>`:`<div class="elvd vz"><span class="pl"><svg width="26" height="26" viewBox="0 0 24 24" fill="#8d8a84"><path d="M7 4l14 8-14 8z"/></svg></span><b>O professor vai gravar este golpe</b></div>`}
 ${dica?`<div class="eldi"><small>O que corrigir</small><p>${esc(dica)}</p><cite>Professor David Lira</cite></div>`:''}
 ${elH('Caminho do golpe','')}<div class="elcm">${N.map(q=>{const h=(H[`mt:${id}:${q.x}`]||[]).slice(-4);return `<div class="s${q.n}${fl&&fl.x===q.x?' at':''}"><i></i><b>${esc(q.t)}</b><span style="color:${NV_ST[q.n][1]}">${q.n===3?'aprovado':NV_ST[q.n][0]}</span>${h.length>1?`<em>${h.map(e=>`<u class="b${e[1]||0}"></u>`).join('')}</em>`:''}</div>`}).join('')}</div>
 ${vz.length?`<button class="elcta ou" onclick="elCartaz('${id}','${vz[0].x}')">Postar cartaz dourado</button><p class="eln">Aprovado ${esc(vz[0].et)} pelo professor. Este cartaz só existe para quem foi aprovado.</p>`:`<p class="eln">Ficou verde, o cartaz dourado deste golpe é liberado para você postar.</p>`}</div>`}
// ---- parte do corpo: só o que melhorar (até 3) e o que já foi aprovado. A lista completa fica com o professor.
function elParte(titulo,cats,zi){const nt=mtNotas(),P=D.programa,z=zi==null?null:NV_Z[zi],s=nvNota(cats.flatMap(mtGrupoNotas)),M=[],A=[];
 cats.forEach(c=>c.golpes.forEach(g=>{const N=P.contextos.map(([x,t])=>({x,t,n:nt(`mt:${g.id}:${x}`)})).filter(q=>q.n);if(!N.length)return;const r=N.filter(q=>q.n<3);if(r.length){const p=r.reduce((a,b)=>b.n<a.n?b:a);M.push({g,p,m:nvMedia(N.map(q=>q.n))})}else A.push({g,u:N[N.length-1]})}));M.sort((a,b)=>a.p.n-b.p.n||a.m-b.m);
 const L=M.slice(0,3).map(q=>elLin(`<i class="elbo" style="background:${NV_ST[q.p.n][1]}"></i>Falta acertar ${esc(nvCtx(q.p.t))}`,esc(elNomeG(q.g.id)),`ir('golpe:${q.g.id}')`,'<em>Estudar</em>')).join('');
 return `<div class="nvz"${z?'':' style="height:calc(190px + env(safe-area-inset-top))"'}>${z?nvBoneco(z.vb,false):''}${elV('Raio-X')}<div class="tt"><b class="an">${esc(titulo)}</b><span style="color:${NV_ST[s][1]}">${NV_ST[s][0]}</span>${nvTag(nvEx.notas)}</div></div><div class="elp">
 ${!M.length&&!A.length?'<p class="eln">O professor vai avaliar você na próxima aula. Depois disso, aparece aqui o que melhorar.</p>':(M.length?elH('Para melhorar','')+L:'<p class="eln">Tudo que foi avaliado aqui está aprovado. Mantenha o ritmo.</p>')+(A.length?elH('Aprovados','')+A.map(q=>elLin(`<i class="elbo" style="background:${NV_ST[3][1]}"></i>Aprovado ${esc(nvCtx(q.u.t))}`,esc(elNomeG(q.g.id)),`elCartaz('${q.g.id}','${q.u.x}')`,'<em>Cartaz</em>')).join(''):'')}</div>`}
{const v0=nvGolpes;nvGolpes=(t,c,i)=>elOn()?elParte(t,c,i):v0(t,c,i)}
// base, defesa e desempenho não têm lugar no boneco: só aparecem embaixo dele depois de avaliados
{const v0=nvForaCorpo;nvForaCorpo=function(){if(!elOn())return v0();const P=D.programa,nt=mtNotas(),us=NV_Z.flatMap(z=>z.c),R=(n,s,go)=>elLin(`<i class="elbo" style="background:${NV_ST[s][1]}"></i>${NV_ST[s][0]}`,esc(n),`ir('${go}')`);
 return P.categorias.map((c,i)=>{const s=nvNota(mtGrupoNotas(c));return us.includes(c.id)||!s?'':R(c.nome,s,'grupo:'+i)}).join('')+(()=>{const s=nvNota((P.desempenho||[]).flatMap(d=>d.itens.map(i=>nt(`mt:${i.id}:d`))));return s?R('Desempenho de luta',s,'grupo:d'):''})()}}
{const v0=nvDesempenho;nvDesempenho=function(){if(!elOn())return v0();const nt=mtNotas(),P=D.programa;D.programa=Object.assign({},P,{desempenho:P.desempenho.map(d=>Object.assign({},d,{itens:d.itens.filter(i=>nt(`mt:${i.id}:d`))})).filter(d=>d.itens.length)});try{return v0()}finally{D.programa=P}}}
// ---- teste do mês e nível
function elTesteTela(){const T=elTeste();if(!T)return elV('Evolução',"ir('evol')")+'<div class="elp"><p class="eln">O professor ainda vai marcar o seu teste.</p></div>';const m=EL_NIVEIS[T.nivel-1],n=Math.round((elDt(T.dia)-elDt(elIso(new Date())))/864e5),sem=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'][elDt(T.dia).getDay()];
 return `<div class="eltt">${elV('Evolução',"ir('evol')")}${D.elTeste?'':nvTag(true)}<div class="gi">${m}<small>minutos</small></div><h2>Teste do nível ${T.nivel}</h2><p>${sem}, ${elBr(T.dia)}${T.hora?', às '+T.hora:''}${n>1?` · faltam ${n} dias`:n===1?' · é amanhã':n===0?' · é hoje':''}</p></div>
 <div class="elp">${vdTrilha()}${elH('Em rounds','')}<div class="elrd">${EL_ROUNDS.map((r,i)=>`<div><i>${i+1}</i>${r}</div>`).join('')}</div>
 ${elH('Seu nível','')}<div class="elnv">${EL_NIVEIS.map((q,i)=>`<div class="${i+1<T.nivel?'ok':i+1===T.nivel?'at':''}"><b>${i+1}</b><span>${q} minutos</span><em>${i+1<T.nivel?'superado':i+1===T.nivel?'seu nível':'bloqueado'}</em></div>`).join('')}</div>
 <p class="eln">${T.nivel<3?`Supere os ${m} minutos e, no mês que vem, você passa para o nível ${T.nivel+1}.`:'Você está no nível mais alto.'} Se não der, continua no mesmo nível e tenta de novo.</p></div>`}
// ---- evolução
function elRec(){if(D.elRec)return D.elRec;if(nvDono()&&nvEx.pres)return nvBoxe()?EL_EX.rec.map(r=>[r[0],r[1].replace('chutes','jabs')]):EL_EX.rec;const q=(D.conquistas||[]).map(c=>+((String(c.id).match(/^seq-(\d+)/)||[])[1]||0)),m=Math.max(sequencia(),0,...q),R=[];if(m)R.push([String(m),'treinos seguidos, maior sequência']);if(D.aulasTotal)R.push([String(D.aulasTotal),'treinos desde que entrou no app']);return R}
function elEvol(){const T=elTeste(),R=elRec(),F=[D.foto],V=elVerdes().slice(0,4);
 return `<div class="elp tpo">${elH('Minha evolução',nvTag(nvEx.pres)||esc(D.mes))}<div class="elmx"><div class="g"><b>${presentes()}</b>de ${D.aulasMes||0} treinos no mês</div><div class="elbr">${Array.from({length:D.aulasMes||0},(_,i)=>`<i class="${esc(D.presencas[i]||'')}"></i>`).join('')}</div></div>${elSemana()}
 ${T?elLin('Próximo nível',T.nivel<3?`Supere ${EL_NIVEIS[T.nivel-1]} minutos em ${elBr(T.dia)}`:'Nível máximo',"ir('teste')",`<em>Nível ${T.nivel}</em>`):''}
 ${R.length?elH('Recordes',nvTag(nvDono()&&nvEx.pres))+`<div class="elrc">${R.map(r=>`<div><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div>`).join('')}</div>`:''}
 ${V.length?elH('Aprovados pelo professor','')+V.map(v=>elLin(esc(v.et.replace(/^./,c=>c.toUpperCase())),esc(elNomeG(v.g)),`elCartaz('${v.g}','${v.x}')`,'<em class="ou">Cartaz</em>')).join(''):''}
 ${elH('Começo e hoje','')}<div class="elad"><figure><img src="${esc(F[0]||SIL)}" alt=""><figcaption>Primeira foto</figcaption></figure><figure class="${D.elFoto2?'':'vz'}">${D.elFoto2?`<img src="${esc(D.elFoto2)}" alt="">`:`<img src="${SIL}" alt="">`}<figcaption>${D.elFoto2?'Hoje':'Próxima foto, em fevereiro'}</figcaption></figure></div>
 ${D.missao&&D.missao.titulo?missao(true):''}${peso(true)}</div>`}
// ---- postar: o cartaz já aparece pronto
let elCh={},elVez=0;
function elPostar(){if(pagTrava())return `<div class="elp tpo">${pagLockCard()}</div>`;const T=fonteTreino(),n=T?T.lista.length:0,V=elVerdes().slice(0,6),pre=!n&&fontePre();
 if(!n&&!pre)return `<div class="elp tpo">${elH('Postar','')}<p class="eln">Assim que o professor marcar sua presença, o cartaz do treino aparece aqui.</p></div>`;
 return `<div class="elp tpo">${elH('Seu cartaz',nvTag(nvEx.pres))}<div class="elct" id="elct"><div class="ld">Montando seu cartaz</div></div><div class="elac" id="elac"></div>
 ${pre?'<p class="eln">Este é o cartaz de quem vai começar. Depois do seu primeiro treino do mês, entra aqui o cartaz do treino concluído.</p>'+(V.length?'<div class="elcp"><button data-k="p" onclick="elMostra(\'p\')">Pronto para o camp</button></div>':''):`${elH('Treinos do mês','')}<div class="elcp" id="elcp">${T.lista.map((d,i)=>({d,i})).reverse().map(q=>`<button data-k="t${q.i}" onclick="elMostra('t${q.i}')">${elBr(q.d)}</button>`).join('')}</div>`}
 ${V.length?elH('Aprovados pelo professor','')+`<div class="elcp" id="elcg">${V.map(v=>`<button class="ou" data-k="g${v.g}:${v.x}" onclick="elMostra('g${v.g}:${v.x}')">${esc(elNomeG(v.g))} <small>${esc(v.et)}</small></button>`).join('')}</div>`:''}${flyerCard()}</div>`}
let elSel='';
function elCartaz(g,x){elSel='g'+g+':'+x;ir('postar')}
async function elMostra(k){elSel=k;const vez=++elVez,c=$('#elct'),T=fonteTreino();if(!c||!T)return;document.querySelectorAll('.elcp button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));c.innerHTML='<div class="ld">Montando seu cartaz</div>';$('#elac').innerHTML='';
 try{const ch=D.alunoId+k+(k[0]==='t'?T.lista[+k.slice(1)]:'');if(!elCh[ch]){let b;if(k==='p')b=await velhoTreino(fontePre(),0);else if(k[0]==='t')b=await elTreino(T,+k.slice(1));else{const [g,x]=k.slice(1).split(':'),v=elVerdes().find(q=>q.g===g&&q.x===x);if(!v)throw 0;b=await elAprovado(T,{nome:elNomeG(g),etapa:v.et,data:v.d,tec:/^(base|defesa|clinch|luta)$/.test(elGolpe(g).c.id)})}elCh[ch]={b,u:URL.createObjectURL(b)}}
  if(vez!==elVez||!$('#elct'))return;blobAtual=elCh[ch].b;c.innerHTML=`<img src="${elCh[ch].u}" alt="Cartaz pronto para postar">`;
  $('#elac').innerHTML=`<button class="elcta" onclick="compartilhar('fight-lira-${k==='p'?'pronto':k[0]==='t'?'treino':'golpe-aprovado'}.jpg')">Postar nos stories</button><a class="elb lg" href="${elCh[ch].u}" download="fight-lira.jpg">Guardar a imagem</a><p class="eln" style="text-align:center">Marque @lira_personal7 para a gente repostar.</p>`;if(k[0]==='g')scrollTo({top:0,behavior:'smooth'})}
 catch(e){console.error(e);if(vez===elVez&&$('#elct'))c.innerHTML=`<div class="ld">Não deu para montar.<br><button class="elb" onclick="elMostra('${k}')">Tentar de novo</button></div>`}}
// ---- encaixe no app
function elAjusta(){const h=document.getElementById('elnm');if(!h)return;h.style.fontSize='';const w=h.clientWidth;const um=h.closest('.pg');[...h.children].forEach(e=>{e.style.fontSize='';const k=(um?w*.48:w)/e.scrollWidth;if(k<1)e.style.fontSize=Math.floor(parseFloat(getComputedStyle(e).fontSize)*k*.99)+'px'})}
{const v0=nvHome;nvHome=()=>elOn()?elHome():v0()}
{const v0=golpe;golpe=id=>elOn()?ir('golpe:'+id):v0(id)}
{const v0=nvRender;nvRender=function(v){if(!elOn()){v0(v);return}const [t,a]=String(tab).split(':');
 const M={golpe:()=>D.programa?elEstudo(a):null,teste:elTesteTela,evol:elEvol,presenca:elEvol,missao:elEvol,postar:elPostar,avisos:()=>`<div class="elp tpo">${elH('Avisos','')}<div class="avs" data-a="1">${avHtml(true)}</div>${avisosTab()}</div>`},h=M[t]&&M[t]();if(!h){v0(v);elAjusta();return}
 Object.assign(TABPAI,{zona:'tec',golpe:'tec',teste:'evol',missao:'evol',presenca:'evol',postar:'hoje'});setNav(NV_NAV);v.innerHTML=(ADMIN?'<button class="elb" style="margin:calc(env(safe-area-inset-top) + 14px) 22px 0" onclick="painel()">Todas as salas</button>':'')+h;v.classList.toggle('nvi',nvAnt!==ID+tab);nvAnt=ID+tab;
 const b=document.querySelector('.nav [data-t="avisos"]');if(b)b.classList.toggle('novo',recadoNovo());
 if(t==='postar'&&$('#elct')){const T=fonteTreino();if(!elSel||(elSel[0]!=='g'&&!T.lista[+elSel.slice(1)]))elSel=T.lista.length?'t'+(T.lista.length-1):'p';elMostra(elSel);elSel=''}}}
// movimento e hora da aprovação (vida.js)
{const v0=nvRender;nvRender=function(v){v0(v);if(elOn())vdPos(v)}}
{const v0=render0;render0=function(){document.body.classList.toggle('el',elOn());v0()}}
{const v0=painel;painel=function(){document.body.classList.remove('el');v0()}}
addEventListener('resize',elAjusta);if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('200 80px Saira'),document.fonts.load('500 80px Saira')]).then(elAjusta);
if(elOn())render();
