// Fechar o treino e Minha história (jan/2027). Liberado para todos em 01/01/2027. FC_TODOS=false volta só para a sala do David.
// Se desligar, desligar também AU_FC_TODOS em aula.js (texto do aviso no celular).
const FC_TODOS=true;
const fcOn=()=>elOn()&&(FC_TODOS||nvDono());
const FC_QM=[['sensacao','Como foi hoje?',3,[['leve','Leve'],['ponto','No ponto'],['pesado','Pesado']]],
 ['treinou','O que você mais treinou?',3,[['punho','Punho'],['cotovelo','Cotovelo'],['chute','Chute'],['joelho','Joelho'],['clinch','Clinch'],['defesa','Defesa']]],
 ['acertar','O que ficou para acertar?',2,[['guarda','Guarda'],['distancia','Distância'],['quadril','Giro do quadril'],['folego','Fôlego']]]];
// boxe: troca só o que foi treinado
const FC_QB=FC_QM.map(q=>q[0]==='treinou'?['treinou',q[1],3,[['punho','Cabeça'],['corpo','Corpo'],['combinacao','Combinação'],['defesa','Defesa'],['base','Base'],['luta','Luta']]]:q);
const fcQ=()=>nvBoxe()?FC_QB:FC_QM;
const FC_ACERTO={guarda:'Vamos acertar a guarda',distancia:'Vamos acertar a distância',quadril:'Vamos acertar o giro do quadril',folego:'Vamos ganhar fôlego'};
const FC_DN=['dom','seg','ter','qua','qui','sex','sab'],FC_DX=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
let fcR={},fcExF=null,fcErro='';// fcExF: fechamento de exemplo, só na memória
const fcH=()=>D.historia||{};
const fcEx=()=>nvEx.pres;// sala do David sem presença real: tudo é exemplo e nada é gravado
// treino de hoje ou de ontem, com presença marcada
function fcDia(){const L=D.presencasDias||[],P=D.presencas||[];if(fcEx())return elIso(new Date());const h=new Date(),o=new Date(h);o.setDate(h.getDate()-1);const ok=[elIso(h),elIso(o)];for(let i=L.length-1;i>=0;i--)if(ok.includes(L[i])&&P[i]!=='f')return L[i];return null}
const fcFeito=()=>{const d=fcDia(),f=fcEx()?fcExF:fcH().fecho;return d&&f&&f.dia===d?f:null};
const fcFalta=()=>!!fcDia()&&!fcFeito();
const fcData=s=>{const d=elDt(s);return FC_DX[d.getDay()].replace(/^./,c=>c.toUpperCase())+', '+d.getDate()+' de '+MESES_N[d.getMonth()].toLowerCase()};
const fcDM=s=>{const d=elDt(s);return d.getDate()+' de '+MESES_N[d.getMonth()].toLowerCase()};
// próxima aula pelo horário do aluno: "Ter e Qui · 10h · Sex · 9h"
function fcProxima(dia){const nm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if(D.salaId==='personal'&&dia>='2027-01-04'&&dia<='2027-01-07')return 'Próxima aula, amanhã';// semana de reposição: todos treinam todo dia
 for(let i=1;i<8;i++){const d=elDt(dia);d.setDate(d.getDate()+i);const k=FC_DN[d.getDay()];let pend=false,veio=false;for(const p of nm(D.dias).split('·')){const h=p.match(/(\d{1,2})\s*h\s*(\d{2})?/);if(new RegExp('\\b'+k).test(p))pend=veio=true;if(h){if(pend)return `Próxima aula, ${FC_DX[d.getDay()]} às ${+h[1]}h${h[2]||''}`}else if(!p.includes(k))pend=false}if(veio)return 'Próxima aula, '+FC_DX[d.getDay()]}return 'Na próxima aula'}
const fcImg=()=>{const f=fotoHero(D.foto)?D.foto:'';return `<div class="fd"></div><img class="b" src="n/brasao.webp" alt=""><img class="p" src="${f?esc(f):SIL}" alt=""><div class="v"></div>`};
// ---- fechar
function fcTela(){const d=fcDia();if(!d)return `<div class="elp tpo">${elH('Fechar treino','')}<p class="eln">Assim que o professor marcar sua presença, você fecha o treino aqui.</p></div>`;
 if(fcFeito())return fcPronto();const n=fcQ().filter(q=>fcR[q[0]]).length;
 return `<div class="fctop">${fcImg()}${elV('Início',"ir('hoje')")}<div class="t"><small>${fcData(d)}</small><h1>Feche o<b>seu treino</b></h1></div></div>
 <div class="elp">${nvTag(fcEx())}${fcQ().map(([k,t,c,L],i)=>`<div class="fcq" role="group" aria-label="${t}"><h3><i>${i+1}</i>${t}</h3><div class="g g${c}">${L.map(([v,x])=>`<button class="${fcR[k]===v?'on':''}" aria-pressed="${fcR[k]===v}" onclick="fcToca('${k}','${v}')">${x}</button>`).join('')}</div></div>`).join('')}
 <button class="elcta" id="fcb" ${n<3?'disabled':''} onclick="fcSalva()">${n<3?`Falta${3-n>1?'m':''} ${3-n} resposta${3-n>1?'s':''}`:'Fechar treino'}</button><p class="eln" role="status" style="text-align:center;margin-top:12px${fcErro?';color:#ff7a80':''}">${fcErro||'O professor lê antes da sua próxima aula.'}</p></div>`}
function fcToca(k,v){fcR[k]=v;fcErro='';const y=scrollY;render();scrollTo(0,y)}
async function fcSalva(){const b=$('#fcb');if(!b||b.disabled)return;b.disabled=true;b.textContent='Fechando';const F=Object.assign({dia:fcDia()},fcR);
 if(fcEx())fcExF=F;
 else try{const r=await rpc('camp_fechar',{p_token:TOK,p_sensacao:F.sensacao,p_treinou:F.treinou,p_acertar:F.acertar});if(!r.ok){fcErro=r.erro==='presenca'?'O professor ainda não marcou sua presença.':'Não fechou. Saia e entre de novo.';render();return}F.dia=r.dia;D.historia=Object.assign({},D.historia,{fecho:F})}
 catch(e){fcErro='Sem conexão. Suas respostas continuam aqui, tente de novo.';render();return}
 fcR={};fcErro='';try{navigator.vibrate&&navigator.vibrate([60,40,140])}catch(e){}tab='fechado';render();scrollTo(0,0)}
// ---- fechado
function fcPronto(){const F=fcFeito();if(!F)return fcTela();const m=(elSemana().match(/<p>(.*?)<\/p>/)||[])[1]||'',n=presentes(),t=Math.max(D.aulasMes||0,n);
 return `<div class="fcok"><div class="fd"></div><img class="b" src="n/brasao.webp" alt=""><img class="p" src="${fotoHero(D.foto)?esc(fcFoto()):SIL}" alt=""><div class="v"></div><button class="elb fcx" onclick="ir('hoje')">Início</button>
 <div class="bx"><small>${fcData(F.dia)} ${nvTag(fcEx())}</small><h1>Treino<b>fechado</b></h1><div class="bar" role="img" aria-label="${n} de ${t} treinos no mês">${Array.from({length:t},(_,i)=>`<i class="${i<n-1?'p':i===n-1?'n':''}"></i>`).join('')}</div><div class="l"><b>${n} de ${t} no mês</b><span>${m.replace(/<\/?b>/g,'')}</span></div>
 <div class="nx"><span>${fcProxima(F.dia)}</span><b>${FC_ACERTO[F.acertar]||''}</b></div><button class="elcta" onclick="ir('postar')">Postar treino</button></div></div>`}
const fcFoto=()=>{const q=(EL_FOTOS[D.foto]||[])[1];return q?elF(q).f:D.foto};
// ---- minha história
function fcDados(){if(fcEx())return {desde:2026,treinos:38,nivel:3,golpes:4,L:[{d:'2026',t:'Já na Fight Lira'},{d:'5 de janeiro',t:'Primeiro treino de 2027'},{d:'12 de janeiro',t:'Jab aprovado na manopla',o:1},{d:'29 de janeiro',t:'Superou 30 minutos',n:1},{d:'26 de fevereiro',t:'Superou 40 minutos',n:2}],px:'Teste de 50 minutos'};
 const H=fcH(),E=[];(H.marcos||[]).forEach(([n,d])=>E.push({k:d,d:fcDM(d),t:n===1?'Primeiro treino de 2027':n+' treinos'}));(H.testes||[]).forEach(([n,d])=>E.push({k:d,d:fcDM(d),t:`Superou ${EL_NIVEIS[n-1]} minutos`,n}));
 const V=elVerdes().filter(v=>v.o>='270101'),G={};V.forEach(v=>(G[v.o]=G[v.o]||[]).push(v));
 Object.entries(G).forEach(([o,L])=>{const k='20'+o.slice(0,2)+'-'+o.slice(2,4)+'-'+o.slice(4,6);E.push({k,d:fcDM(k),t:`${elNomeG(L[0].g)} ${/^(base|defesa|clinch|luta)$/.test(elGolpe(L[0].g).c.id)?'com aprovação':'aprovado'} ${L[0].et}`.replace(/^((?:Cotovelada|Joelhada).*) aprovado/,'$1 aprovada')+(L.length>1?` e mais ${L.length-1}`:''),o:1})});
 E.sort((a,b)=>a.k.localeCompare(b.k));const T=elTeste(),a=H.desde||2026;if(a<2027)E.unshift({d:String(a),t:'Já na Fight Lira'});
 return {desde:a,treinos:H.treinos||0,nivel:T?T.nivel:1,golpes:new Set(V.map(v=>v.g)).size,L:E,px:T&&T.dia>=elIso(new Date())?`Teste de ${EL_NIVEIS[T.nivel-1]} minutos, ${elBr(T.dia)}`:H.treinos?'O próximo treino':'O primeiro treino de 2027'}}
function fcHist(){const H=fcDados();
 return `<div class="fctop hi">${fcImg()}${elV('Evolução',"ir('evol')")}<div class="t"><small>Desde ${H.desde}</small><h1>Minha história<b>na Fight Lira</b></h1><div class="n">${H.treinos}</div><p>${H.treinos===1?'treino concluído':'treinos concluídos'} ${nvTag(fcEx())}</p></div></div>
 <div class="elp"><div class="fctl">${H.L.map(e=>`<div class="e${e.o?' ou':''}"><div><span>${esc(e.d)}</span><b>${esc(e.t)}</b></div>${e.n?`<em>${e.n}</em>`:''}</div>`).join('')}<div class="e f"><div><span>Próximo capítulo</span><b>${esc(H.px)}</b></div></div></div>
 <button class="elcta" id="fch" onclick="fcPosta()">Postar minha história</button></div>`}
async function fcPosta(){if(pagTrava()){pagAbrir();return}const b=$('#fch');b.disabled=true;b.textContent='Montando';try{blobAtual=await fcCartaz(fcDados());const u=URL.createObjectURL(blobAtual),m=$('#modal');m.classList.remove('hide');m.innerHTML=`<div class="in"><img src="${u}" alt="Cartaz da sua história" style="display:block;margin:0 auto;max-width:100%;max-height:62vh;border-radius:3px"><button class="elcta" onclick="compartilhar('fight-lira-minha-historia.jpg')">Postar nos stories</button><a class="elb lg" href="${u}" download="fight-lira-minha-historia.jpg">Guardar a imagem</a><button class="elb lg" style="width:100%" onclick="fechar()">Fechar</button></div>`}catch(e){console.error(e);toast('Não deu para montar. Tente de novo.')}if($('#fch')){$('#fch').disabled=false;$('#fch').textContent='Postar minha história'}}
async function fcCartaz(H){await elPronto();const tem=fotoHero(D.foto),[br,bg,ft]=await Promise.all([elImg('n/brasao.webp'),elImg('n/el-ring.webp'),tem?elImg(D.foto):null]),cv=elCv(1080,1920),x=cv.getContext('2d'),[n1,n2]=elNome(D.nomeCompleto||D.nome);
 x.fillStyle='#0b0b0c';x.fillRect(0,0,1080,1920);x.drawImage(bg,0,0,1080,1500);x.fillStyle=elGrad(x,0,0,0,1500,[[0,'rgba(11,11,12,.55)'],[.3,'rgba(11,11,12,.1)'],[.75,'rgba(11,11,12,.55)'],[1,'#0b0b0c']]);x.fillRect(0,0,1080,1500);elBrasao(x,br,540,tem?520:600,tem?840:900,.95);
 if(ft){const M=elMede(ft),s=Math.min(1040/(M.x1-M.x0),320/M.hw),a=elFoto(x,ft,M,{s,cx:Math.max((M.cx-M.x0)*s+20,Math.min(1060-(M.x1-M.cx)*s,540)),ty:270,fim:1330,some:360});x.shadowColor='rgba(0,0,0,.95)';x.shadowBlur=46;x.drawImage(a,0,0);x.shadowColor='transparent';x.shadowBlur=0}
 x.fillStyle=elGrad(x,0,860,0,1260,[[0,'rgba(11,11,12,0)'],[1,'rgba(11,11,12,.97)']]);x.fillRect(0,860,1080,1060);
 x.font='bold 29px Fira';x.fillStyle=EL_OURO;elSp(x,'MINHA HISTÓRIA NA FIGHT LIRA',64,1090,8);
 const s1=elFt(x,n1,950,150,90,200);x.fillStyle=EL_BR;x.fillText(n1,60,1225);if(n2){const f2=elFt(x,n2,950,170,90,500);x.fillText(n2,60,1235+f2*.82)}
 x.fillStyle=EL_OURO;x.fillRect(64,1440,952,2);
 const C=[[H.treinos,H.treinos===1?'TREINO':'TREINOS'],H.golpes?[H.golpes,H.golpes===1?'GOLPE APROVADO':'GOLPES APROVADOS']:null,[H.nivel,'NÍVEL DO TESTE']].filter(Boolean),w=952/C.length;
 C.forEach(([v,t],i)=>{const q=64+i*w;x.fillStyle=EL_BR;x.font='200 210px Saira';x.fillText(String(v),q-4,1640);x.font='bold 23px Fira';x.fillStyle=EL_OURO;elSp(x,t,q,1698,2)});
 x.fillStyle='rgba(255,255,255,.18)';x.fillRect(64,1752,952,2);x.font='500 50px Saira';x.fillStyle=EL_BR;x.fillText('Desde '+H.desde,62,1828);elGrao(x);return elBlob(cv)}
// ---- encaixe no app
{const v0=nvRender;nvRender=function(v){const t=String(tab).split(':')[0],M={fechar:fcTela,fechado:fcPronto,historia:fcHist};if(!fcOn()||!M[t]){v0(v);return}
 Object.assign(TABPAI,{fechar:'hoje',fechado:'hoje',historia:'evol'});setNav(NV_NAV);v.innerHTML=M[t]();v.classList.toggle('nvi',nvAnt!==ID+tab);nvAnt=ID+tab}}
{const v0=elHome;elHome=function(){const h=v0();if(!fcOn())return h;let r=h;if(fcFalta())r=r.replace(`<button class="elcta" onclick="ir('postar')">Postar treino</button>`,`<button class="elcta" onclick="ir('fechar')">Fechar treino</button>`);return r.replace('<button class="nvsair"',elLin('Desde '+(fcH().desde||2026),'Minha história',"ir('historia')")+'<button class="nvsair"')}}
{const v0=elEvol;elEvol=function(){const h=v0();return fcOn()?h.replace(/<\/div>$/,elLin('Desde '+(fcH().desde||2026),'Minha história na Fight Lira',"ir('historia')")+'</div>'):h}}
if(D&&fcOn())render();
