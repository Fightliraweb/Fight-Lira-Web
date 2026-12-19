// Flyer de fim de mês (dez/2026): na última semana do mês o aluno coloca 4 fotos e recebe o cartaz "Camp de <mês> 100%".
// As fotos são tratadas no próprio celular: não vão para o servidor nem ficam guardadas.
const FLY_ORT='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.21.0/dist/';
const FLY_SLOTS=[['Rosto forte','De perto, com expressão'],['Guarda','Da cintura para cima'],['Outro ângulo','De lado ou de braço cruzado'],['Golpe','Chute, joelhada ou soco']];
const FLY_OURO='#ffd046',FLY_ESC='#e18205';
let FLY={f:[null,null,null,null]},FLY_SES=null;
const flyHoje=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const flyIOS=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const flyMes=()=>MESES_N[new Date().getMonth()];
function flyNome(){const F=D&&(D.ficha||D);return String((F&&F.nomeCompleto)||(D&&D.nomeCompleto)||'').trim()}
function flyerAberto(){if(ADMIN||!D||!flyNome())return false;return semanaMes(flyHoje())===4}
function flyerCard(){if(!flyerAberto()||pagTrava())return '';
 return `<div class="card" style="border-color:rgba(255,208,70,.65);background:linear-gradient(160deg,#2a1e05,#121214 62%)"><div class="lab gold">Última semana · 100% concluído</div>
 <div class="mis" style="font-size:25px">Camp de ${flyMes().toLowerCase()} fechado</div>
 <div class="t" style="margin-top:6px;color:#ddd">Coloque 4 fotos suas e receba o seu flyer do mês, pronto para postar.</div>
 <button class="btn gold" style="margin-top:14px" onclick="flyerAbrir()">MONTAR MEU FLYER</button></div>`}
function flyerAbrir(){if(pagTrava()){pagAbrir();return}const m=$('#modal');m.classList.remove('hide');const n=FLY.f.filter(Boolean).length;
 m.innerHTML=`<div class="in"><div class="k">CAMP DE ${flyMes()}</div><h3>Suas 4 fotos</h3>
 <div class="t" style="color:#bbb;font-size:14.5px;line-height:1.45">Cabeça inteira, boa luz e ninguém na frente. Pode ser de treino ou de luta.</div>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0 4px">${FLY_SLOTS.map((s,i)=>{const p=FLY.f[i];return `<label style="position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:170px;border-radius:16px;overflow:hidden;cursor:pointer;text-align:center;padding:10px;border:2px ${p?(p.erro?'solid #ff3b46':'solid #ffd046'):'dashed #4a4a50'};background:#131316${p?` url(${p.u}) center 20%/cover`:''}">
  ${p?'':`<span style="font-size:40px;line-height:1;color:#777;margin-bottom:10px">+</span>`}<b style="position:relative;font-size:15px;${p?'text-shadow:0 1px 6px #000,0 0 12px #000':''}">${s[0]}</b><small style="font-size:12.5px;line-height:1.25;color:${p?(p.erro?'#ff9a9f':'#fff'):'#999'};${p?'text-shadow:0 1px 5px #000,0 0 10px #000':''}">${p?(p.erro||'Tocar para trocar'):s[1]}</small>
  <input type="file" accept="image/*" style="position:absolute;width:1px;height:1px;opacity:0" onchange="flyerFoto(${i},this)"></label>`}).join('')}</div>
 ${D.kids?'<div class="t" style="font-size:13px;color:#bbb;margin-top:8px">Faça junto com seu pai, sua mãe ou seu responsável.</div>':''}
 <button class="btn gold" ${n<4||FLY.f.some(p=>p&&p.erro)?'disabled style="opacity:.45"':''} onclick="flyerMontar()">${n<4?`FALTA${4-n>1?'M':''} ${4-n} FOTO${4-n>1?'S':''}`:FLY.f.some(p=>p.erro)?'TROQUE A FOTO EM VERMELHO':'MONTAR MEU FLYER'}</button>
 <div class="t" style="font-size:12.5px;color:#888;margin-top:8px">Use o Wi-Fi. Suas fotos não saem do seu celular.</div>
 <button class="btn ghost" onclick="fechar()">FECHAR</button></div>`}
function flyerFoto(i,inp){const f=inp.files&&inp.files[0];if(!f)return;if(FLY.f[i])URL.revokeObjectURL(FLY.f[i].u);FLY.f[i]={file:f,u:URL.createObjectURL(f)};flyerAbrir()}
const flyImg=s=>new Promise((ok,no)=>{const k=new Image();k.onload=()=>ok(k);k.onerror=()=>no(new Error('img'));k.src=s});
const flyCv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// ---- rosto: YuNet (mesmo detector usado no teste), roda no celular
async function flyRostos(im){if(!FLY_SES){const ort=await import(FLY_ORT+'ort.wasm.min.mjs');ort.env.wasm.wasmPaths=FLY_ORT;ort.env.wasm.numThreads=1;FLY_SES={ort,s:await ort.InferenceSession.create(new Uint8Array(await (await fetch('rosto.onnx')).arrayBuffer()),{executionProviders:['wasm']})}}
 const N=640,k=N/Math.max(im.width,im.height),c=flyCv(N,N),x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,N,N);x.drawImage(im,0,0,im.width*k,im.height*k);
 const d=x.getImageData(0,0,N,N).data,t=new Float32Array(3*N*N);for(let i=0,j=0;i<N*N;i++,j+=4){t[i]=d[j+2];t[i+N*N]=d[j+1];t[i+2*N*N]=d[j]}
 const r=await FLY_SES.s.run({[FLY_SES.s.inputNames[0]]:new FLY_SES.ort.Tensor('float32',t,[1,3,N,N])}),R=[];
 for(const s of [8,16,32]){const n=N/s,cl=r['cls_'+s].data,ob=r['obj_'+s].data,bb=r['bbox_'+s].data,kp=r['kps_'+s].data;
  for(let i=0;i<n*n;i++){const sc=Math.sqrt(Math.min(1,Math.max(0,cl[i]))*Math.min(1,Math.max(0,ob[i])));if(sc<.5)continue;const gx=i%n,gy=(i/n)|0,cx=(gx+bb[i*4])*s,cy=(gy+bb[i*4+1])*s,w=Math.exp(bb[i*4+2])*s,h=Math.exp(bb[i*4+3])*s,P=[];
   for(let q=0;q<5;q++)P.push((gx+kp[i*10+q*2])*s/k,(gy+kp[i*10+q*2+1])*s/k);R.push({sc,x:(cx-w/2)/k,y:(cy-h/2)/k,w:w/k,h:h/k,P})}}
 R.sort((a,b)=>b.sc-a.sc);const K=[];for(const a of R){if(K.every(b=>{const iw=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),ih=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);return iw<=0||ih<=0||iw*ih<.3*Math.min(a.w*a.h,b.w*b.h)}))K.push(a)}
 return K.map(a=>Object.assign(a,{yaw:(a.P[4]-(a.P[0]+a.P[2])/2)/a.w}))}
// ---- escolhe a pessoa, confere a foto e guarda só o recorte
function flyPessoa(cut,rostos,slot){const w=cut.width,h=cut.height,x=cut.getContext('2d',{willReadFrequently:true}),I=x.getImageData(0,0,w,h),d=I.data;
 for(let j=3;j<d.length;j+=4){const v=(d[j]-40)*255/185;d[j]=v<0?0:v>255?255:v}x.putImageData(I,0,0);
 const al=(a,b)=>d[(Math.min(h-1,Math.max(0,b|0))*w+Math.min(w-1,Math.max(0,a|0)))*4+3]/255;let F=null,m=0;
 for(const r of rostos||[]){const s=r.w*r.h*al(r.x+r.w/2,r.y+r.h/2);if(s>m){m=s;F=r}}
 let x0=w,x1=0,y0=h,y1=0,n=0;for(let b=0;b<h;b+=3)for(let a=0;a<w;a+=3)if(d[(b*w+a)*4+3]>120){n++;if(a<x0)x0=a;if(a>x1)x1=a;if(b<y0)y0=b;if(b>y1)y1=b}
 if(n*9<w*h*.015)throw {slot,msg:'Não achei você nessa foto'};
 if(!F){if(rostos&&slot<3)throw {slot,msg:'O rosto não aparece bem'};// golpe de longe ou detector fora do ar: estima pela altura do corpo
  const fh=Math.max((y1-y0)*(slot===3?.13:.24),40);let sx=0,q=0;for(let b=y0;b<y0+fh;b+=2)for(let a=x0;a<x1;a+=2)if(al(a,b)>.5){sx+=a;q++}const cx=q?sx/q:(x0+x1)/2;F={x:cx-fh*.36,y:y0+fh*.25,w:fh*.72,h:fh,yaw:0,est:1}}
 if(!F.est){let t=0,q=0;for(let a=F.x;a<F.x+F.w;a+=2){t+=al(a,1);q++}if(t/q>.5&&F.y<F.h*.35)throw {slot,msg:'A cabeça está cortada'};if(F.h<(slot===0?130:slot===3?34:60))throw {slot,msg:'O rosto está muito longe'}}
 const L=[];for(let b=Math.max(0,F.y|0);b<F.y+F.h&&b<h;b+=3)for(let a=Math.max(0,F.x|0);a<F.x+F.w&&a<w;a+=3){const j=(b*w+a)*4;if(d[j+3]>200)L.push(.3*d[j]+.59*d[j+1]+.11*d[j+2])}
 L.sort((a,b)=>a-b);const med=L.length?L[L.length>>1]:110;if(!F.est&&med<32)throw {slot,msg:'A foto está muito escura'};
 const col=a=>{let m=0;for(let b=0;b<h;b+=4)if(al(a,b)>.5)m++;return m*4>h*.05},lin=b=>{let m=0;for(let a=0;a<w;a+=4)if(al(a,b)>.5)m++;return m*4>w*.05};
 let tp=h;for(let b=0;b<h&&tp===h;b+=2)for(let a=Math.max(0,F.x|0);a<F.x+F.w;a+=3)if(al(a,b)>.6){tp=b;break}
 return {cut,F,med,tp,cE:col(2),cD:col(w-3),cB:lin(h-3)}}
// ---- luz, cor e corte suave: rosto e corpo ficam como são
function flyTrata(p,s){const w=Math.max(1,Math.round(p.cut.width*s)),h=Math.max(1,Math.round(p.cut.height*s)),c=flyCv(w,h),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(p.cut,0,0,w,h);
 const I=x.getImageData(0,0,w,h),d=I.data,g=Math.max(.78,Math.min(1.6,.47/Math.max(.05,p.med/255))),T=new Float32Array(256);
 for(let i=0;i<256;i++){let v=i/255;v=g>1?1-Math.pow(1-v,g):v*g;T[i]=Math.max(0,Math.min(1,(v-.5)*1.1+.51))}
 for(let j=0;j<d.length;j+=4){if(!d[j+3])continue;const a=T[d[j]],b=T[d[j+1]],e=T[d[j+2]],L=.3*a+.59*b+.11*e;d[j]=255*(a*.92+.08*Math.min(1,L*1.7));d[j+1]=255*(b*.92+.08*L*1.25);d[j+2]=255*(e*.92+.08*L*.45)}
 x.putImageData(I,0,0);x.globalCompositeOperation='destination-in';const fd=(a,b,a1,b1)=>{const q=x.createLinearGradient(a,b,a1,b1);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.5,'rgba(0,0,0,.6)');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,w,h)};
 if(p.cE)fd(0,0,w*.2,0);if(p.cD)fd(w,0,w*.8,0);if(p.cB)fd(0,h,0,h*.84);return c}
function flyTexto(x,t,px,by,esp,inc){x.save();x.translate(px,by);x.transform(1,0,-inc,1,0,0);let w=0;for(const c of t)w+=x.measureText(c).width+esp;let a=-(w-esp)/2;x.textAlign='left';const r=[];for(const c of t){r.push([c,a]);a+=x.measureText(c).width+esp}return {d:f=>{for(const [c,q] of r)f(c,q)},fim:()=>x.restore(),w:w-esp}}
function flyCabe(x,t,larg,max,min){let s=max;x.font=s+'px Anton';while(x.measureText(t).width>larg&&s>min){s-=4;x.font=s+'px Anton'}return s}
async function flyDesenha(P,nome,comp){await Promise.all([document.fonts.load('80px Anton','AÇÃO')]);const [bg,br]=await Promise.all([flyImg('flyer-fundo.jpg'),flyImg('brasao-flyer.webp')]);
 const W=1080,H=1920,cv=flyCv(W,H),x=cv.getContext('2d');let g;const som=(c,b,ox,oy)=>{x.shadowColor=c;x.shadowBlur=b;x.shadowOffsetX=ox||0;x.shadowOffsetY=oy||0},sem=()=>som('transparent',0);
 x.drawImage(bg,0,0,W,H);
 let p=nome.toUpperCase().split(/\s+/).filter(t=>t&&!/^(DE|DA|DO|DAS|DOS|E)$/.test(t));const nm=p.length>2?p[0]+' '+p[p.length-1]:p.join(' '),sob=p[p.length-1];
 // sobrenome gigante atrás da cabeça
 {const c=flyCv(W,H),k=c.getContext('2d'),s=flyCabe(k,sob,1000,600,150),by=300+s*.87;k.textAlign='center';k.fillStyle='rgba(255,208,70,.5)';k.fillText(sob,540,by);k.shadowColor=FLY_ESC;k.shadowBlur=26;k.strokeStyle='rgba(255,236,170,.85)';k.lineWidth=3;k.strokeText(sob,540,by);
  k.shadowBlur=0;k.globalCompositeOperation='destination-in';g=k.createLinearGradient(0,by-s*.6,0,by+s*.15);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,.14)');k.fillStyle=g;k.fillRect(0,0,W,H);x.drawImage(c,0,0)}
 // posições: rosto forte gigante atrás; as outras na frente, olhando para dentro
 let [a,b,c,d]=P;if(b.F.yaw-c.F.yaw<-.04)[b,c]=[c,b];const gx=a.F.yaw>.04?580:500;
 const Q=[[a,gx,590,455,2.4,1],[b,270,985,250,2.2],[c,845,980,245,2.2],[d,560,1065,d.F.est?145:185,2]];
 const ac=flyCv(W,H),ax=ac.getContext('2d',{willReadFrequently:true});let GG=null;const cab=[];
 Q.forEach(([q,fx,fy,fh,mx,fundo])=>{const s=Math.min(fh/q.F.h,mx),t=flyTrata(q,s),X=fx-s*(q.F.x+q.F.w/2),Y0=fy-s*(q.F.y+q.F.h/2),Y=Y0+(fundo?Math.max(0,Math.min(90,325-(Y0+q.tp*s))):0),c=flyCv(W,H),k=c.getContext('2d');k.drawImage(t,X,Y);
  // contorno de luz só em cima
  const r=flyCv(W,H),z=r.getContext('2d');z.drawImage(c,0,0);z.globalCompositeOperation='source-in';z.fillStyle='#ffe9b0';z.fillRect(0,0,W,H);z.globalCompositeOperation='destination-out';z.shadowColor='#000';z.shadowBlur=fh/24;z.shadowOffsetY=fh/26;z.drawImage(c,0,0);z.shadowColor='transparent';z.globalCompositeOperation='destination-in';g=z.createLinearGradient(0,fy-fh*.7,0,fy+fh*.5);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');z.fillStyle=g;z.fillRect(0,0,W,H);
  k.globalCompositeOperation='source-atop';k.globalAlpha=.32;k.drawImage(r,0,0);k.globalAlpha=1;
  k.globalCompositeOperation='destination-in';const fi=fundo?fy+fh*1.75:1400;g=k.createLinearGradient(0,fi-fh*.8,0,fi);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');k.fillStyle=g;k.fillRect(0,0,W,H);
  if(fundo){som('rgba(255,190,60,.55)',70);x.drawImage(c,0,0)}else{som('rgba(0,0,0,.75)',34,0,12);x.drawImage(c,0,0)}sem();r.width=t.width=1;const fc=[X+s*(q.F.x+q.F.w/2),Y+s*(q.F.y+q.F.h/2),q.F.w*s,q.F.h*s];if(fundo)GG={c,fc};else{ax.drawImage(c,0,0);cab.push(fc);c.width=1}});
 // luva ou braço levantado cobrindo o rosto grande: passa para trás da cabeça
 {const [fx,fy,fw,fh]=GG.fc,X=Math.max(0,fx-fw/2|0),Y=Math.max(0,fy-fh/2|0),d2=ax.getImageData(X,Y,Math.max(1,Math.min(W-X,fw|0)),Math.max(1,fh*.86|0)).data;let n=0;for(let j=3;j<d2.length;j+=16)if(d2[j]>120)n++;
  if(n*16/d2.length>.05){const c=GG.c,k=c.getContext('2d'),el=(x0,y0,rx,ry,op)=>{k.save();k.globalCompositeOperation=op;if(op==='destination-in'){const m=flyCv(W,H),z=m.getContext('2d');z.translate(x0,y0);z.scale(rx,ry);const q=z.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'#000');q.addColorStop(.93,'#000');q.addColorStop(1,'rgba(0,0,0,0)');z.fillStyle=q;z.beginPath();z.arc(0,0,1,0,7);z.fill();k.drawImage(m,0,0);m.width=1}else{k.translate(x0,y0);k.scale(rx,ry);const q=k.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'#000');q.addColorStop(.9,'#000');q.addColorStop(1,'rgba(0,0,0,0)');k.fillStyle=q;k.beginPath();k.arc(0,0,1,0,7);k.fill()}k.restore()};
   el(fx,fy-fh*.12,fw*1.15,fh*.74,'destination-in');for(const h of cab)el(h[0],h[1]-h[3]*.1,h[2]*.85,h[3]*.8,'destination-out');som('rgba(0,0,0,.6)',22);x.drawImage(c,0,0);sem()}GG.c.width=ac.width=1}
 g=x.createLinearGradient(0,1160,0,1420);g.addColorStop(0,'rgba(6,5,4,0)');g.addColorStop(1,'rgba(6,5,4,.93)');x.fillStyle=g;x.fillRect(0,1160,W,H);g=x.createLinearGradient(0,0,0,330);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,330);
 // topo
 const bw=128*br.width/br.height;x.drawImage(br,262-bw/2,181,bw,128);x.font='74px Anton';x.fillStyle='#fff';som('rgba(0,0,0,.8)',16);let t=flyTexto(x,'RAIO-X DO ATLETA',605,272,4,.12);t.d((c,q)=>x.fillText(c,q,0));t.fim();sem();
 // nome com relevo
 const s=flyCabe(x,nm,880,178,84),hh=s*.87;t=flyTexto(x,nm,540,1436,0,.16);som('rgba(0,0,0,.9)',22,6,9);x.fillStyle='#5e3602';t.d((c,q)=>x.fillText(c,q+6,6));som('rgba(225,130,5,.55)',46);t.d((c,q)=>x.fillText(c,q+3,3));sem();g=x.createLinearGradient(0,-hh,0,0);g.addColorStop(0,'#fff');g.addColorStop(.5,FLY_OURO);g.addColorStop(1,FLY_ESC);x.fillStyle=g;t.d((c,q)=>x.fillText(c,q,0));t.fim();
 const pol=(v,c)=>{x.fillStyle=c;x.beginPath();v.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fill()};
 pol([[182,1460],[918,1460],[905,1520],[169,1520]],'#d7161c');x.font='42px Anton';x.fillStyle='#fff';t=flyTexto(x,'TREINO CONCLUÍDO',544,1507,5,.12);t.d((c,q)=>x.fillText(c,q,0));t.fim();
 // mês: todo aluno fecha em 100%
 x.font='34px Anton';x.fillStyle='#fff';const cm=comp?'CAMP DO COMPETIDOR':'CAMP DE '+flyMes();t=flyTexto(x,cm,0,1582,2,.1);const wm=t.w;t.fim();t=flyTexto(x,cm,188+wm/2,1582,2,.1);t.d((c,q)=>x.fillText(c,q,0));t.fim();
 x.font='62px Anton';x.fillStyle=FLY_OURO;t=flyTexto(x,'100%',868,1590,0,.1);t.d((c,q)=>x.fillText(c,q,0));t.fim();
 FASES.forEach((n,i)=>{const X=142+i*202,hb=14+i*9;pol([[X+6,1658-hb],[X+192,1658-hb],[X+186,1658],[X,1658]],i===3?FLY_OURO:'#c8181e');x.font='25px Anton';x.fillStyle=i===3?FLY_OURO:'#fff';x.textAlign='center';x.fillText(n,X+95,1694)});
 return new Promise((ok,no)=>cv.toBlob(b=>b?ok(b):no(new Error('imagem')),'image/jpeg',.93))}
async function flyerMontar(){const m=$('#modal'),fs=FLY.f.map(p=>p.file);
 m.innerHTML=`<div class="in"><div class="k">CAMP DE ${flyMes()}</div><h3>Montando seu flyer</h3><div class="fpb"><i id="fpi"></i></div><div class="t" id="fpt">Preparando...</div><div class="t" style="color:#888;font-size:13px;margin-top:10px">Leva de 1 a 3 minutos. Não feche o app.</div></div>`;
 const bar=(p,t)=>{const i=$('#fpi'),q=$('#fpt');if(i)i.style.width=Math.max(3,Math.min(100,p))+'%';if(q&&t)q.textContent=t};
 try{const P=[];
  if(!BGR){bar(3,'Baixando o recortador...');BGR=await import('https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm')}
  for(let i=0;i<4;i++){const ba=5+i*22;bar(ba,`Foto ${i+1} de 4: ${FLY_SLOTS[i][0].toLowerCase()}`);let src;try{src=await fotoReduz(fs[i],flyIOS()?1000:1400)}catch(e){throw {slot:i,msg:'Não abriu essa foto'}}
   const u=URL.createObjectURL(src),im=await flyImg(u);let R=null;try{R=await flyRostos(im)}catch(e){console.warn('rosto',e)}
   const o={output:{format:'image/png'},progress:(k,c,t)=>{if(/^fetch/.test(k)&&t)bar(ba+c/t*8,c<t?'Baixando o recortador... '+Math.round(c/t*100)+'%':`Recortando a foto ${i+1} de 4`)}};if(flyIOS())o.model='isnet_quint8';
   const out=await BGR.removeBackground(src,o),v=URL.createObjectURL(out),ci=await flyImg(v),c=flyCv(ci.width,ci.height);c.getContext('2d').drawImage(ci,0,0);URL.revokeObjectURL(u);URL.revokeObjectURL(v);P.push(flyPessoa(c,R,i))}
  bar(95,'Finalizando a arte...');blobAtual=await flyDesenha(P,flyNome(),!!D.comp);const u=URL.createObjectURL(blobAtual);
  m.innerHTML=`<div class="in burst"><div class="k">CAMP DE ${flyMes()}</div><h3>100% concluído</h3><img src="${u}" alt="" style="box-shadow:0 0 40px rgba(0,0,0,.6)">
  <div class="t" style="text-align:center;margin-top:12px">No story, marque <b>@lira_personal7</b> para a gente repostar.</div>
  <button class="btn gold" onclick="compartilhar('fight-lira-flyer.jpg')">POSTAR NOS STORIES</button><a class="btn ghost" href="${u}" download="fight-lira-flyer.jpg" style="text-decoration:none">GUARDAR A IMAGEM</a>
  <button class="btn ghost" onclick="flyerAbrir()">TROCAR FOTOS</button><button class="btn ghost" onclick="fechar()">FECHAR</button></div>`}
 catch(e){if(e&&e.slot!=null){FLY.f[e.slot].erro=e.msg;flyerAbrir();return}console.error(e);BGR=null;
  m.innerHTML=`<div class="in"><h3>Seu celular não conseguiu montar</h3><div class="t">Mande as 4 fotos para o professor que ele te devolve o flyer pronto.</div><a class="btn" style="text-decoration:none" target="_blank" href="https://wa.me/553599101762?text=${encodeURIComponent('Professor, quero o meu flyer do Camp de '+flyMes().toLowerCase()+'. Vou mandar as minhas 4 fotos.')}">MANDAR NO WHATSAPP</a><button class="btn ghost" onclick="flyerAbrir()">TENTAR DE NOVO</button><button class="btn ghost" onclick="fechar()">FECHAR</button></div>`}}
