// Vida no app do Personal (jan/2027): hora da aprovação, boneco vivo, caminho até o teste e primeira tela em movimento.
// Só vale onde elOn() vale (EL_IDS, em elite.js). Nada aqui grava no banco: o que o aluno já viu fica guardado no celular dele.
const vdCalmo=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const vdExemplo=()=>D.alunoId===NV_EXEMPLO&&nvEx.notas;

// ---- 1. a hora da aprovação
let vdCtx=null,vdAdiado='',vdVez=0,vdT=[];
// gongo feito na hora, sem arquivo de som. Precisa do toque do aluno para o celular liberar.
function vdGongo(ctx,t0){const s=ctx.createGain(),c=ctx.createDynamicsCompressor();s.gain.value=.5;s.connect(c);c.connect(ctx.destination);
 [[1,.5,4.2],[1.005,.3,3.8],[1.52,.32,3],[2.03,.34,2.6],[2.71,.24,1.9],[3.47,.2,1.4],[4.6,.13,.9],[6.1,.08,.5]].forEach(([r,g,d])=>{const o=ctx.createOscillator(),e=ctx.createGain();o.frequency.setValueAtTime(196*r*1.012,t0);o.frequency.exponentialRampToValueAtTime(196*r,t0+.25);e.gain.setValueAtTime(.0001,t0);e.gain.exponentialRampToValueAtTime(g,t0+.008);e.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(e);e.connect(s);o.start(t0);o.stop(t0+d+.05)});
 const n=ctx.sampleRate*.09|0,b=ctx.createBuffer(1,n,ctx.sampleRate),q=b.getChannelData(0);for(let i=0;i<n;i++)q[i]=(Math.random()*2-1)*(1-i/n)**3;const u=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();f.type='bandpass';f.frequency.value=1500;f.Q.value=.7;g.gain.value=.5;u.buffer=b;u.connect(f);f.connect(g);g.connect(s);u.start(t0)}
function vdToca(){try{vdCtx=vdCtx||new (window.AudioContext||window.webkitAudioContext)();const v=()=>vdGongo(vdCtx,vdCtx.currentTime+.03);vdCtx.state==='suspended'?vdCtx.resume().then(v):v()}catch(e){}try{navigator.vibrate&&navigator.vibrate([70,50,260])}catch(e){}}
const vdChave=()=>'camp-verdes|'+D.alunoId;
// procura golpe que ficou verde desde a última vez que o aluno abriu
function vdConfere(){if(!elOn()||!D.programa||document.getElementById('vda')||!$('#modal').classList.contains('hide'))return;
 if(ADMIN&&D.alunoId!==NV_EXEMPLO)return;
 if(vdExemplo()){if(!store.get('camp-vida-demo'))vdDemo();return}
 const V=elVerdes(),k=v=>v.g+':'+v.x,ja=store.get(vdChave());let N;
 if(!ja){const h=new Date(),hj=String(h.getDate()).padStart(2,'0')+'/'+String(h.getMonth()+1).padStart(2,'0');N=V.filter(v=>v.d===hj)}// primeira vez: só comemora o de hoje
 else N=V.filter(v=>!ja.includes(k(v)));
 const sig=N.map(k).join();if(!N.length){store.set(vdChave(),V.map(k));return}
 if(sig===vdAdiado)return;
 const v=N[0],h=((D.historico||{})[`mt:${v.g}:${v.x}`]||[]).map(e=>e[1]),antes=h.length>1?h[h.length-2]:1;
 vdAbre({g:v.g,et:v.et,d:v.d,antes:antes===2?2:1,mais:N.length-1,sig,ok:()=>store.set(vdChave(),V.map(k))})}
function vdDemo(){const h=new Date();vdAbre({g:'sok_ngat',et:'na manopla',d:String(h.getDate()).padStart(2,'0')+'/'+String(h.getMonth()+1).padStart(2,'0'),antes:1,mais:0,ex:true,ok:()=>store.set('camp-vida-demo',1)})}
let vdA=null;
function vdAbre(A){const r=elGolpe(A.g);if(!r)return;vdA=A;const zi=NV_Z.findIndex(z=>z.c.includes(r.c.id)),z=NV_Z[zi],sf=zi===2?'s':'',im=(f,c)=>`<image href="n/${f}.webp" x="2" y="98" width="373.33" height="560" class="${c||''}"/>`,h=z?z.hit[0]:[195,330];
 A.tec=/^(base|defesa|clinch)$/.test(r.c.id);A.nome=elNomeG(A.g);
 const e=document.createElement('div');e.id='vda';e.className='a'+A.antes+(z?'':' sz');e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label','O professor avaliou você');
 e.innerHTML=`<div class="lz"></div><div class="bo" style="transform-origin:${(h[0]/390*100).toFixed(1)}% ${((h[1]-90)/570*100).toFixed(1)}%"><svg viewBox="0 90 390 570" aria-hidden="true">${im('corpo')}${z?im('z'+zi+(A.antes===2?'y':'r')+sf,'an1')+im('z'+zi+'g'+sf,'an2'):''}<image href="n/brasao-p.webp" width="35.4" height="44" transform="translate(170.7 378) rotate(9) skewY(-4) translate(-17.7 -22)"/></svg></div><div class="on"></div><div class="vs"></div>
 <div class="tx">${A.ex?'<span class="elx">Exemplo</span>':''}<small>O professor avaliou você</small><h2>${esc(A.nome)}</h2><p aria-live="polite"><span class="p1">${esc(A.et.charAt(0).toUpperCase()+A.et.slice(1))}</span><span class="p2">Aprovado ${esc(A.et)}</span></p></div>
 <div class="ct"></div><div class="ac"><button class="elcta" id="vdv" onclick="vdMostra()">Ver resultado</button><button class="elb lg" onclick="vdFecha()">Ver depois</button></div>`;
 document.body.appendChild(e);document.body.style.overflow='hidden';requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add('in')));e.tabIndex=-1;e.focus({preventScroll:true});
 const T=fonteTreino()||{nome:D.nomeCompleto||D.nome,foto:D.foto};A.img=elAprovado(T,{nome:A.nome,etapa:A.et,data:A.d,tec:A.tec}).then(b=>({b,u:URL.createObjectURL(b)})).catch(x=>{console.error(x);return null})}
async function vdMostra(){const e=$('#vda'),A=vdA,vez=++vdVez;if(!e||e.classList.contains('ok'))return;vdToca();A.visto=true;A.ok();e.classList.add('ok');e.querySelector('.ac').innerHTML='';
 const [I]=await Promise.all([A.img,new Promise(r=>vdT.push(setTimeout(r,vdCalmo()?600:2100)))]);if(vez!==vdVez||!$('#vda'))return;
 if(I){blobAtual=I.b;A.u=I.u;e.querySelector('.ct').innerHTML=`<img src="${I.u}" alt="Cartaz dourado do golpe aprovado">`;e.classList.add('ca')}
 e.querySelector('.ac').innerHTML=(I?`<button class="elcta" id="vdv" onclick="vdPosta()">Postar nos stories</button>`:'')+`<button class="elb lg" onclick="vdFecha()">${A.mais?`Fechar e ver ${A.mais>1?'os outros '+A.mais+' aprovados':'o outro aprovado'}`:'Fechar'}</button>`}
function vdPosta(){if(pagTrava()){vdFecha();pagAbrir();return}compartilhar('fight-lira-golpe-aprovado.jpg')}
function vdFecha(){const e=$('#vda'),A=vdA;vdVez++;vdT.forEach(clearTimeout);vdT=[];if(!e)return;if(!A.visto)vdAdiado=A.sig||'x';if(A.ex)store.set('camp-vida-demo',1);e.classList.remove('in');document.body.style.overflow='';e.id='';setTimeout(()=>{e.remove();if(A.u)URL.revokeObjectURL(A.u)},320);if(A.visto&&A.mais)ir('postar')}
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#vda'))vdFecha()});

// ---- 2. o boneco vivo: o corpo respira e a parte ruim pulsa. Camadas separadas para não pesar no celular.
function vdBoneco(){const cx=document.querySelector('.nvx .cx'),sv=cx&&cx.querySelector('svg');if(!sv)return;const S=NV_Z.map(nvZona);let P=S.map((s,i)=>s===1?i:-1).filter(i=>i>=0);
 if(!P.length){const f=nvFoco().go,i=NV_Z.findIndex(z=>f==='zona:'+z.k);if(i>=0&&S[i]&&S[i]<3)P=[i]}
 const d=document.createElement('div');d.className='vbr';const fig=sv.cloneNode(true);fig.querySelectorAll('.z,text,path').forEach(n=>n.remove());fig.removeAttribute('role');fig.removeAttribute('aria-label');fig.setAttribute('aria-hidden','true');
 sv.querySelectorAll('image,ellipse[stroke],defs').forEach(n=>n.remove());d.appendChild(fig);
 if(P.length){const p=document.createElement('div');p.className='vpu';p.innerHTML=`<svg viewBox="${sv.getAttribute('viewBox')}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${P.map(i=>`<image href="n/z${i}${NV_ST[S[i]][2]}${i===2&&!S[3]?'s':''}.webp" x="2" y="98" width="373.33" height="560"/>`).join('')}</svg>`;d.appendChild(p);
  P.forEach(i=>{const t=sv.querySelectorAll('.z')[i],c=t&&t.querySelector('circle');if(!c)return;const a=document.createElementNS('http://www.w3.org/2000/svg','circle');['cx','cy'].forEach(k=>a.setAttribute(k,c.getAttribute(k)));a.setAttribute('r','5');a.setAttribute('fill','none');a.setAttribute('stroke',NV_ST[S[i]][1]);a.setAttribute('class','vha');a.style.transformOrigin=`${c.getAttribute('cx')}px ${c.getAttribute('cy')}px`;c.before(a)})}
 cx.insertBefore(d,sv)}

// ---- 3. o caminho até o teste: um passo por treino
function vdPassos(){const T=elTeste();if(!T)return null;const L=D.presencasDias||[],P=D.presencas||[],mes=T.dia.slice(0,7),hj=nvEx.pres&&L.length?L[L.length-1]:elIso(new Date()),DN=['dom','seg','ter','qua','qui','sex','sab'],tr=String(D.dias||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),R=[];
 L.forEach((k,i)=>{if(k.slice(0,7)===mes&&k<T.dia)R.push({k,s:P[i]==='f'?'f':'p'})});
 for(let d=elDt(mes+'-01');elIso(d)<T.dia;d.setDate(d.getDate()+1)){const k=elIso(d);if(k>=hj&&!L.includes(k)&&tr.includes(DN[d.getDay()]))R.push({k,s:''})}
 return {T,R:R.sort((a,b)=>a.k.localeCompare(b.k))}}
function vdTrilha(toca){const Q=vdPassos();if(!Q)return '';const {T,R}=Q,N=R.length,falta=R.filter(r=>!r.s).length,C=5,x0=32,s=70.5,g=62,y0=20,ult=R.map(r=>r.s).lastIndexOf('p'),prox=R.findIndex(r=>!r.s),lin=Math.ceil(N/C),arc=Math.PI*g/2;
 const pos=i=>{const r=Math.floor(i/C),c=i%C;return [x0+(r%2?C-1-c:c)*s,y0+r*g]},yT=y0+(lin-1)*g+88,esq=lin%2===0;
 let p=`M${x0} ${y0}`;for(let r=0;r<lin;r++){const dir=r%2===0,xf=dir?x0+4*s:x0;p+=`H${xf}`;if(r<lin-1)p+=`a${g/2} ${g/2} 0 0 ${dir?1:0} 0 ${g}`;else p+=`a32 44 0 0 ${dir?1:0} 0 88`}
 if(!N)p=`M${x0} ${y0}V${yT}`;
 const an=Math.max(0,prox<0?N-1:ult),le=N&&ult>=0?Math.floor(an/C)*(4*s+arc)+(an%C)*s:0,xa=N&&!esq?302:44,xb=N&&!esq?44:302,nv=T.nivel,hoje=Math.round((elDt(T.dia)-elDt(elIso(new Date())))/864e5);
 return `${elH('Caminho do teste',falta?`${falta>1?'faltam':'falta'} ${falta} treino${falta>1?'s':''}`:hoje===0?'é hoje':hoje===1?'é amanhã':'')}<${toca?'button onclick="ir(\'teste\')"':'div'} class="vtr" aria-label="${R.filter(r=>r.s==='p').length} treinos feitos, ${falta} até o teste de ${elBr(T.dia)}"><svg viewBox="0 0 346 ${yT+64}" aria-hidden="true">
 <path d="${p}" class="t0"/>${le?`<path d="${p}" class="t1" style="stroke-dasharray:${le.toFixed(1)} 4000;--l:${le.toFixed(1)}"/>`:''}
 <line x1="${xa}" y1="${yT}" x2="${xb}" y2="${yT}" class="t2"/>
 ${R.map((r,i)=>{const [x,y]=pos(i);return `<g class="n${r.s?' '+r.s:''}${i===prox?' px':''}" style="transform-origin:${x}px ${y}px;animation-delay:${(.15+Math.min(i,an)*.09).toFixed(2)}s">${i===prox?`<circle cx="${x}" cy="${y}" r="17" class="ha" style="transform-origin:${x}px ${y}px"/>`:''}<circle cx="${x}" cy="${y}" r="17" class="c"/><text x="${x}" y="${y+5}">${+r.k.slice(8)}</text></g>`}).join('')}
 <circle cx="${xa}" cy="${yT}" r="40" class="g"/><text x="${xa}" y="${yT+8}" class="gi">${EL_NIVEIS[nv-1]}</text><text x="${xa}" y="${yT+24}" class="gm">min</text><text x="${xa}" y="${yT+60}" class="gl">Teste ${elBr(T.dia)}</text>
 ${nv<3?`<circle cx="${xb}" cy="${yT}" r="27" class="b"/><text x="${xb}" y="${yT+12}" class="bi">${nv+1}</text><text x="${xb}" y="${yT+60}" class="bl">Nível ${nv+1}</text>`:''}</svg></${toca?'button':'div'}>`}

// ---- 4. primeira tela com vida: números sobem e uma luz passa pelo brasão
function vdNumeros(v){if(vdCalmo())return;v.querySelectorAll('.elt .nu b:not(.ix),.eltt .gi,.elmx .g b').forEach(b=>{const t=b.firstChild;if(!t||t.nodeType!==3)return;const n=parseInt(t.nodeValue,10);if(!n||n<2)return;const t0=performance.now(),du=900;t.nodeValue='0';const f=a=>{const k=Math.min(1,Math.max(0,(a-t0)/du));t.nodeValue=String(Math.round(n*(1-(1-k)**3)));if(k<1&&b.isConnected)requestAnimationFrame(f);else t.nodeValue=String(n)};requestAnimationFrame(f)})}
function vdLuz(v){const b=v.querySelector('.elt .br');if(!b)return;const d=document.createElement('div');d.className='brz';d.innerHTML='<i></i>';b.after(d)}

// ---- encaixe: roda depois de cada tela montada
function vdPos(v){const nova=v.classList.contains('nvi');vdLuz(v);vdBoneco();if(nova)vdNumeros(v);clearTimeout(vdPos.t);vdPos.t=setTimeout(()=>{if(D&&/^(hoje|tec|evol)$/.test(tab))vdConfere()},nova?1300:200)}
