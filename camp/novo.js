// Tela nova do app: primeira tela + Raio-X com o lutador.
// Vale para todos do Personal Fight e do Muay Thai (liberado pelo David em 30/12/2026). Competidor e jiu-jitsu têm tela própria.
const NV_EXEMPLO='7e68fe85-a478-453d-8cdc-61ffe5823173'; // só as salas do David mostram números de exemplo
const NV_DONO=[NV_EXEMPLO,'b0e0b0e0-0101-4b0e-8b0e-20270101b0e0'];// Personal e Boxe
const nvDono=()=>!!D&&NV_DONO.includes(D.alunoId);
const nvLigado=()=>!!D&&!D.comp&&D.tipo==='personal';
let nvEx={pres:false,notas:false},nvAnt='';
Object.assign(ICO,{nvcorpo:'<circle cx="12" cy="5" r="2.6"/><path d="M12 9v7M12 10l-6 1-1-5M12 10l6 1 1-5M12 16l-4 6M12 16l4 6"/>',nvevol:'<path d="M3 20h18M5 16l5-5 4 3 6-8"/>',nvaviso:'<path d="M4 5h16v11H9l-5 4z"/>'});
const NV_NAV=[['hoje','Início','home'],['tec','Raio-X','nvcorpo'],['evol','Evolução','nvevol'],['avisos','Avisos','nvaviso']];
const nvSeta=(c,w)=>`<svg width="${w||22}" height="${w||22}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>`;
const nvTag=on=>on?'<span class="nvex">Exemplo</span>':'';

// ---- números de exemplo: ficam só na tela deste celular, nada é gravado. Somem sozinhos quando houver dado real.
const NV_NOTAS={mat:[[3,3,3,2],[3,3,3,3],[3,3,2,2],[3,3,2,0],[2,0,0,0],[2,0,0,0]],
 sok:[[1,2,0,1],[1,2,0,1],[1,2,0,1],[1,2,0,1],[1,2,0,0],[1,2,0,0],[1,0,0,0],[0,0,0,0]],
 khao:[[3,3,2,2],[2,2,2,1],[2,2,2,0],[3,2,2,2],[1,0,0,0]],te:[[3,3,3,3],[3,3,3,2],[3,3,2,2],[3,3,3,0],[2,0,0,0]],teep:[[3,3,3,3],[2,2,0,0]],
 clinch:[[3,2,2,2],[2,2,2,1],[3,2,2,2],[2,2,0,1],[2,2,2,0]],base:[[3,3,3,3],[3,3,3,2],[3,3,2,2],[3,3,3,2],[2,2,0,0]],
 cabeca:[[3,3,3,3],[3,3,3,2],[3,3,2,0],[3,2,2,0]],corpo:[[3,2,2,0],[2,2,1,0],[1,1,0,0],[2,1,0,0]],luta:[[2,2,2,1],[2,2,0,0]],
 defesa:[[3,3,2,2],[2,3,2,2],[2,2,2,1],[1,2,0,0],[0,0,0,0],[0,0,0,0],[2,2,0,0],[2,2,2,2]]};
function nvTurma(){NV_Z=nvBoxe()?NV_ZB:NV_ZM}
function nvExemplo(){nvEx={pres:false,notas:false};if(!nvLigado())return;const P=D.programa;D=Object.assign({},D);
 if(P&&P.videos)D.videos=Object.assign({},D.videos,Object.fromEntries(Object.entries(P.videos).map(([k,v])=>['mt:'+k,v])));
 if(P){D.programa=Object.assign({},P,{contextos:P.contextos.map(([x,t])=>[x,/^saco$/i.test(t)?'Saco de pancada':t]),desempenho:(P.desempenho||[]).map(d=>/^saco$/i.test(d.grupo)?Object.assign({},d,{grupo:'Saco de pancada'}):d)})}
 if(!nvDono())return;
 if(!(D.presencas||[]).length){nvEx.pres=true;const h=new Date(),L=[];for(let d=new Date(h.getFullYear(),h.getMonth(),1,12);L.length<8;d.setDate(d.getDate()+1))if([2,4,5].includes(d.getDay()))L.push(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'));
  D.presencas=['p','p','f','p','p','p','p','p'];D.presencasDias=L}
 if(P&&!Object.keys(D.notas||{}).length){nvEx.notas=true;const N={};P.categorias.forEach(c=>(NV_NOTAS[c.id]||[]).forEach((v,i)=>{const g=c.golpes[i];if(g)P.contextos.forEach(([x],j)=>{if(v[j])N[`mt:${g.id}:${x}`]={nota:v[j]}})}));D.notas=N;const h=new Date(),dt=d=>String(d).padStart(2,'0')+'/'+String(h.getMonth()+1).padStart(2,'0')+'/'+String(h.getFullYear()).slice(2);D.historico=Object.fromEntries(Object.entries(N).map(([k,v])=>[k,v.nota>1?[[dt(1),v.nota-1],[dt(15),v.nota]]:[[dt(8),1]]]))}}
{const velho=setD;setD=function(d){velho(d);nvTurma();nvExemplo()}}

// ---- zonas do corpo. A cor da parte é a média das bolinhas já avaliadas.
const NV_ZM=[
 {k:'punho',n:'Punho',foco:'socos',c:['mat'],lb:[374,177,'end'],pt:[[318,184],[300,184],[285,172]],hit:[[181,188,34,38],[279,184,32,38]],vb:[208,118,145,150]},
 {k:'cotovelo',n:'Cotovelo',foco:'cotovelada',c:['sok'],lb:[16,251,'start'],pt:[[102,258],[122,258],[138,268]],hit:[[130,262,24,28],[290,262,24,28]],vb:[196,172,145,150]},
 {k:'joelho',n:'Joelho',foco:'joelhada',c:['khao'],lb:[16,459,'start'],pt:[[82,466],[140,466]],hit:[[136,466,34,34],[258,460,34,34]],vb:[180,392,145,150]},
 {k:'chute',n:'Chute',foco:'chute',c:['te','teep'],lb:[374,535,'end'],pt:[[318,541],[290,541],[262,520]],hit:[[106,560,34,66],[262,555,34,60]],vb:[172,478,165,170]},
 {k:'clinch',n:'Clinch',foco:'clinch',c:['clinch'],lb:[374,111,'end'],pt:[[312,118],[250,118],[229,200]],hit:[[222,204,26,18]],vb:[140,112,150,155]}];
// boxe: punho, corpo (golpe na linha de cintura), defesa e base. f = desenho da parte acesa
const NV_ZB=[
 {k:'punho',n:'Punho',foco:'golpes na cabeça',f:'z0',c:['cabeca'],lb:[374,177,'end'],pt:[[318,184],[300,184],[285,172]],hit:[[181,188,34,38],[279,184,32,38]],vb:[208,118,145,150]},
 {k:'corpo',n:'Corpo',foco:'golpes no corpo',f:'z5',c:['corpo'],lb:[374,327,'end'],pt:[[318,334],[268,334],[222,290]],hit:[[197,270,48,58]],vb:[112,186,170,170]},
 {k:'defesa',n:'Defesa',foco:'defesa',f:'z1',c:['defesa'],lb:[16,251,'start'],pt:[[102,258],[122,258],[138,268]],hit:[[130,262,24,28],[290,262,24,28]],vb:[196,172,145,150]},
 {k:'base',n:'Base',foco:'movimentação',f:'z3',c:['base'],lb:[374,535,'end'],pt:[[318,541],[290,541],[262,520]],hit:[[106,560,34,66],[262,555,34,60]],vb:[172,478,165,170]}];
const nvBoxe=()=>!!D&&D.salaId==='boxe';
let NV_Z=NV_ZM;// trocado em setD conforme a turma
// arquivo da parte acesa. O joelho usa o desenho inteiro quando a canela está apagada.
const nvArq=(i,c,s3)=>(NV_Z[i].f||'z'+i)+c+(!NV_Z[i].f&&i===2&&!s3?'s':'');
const NV_ST=[['a avaliar','#8f8f96',''],['ruim','#ff4650','r'],['atenção','#ffc21f','y'],['bom','#2fe06a','g']];
function nvCats(ids){return ((D.programa||{}).categorias||[]).filter(c=>ids.includes(c.id))}
function nvNota(ns){const a=ns.filter(Boolean);if(!a.length)return 0;const m=a.reduce((x,y)=>x+y,0)/a.length;return m>=2.5?3:m>=1.7?2:1}
function nvMedia(ns){const a=ns.filter(Boolean);return a.length?a.reduce((x,y)=>x+y,0)/a.length:null}
const nvZona=z=>nvNota(nvCats(z.c).flatMap(mtGrupoNotas));
const nvCtx=t=>/saco/i.test(t)?'no saco de pancada':'na '+String(t).toLowerCase();
function nvFoco(){const L=NV_Z.map(z=>({z,m:nvMedia(nvCats(z.c).flatMap(mtGrupoNotas))})).filter(x=>x.m!=null).sort((a,b)=>a.m-b.m);
 if(!L.length)return {t:'Em avaliação',s:'As cores acendem a cada avaliação.',go:null};
 const {z,m}=L[0];if(m>=2.5)return {t:'Tudo verde',s:'Mantenha o ritmo e afine na luta.',go:'zona:'+z.k};
 const nt=mtNotas(),E=D.programa.contextos.map(([x,t])=>({t,m:nvMedia(nvCats(z.c).flatMap(c=>c.golpes.map(g=>nt(`mt:${g.id}:${x}`))))})).filter(e=>e.m!=null);
 const lim=m<1.7?1.7:2.5;let falta=E.findIndex((e,i)=>e.m<lim&&i>0&&E[i-1].m>=lim);
 const s=falta>0?`Já sai ${nvCtx(E[falta-1].t)}. Falta ${nvCtx(E[falta].t)}.`:`Para melhorar: comece ${nvCtx((E.find(e=>e.m<lim)||E[0]).t)}.`;
 return {t:'Foco: '+z.foco,s,go:'zona:'+z.k}}
function nvBoneco(vb,rot){const B=(f,cl,i)=>`<image href="n/${f}.webp" x="2" y="98" width="373.33" height="560"${cl?` class="lz" style="animation-delay:${.15+i*.13}s"`:''}/>`;
 const S=NV_Z.map(nvZona),pc=NV_ST[S[3]][1];
 return `<svg viewBox="${vb.join(' ')}" preserveAspectRatio="${rot?'xMidYMid meet':'xMidYMid slice'}"${rot?' role="group" aria-label="Raio-X do atleta"':' aria-hidden="true"'}><defs><radialGradient id="nvp"><stop offset="0" stop-color="${pc}" stop-opacity=".35"/><stop offset="1" stop-color="${pc}" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="195" cy="623" rx="165" ry="31" fill="url(#nvp)" stroke="#fff" stroke-opacity=".16" stroke-width="1.5"/>${B('corpo')}${NV_Z.map((z,i)=>S[i]?B(nvArq(i,NV_ST[S[i]][2],S[3]),1,i):'').join('')}
 <image href="n/brasao-p.webp" width="35.4" height="44" transform="translate(170.7 378) rotate(9) skewY(-4) translate(-17.7 -22)"/>
 ${rot?`<text class="an" x="20" y="87" style="font-size:36px" fill="#f4f4f5">RAIO-X DO</text><text class="an" x="20" y="121" style="font-size:36px" fill="#e0141f">ATLETA</text>${nvEx.notas?'<path d="M25 134h62l-5 22h-62z" fill="#fff"/><text x="53.5" y="149" text-anchor="middle" style="font:700 11.5px Fira" fill="#0a0a0c">Exemplo</text>':''}`+
  NV_Z.map((z,i)=>{const [t,c]=NV_ST[S[i]],p=z.pt[z.pt.length-1],[x,y,a]=z.lb;
   return `<g class="z" role="button" tabindex="0" aria-label="${z.n}: ${t}. Ver golpes" style="animation-delay:${.3+i*.13}s" onclick="ir('zona:${z.k}')" onkeydown="if(event.key==='Enter')ir('zona:${z.k}')">
   ${z.hit.map(h=>`<ellipse cx="${h[0]}" cy="${h[1]}" rx="${h[2]}" ry="${h[3]}" fill="#000" fill-opacity="0"/>`).join('')}<rect x="${a==='end'?284:4}" y="${y-26}" width="102" height="54" fill="#000" fill-opacity="0"/>
   <polyline points="${z.pt.map(q=>q.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="1.6"/><circle cx="${p[0]}" cy="${p[1]}" r="4.2" fill="${c}" stroke="#08080a" stroke-width="1.5"/>
   <text class="an" x="${x}" y="${y}" text-anchor="${a}" fill="#f4f4f5">${z.n.toUpperCase()}</text><text class="st" x="${x}" y="${y+19}" text-anchor="${a}" fill="${c}">${t}</text></g>`}).join(''):''}</svg>`}

// ---- telas
function nvGolpeNome(px){const c=D.programa.categorias[+px.go.split(':')[1]],p={sok:'Cotovelada',khao:'Joelhada'}[c&&c.id];return p&&!px.txt.toLowerCase().includes(p.toLowerCase())?p+' '+px.txt.charAt(0).toLowerCase()+px.txt.slice(1):px.txt}
function nvPag(){const p=pagInfo();if(!p||p.status==='pago')return '';const m=esc(p.mes);
 if(p.avisou)return `<div class="nvpay"><div><b>Comprovante enviado</b>O professor confirma e libera.</div></div>`;
 const tr=p.status!=='aviso';return `<button class="nvpay${tr?' tr':''}" onclick="pagAbrir()"><div><b>Mensalidade de ${m}</b>${tr?'Venceu':'Vence'} dia ${esc(p.vence)}</div><em class="an">Pagar</em></button>`}
function nvLinha(rot,txt,go,pl){return `<button class="nvr" onclick="ir('${go}')"><div><small>${rot}</small><b class="an">${txt}</b></div>${pl?`<span class="pl">${pl}</span>`:''}${nvSeta('#e0141f')}</button>`}
function nvHome(){const nome=String(D.nomeCompleto||D.nome||'').trim(),f=fotoHero(D.foto)?D.foto:'',ex=extras(),px=D.programa?mtProx():null,M=D.missao,R=D.recado;
 let seg='';for(let i=0;i<(D.aulasMes||0);i++)seg+=`<i class="${esc(D.presencas[i]||'')}"></i>`;
 return `<div class="nvh"><div class="nvs"><div class="q"><div class="fd"></div><img class="br" src="n/brasao.webp" alt=""><img class="ph" src="${f?esc(f):SIL}" alt=""><div class="vs"></div>${f||!podeFoto()?'':'<div class="sf an">Sua foto aqui</div>'}</div>
 ${ADMIN?`<button class="nvex" style="border:0" onclick="painel()">Todas as salas</button>`:nvTag(nvEx.pres)}<div class="nvnm"><b class="an" id="nvnm"><span>${esc(nome)}</span></b>${podeFoto()?`<button class="nvcam" onclick="fotoAbrir()" aria-label="Trocar foto"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"><path d="M2 7h5l2-3h6l2 3h5v13H2z"/><circle cx="12" cy="13" r="4"/></svg></button>`:''}</div></div>
 <div class="nvb"><button class="t1" onclick="ir('evol')"><b>${presentes()}<small>/${D.aulasMes||0}</small></b><span>${ex?'+'+ex+' extra'+(ex>1?'s':''):'treinos no mês'}</span></button><button class="t2" onclick="ir('evol')"><b>${sequencia()}</b><span>sem faltar</span></button>
 <button class="pt" onclick="ir('tec')"><div class="an">Parte<br>técnica</div><span>conferir</span>${nvSeta('#fff',28)}</button></div>
 <div class="nvg" onclick="ir('evol')" role="img" aria-label="${presentes()} de ${D.aulasMes||0} treinos no mês">${seg}</div>${nvPag()}
 <button class="nvc an" onclick="ir('postar')"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e0141f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V3M6 9l6-6 6 6M4 15v6h16v-6"/></svg>Postar treino</button></div>
 <div class="nvl">${flyerCard()}${D.foco?nvLinha('Foco da semana',esc(D.foco),'tec'):''}${px&&/^grupo/.test(px.go)?nvLinha('Próximo golpe para deixar verde',esc(nvGolpeNome(px)),px.go):''}${M&&M.titulo?nvLinha('Missão do mês',esc(M.titulo),'missao',M.cumprida?'Cumprida':''):''}${R&&(R.texto||R.audio)?nvLinha('Do professor',R.audio?'Áudio da semana':'Recado para você','avisos',recadoNovo()?'Novo':''):''}${contagem()}${matchMedia('(display-mode: standalone)').matches||navigator.standalone?'':`<button class="nvr" onclick="const b=document.getElementById('inst-b');if(b)b.click()"><div><small>Na tela do celular</small><b class="an">Instalar o app</b></div>${nvSeta('#e0141f')}</button>`}<button class="nvsair" onclick="sair()">Sair da conta</button></div>`}
function nvRaioX(){if(!D.programa)return `<div class="nvp">${mtTec()}</div>`;const F=nvFoco(),fora=nvForaCorpo();
 return `<div class="nvx"><div class="cx">${nvBoneco([0,38,390,622],true)}</div><button class="nvfc" ${F.go?`onclick="ir('${F.go}')"`:'disabled'}><div class="an">${esc(F.t)}</div><p>${esc(F.s)}</p>${F.go?`<div class="go">${nvSeta('#e0141f')}</div>`:''}</button></div>
 <div class="nvl">${nvEx.notas?'<div style="padding-top:12px">'+nvTag(true)+' <span style="font-size:13.5px;color:#a2a2a9">As cores mudam quando você lançar notas.</span></div>':''}${fora}</div>`}
function nvForaCorpo(){const usados=NV_Z.flatMap(z=>z.c),P=D.programa,L=(n,s,go)=>`<button class="nvr" onclick="ir('${go}')"><div><b class="an">${esc(n)}</b><small style="color:${NV_ST[s][1]};font-weight:700;font-size:14.5px">${NV_ST[s][0]}</small></div>${nvSeta('#e0141f')}</button>`;
 const nt=mtNotas();return P.categorias.map((c,i)=>usados.includes(c.id)?'':L(c.nome,nvNota(mtGrupoNotas(c)),'grupo:'+i)).join('')+((P.desempenho||[]).length?L('Desempenho de luta',nvNota(P.desempenho.flatMap(d=>d.itens.map(i=>nt(`mt:${i.id}:d`)))),'grupo:d'):'')}
function nvGolpes(titulo,cats,zi){const nt=mtNotas(),P=D.programa,s=nvNota(cats.flatMap(mtGrupoNotas)),z=zi==null?null:NV_Z[zi];
 return `<div class="nvz"${z?'':' style="height:calc(190px + env(safe-area-inset-top))"'}>${z?nvBoneco(z.vb,false):''}<button class="bk" onclick="ir('tec')"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 5l-7 7 7 7"/></svg>Raio-X</button>
 <div class="tt"><b class="an"${titulo.length>12?' style="font-size:36px"':''}>${esc(titulo)}</b><span style="color:${NV_ST[s][1]}">${NV_ST[s][0]}</span>${nvTag(nvEx.notas)}</div></div>`+
 cats.map(c=>(cats.length>1?`<div class="nvct an">${esc(c.nome)}</div>`:'')+c.golpes.map(g=>`<button class="nvgo" onclick="golpe('${g.id}')"><div class="l1">${esc(g.nome)}<em>${VID('mt:'+g.id)?'ver vídeo':esc(g.thai||'')}</em></div><div class="l2">${P.contextos.map(([x,t])=>`<span>${bol(nt(`mt:${g.id}:${x}`))}${esc(t)}</span>`).join('')}</div></button>`).join('')).join('')+
 `<div class="nvnt">Verde é bom, amarelo é atenção, vermelho é ruim. Bolinha vazia ainda não foi avaliada. Toque no golpe para ver a linha do tempo.</div>`}
function nvDesempenho(){const nt=mtNotas();return `<div class="nvz" style="height:calc(190px + env(safe-area-inset-top))"><button class="bk" onclick="ir('tec')"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 5l-7 7 7 7"/></svg>Raio-X</button><div class="tt"><b class="an" style="font-size:36px">Desempenho de luta</b></div></div>`+
 D.programa.desempenho.map(d=>`<div class="nvct an">${esc(d.grupo)}</div>`+d.itens.map(i=>`<div class="nvgo"><div class="l1" style="gap:14px;font-size:16.5px">${esc(i.nome)}${bol(nt(`mt:${i.id}:d`))}</div></div>`).join('')).join('')}
function nvRender(v){Object.assign(TABPAI,{zona:'tec',missao:'evol',presenca:'evol',postar:'hoje'});setNav(NV_NAV);const [t,a]=String(tab).split(':'),P=D.programa,pg=h=>`<div class="nvp">${topo()}${h}</div>`;let h;
 if(t==='tec')h=nvRaioX();
 else if(t==='zona'&&P&&NV_Z.some(z=>z.k===a)){const i=NV_Z.findIndex(z=>z.k===a);h=nvGolpes(NV_Z[i].n,nvCats(NV_Z[i].c),i)}
 else if(t==='grupo'&&P&&a==='d')h=nvDesempenho();
 else if(t==='grupo'&&P&&P.categorias[+a]){const c=P.categorias[+a],i=NV_Z.findIndex(z=>z.c.includes(c.id));h=i<0?nvGolpes(c.nome,[c]):nvGolpes(NV_Z[i].n,nvCats(NV_Z[i].c),i)}
 else if(t==='evol'||t==='presenca')h=pg(sec('MINHA','EVOLUÇÃO',nvTag(nvEx.pres)||esc(D.mes))+`<div class="nvsq"><b>${sequencia()}</b><div><strong>${sequencia()===1?'treino seguido':'treinos seguidos'}</strong>sem faltar</div></div>`+barra()+(D.missao&&D.missao.titulo?missao(true):'')+(D.teste&&D.teste.nome?teste():'')+peso(true)+((D.conquistas||[]).length?sec('MINHAS','CONQUISTAS','')+conqList(D.conquistas,'conquista(D.conquistas'):''));
 else if(t==='missao')h=pg(sec('MINHA','MISSÃO',esc(D.mes))+missao(true)+teste());
 else if(t==='avisos')h=pg(avisosTab());
 else if(t==='postar')h=pg((nvEx.pres?`<div style="margin-top:18px">${nvTag(true)}</div>`:'')+postarTab(D.conquistas||[],'conquista(D.conquistas')+flyerCard());
 else{tab='hoje';h=nvHome()}
 v.innerHTML=h;const ch=ID+tab;v.classList.toggle('nvi',nvAnt!==ch);nvAnt=ch;
 const b=document.querySelector('.nav [data-t="avisos"]');if(b)b.classList.toggle('novo',recadoNovo());nvNome()}
// nome em uma linha só: diminui sozinho até caber
function nvNome(){const e=document.querySelector('.nvs');if(e)e.style.setProperty('--u',Math.min(e.clientHeight/556,e.clientWidth/390).toFixed(4)+'px');const b=document.getElementById('nvnm');if(!b)return;const s=b.firstElementChild;b.style.fontSize='73px';const k=b.clientWidth/s.offsetWidth;if(k<1)b.style.fontSize=Math.max(20,Math.floor(73*k*.99))+'px'}
addEventListener('resize',nvNome);if(document.fonts&&document.fonts.load)document.fonts.load('73px Anton').then(nvNome);
{const velho=render0;render0=function(){const on=nvLigado();document.body.classList.toggle('nv',on);if(!on){velho();return}document.querySelector('.nav').classList.remove('hide');nvRender($('#view'))}}
// entrada pela chave do professor (dono vendo a própria sala)
{const velho=entrarSala;entrarSala=function(id){velho(id);nvTurma();if(nvLigado()){nvExemplo();NAVK='';render()}}}
{const velho=painel;painel=function(){document.body.classList.remove('nv');NAVK='';velho()}}
nvTurma();if(nvLigado()){nvExemplo();render()}
