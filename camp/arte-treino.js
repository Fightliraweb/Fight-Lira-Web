// Cartaz Raio-X do Atleta (v3, dez/2026): usado pelo app do aluno (index.html) e pelo painel do professor.
// A cor e a porcentagem seguem a SEMANA DO MÊS (camp), não a presença. Sem ctx.filter: funciona também no iPhone.
const FASES=['PREPARAÇÃO','DISCIPLINA','DOMÍNIO','VITÓRIA'];
const MESES_N=['JANEIRO','FEVEREIRO','MARÇO','ABRIL','MAIO','JUNHO','JULHO','AGOSTO','SETEMBRO','OUTUBRO','NOVEMBRO','DEZEMBRO'];
const SEMANAS=[
 {cor:'vermelho',ac:'#ff2a33',g1:'236,28,38',g2:'120,6,14',tint:[255,60,60],rim:[255,50,55],nome:[[0,'#ffffff'],[.6,'#ffffff'],[1,'#ffc9c9']]},
 {cor:'bronze',ac:'#e08a4e',g1:'190,88,36',g2:'84,34,12',tint:[225,130,75],rim:[255,140,75],nome:[[0,'#ffe0c8'],[.48,'#d98a52'],[1,'#8a4620']]},
 {cor:'prata',ac:'#dfe6ee',g1:'150,164,182',g2:'58,66,78',tint:[205,215,230],rim:[225,235,255],nome:[[0,'#ffffff'],[.45,'#cfd6de'],[1,'#7f8a96']]},
 {cor:'ouro',ac:'#ffcf5c',g1:'232,172,44',g2:'116,76,8',tint:[255,205,100],rim:[255,208,95],nome:[[0,'#fff6cf'],[.48,'#ffd15c'],[1,'#b27a12']]}];
// enquadramento feito à mão (s escala, l esquerda, top topo da cabeça, h rosto, st força da luz). Foto nova cai no automático.
const QUADROS=[
 [/dayane-romao-hero/,{s:1.3,l:94,top:101,h:[515,290],st:1,ex:0}],
 [/douglas-22c93f9d-hero/,{s:1.12,l:-22,top:139,h:[480,340],st:.2,ss:80}],
 [/joao-antonio-4f615e34-hero/,{s:1.15,l:30,top:122,h:[480,330],st:.5}],
 [/giovanne-af640ffc-hero/,{s:1.2,l:32,top:196,h:[260,420],st:0,dy:95}],
 [/yarlo-6794c9c3-hero/,{s:1,l:204,top:120,h:[480,400],st:0,dy:45}],
 [/1238e5ab-121d-45d2-b19f-291769d5ceb9-9019ddc7-hero/,{s:1.5,l:-241,top:220,h:[616,360],st:1}],
 [/otavio-ramos-hero/,{s:1.157,l:19,top:116,h:[590,330],st:.3,dy:40,ss:84,ny:.93}],// ny: encolhe a altura do nome para o acento não encostar no título
 [/erick2-hero/,{s:1.08,l:0,top:16,raw:1}],// foto do Erick: não mexer
 [/luis-hero/,{s:.86,l:341,top:0,raw:1,dy:10}]];// foto do Caçador: não mexer
// semana do mês de segunda a domingo; começo de mês com menos de 4 dias junta com a semana seguinte
function semanaMes(dia){const y=+dia.slice(0,4),m=+dia.slice(5,7),d=+dia.slice(8,10),w=new Date(y,m-1,1).getDay();let f=w===0?1:8-w;if(f<4)f+=7;return d<=f?1:Math.min(4,1+Math.ceil((d-f)/7))}
function txtSp(x,t,px,py,sp,align){// texto com espaçamento entre letras
 let w=0;for(const ch of t)w+=x.measureText(ch).width+sp;w-=sp;let cx=align==='right'?px-w:align==='center'?px-w/2:px;
 const a=x.textAlign;x.textAlign='left';for(const ch of t){x.fillText(ch,cx,py);cx+=x.measureText(ch).width+sp}x.textAlign=a;return w}
function nomePartes(n){const p=String(n||'').trim().toUpperCase().split(/\s+/).filter(Boolean);if(p.length<2)return [p[0]||'ATLETA',''];
 let b=p[1];if(/^(DE|DA|DO|DAS|DOS|E)$/.test(b)&&p[2])b+=' '+p[2];return p[0].length<=3?[p[0]+' '+b,'']:[p[0],b]}
function borra(src,w,h,sig){// desfoque por caixas, 3 passadas
 const r=Math.max(1,Math.round(sig*.98)),n=2*r+1;let a=Float32Array.from(src),b=new Float32Array(a.length);
 for(let k=0;k<3;k++){
  for(let y=0;y<h;y++){const o=y*w;let s=a[o]*r;for(let i=0;i<=r;i++)s+=a[o+Math.min(i,w-1)];for(let i=0;i<w;i++){b[o+i]=s/n;s+=a[o+Math.min(i+r+1,w-1)]-a[o+Math.max(i-r,0)]}}
  for(let i=0;i<w;i++){let s=b[i]*r;for(let y=0;y<=r;y++)s+=b[i+Math.min(y,h-1)*w];for(let y=0;y<h;y++){a[i+y*w]=s/n;s+=b[i+Math.min(y+r+1,h-1)*w]-b[i+Math.max(y-r,0)*w]}}}
 return a}
function quadroAuto(ft){// acha a pessoa, centraliza e encosta na borda o lado que veio cortado
 const k=240/Math.max(ft.width,ft.height),w=Math.round(ft.width*k),h=Math.round(ft.height*k),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(ft,0,0,w,h);
 const d=x.getImageData(0,0,w,h).data,op=(i,y)=>d[(y*w+i)*4+3]>90;let x0=w,x1=0,y0=h;
 for(let y=0;y<h;y++){let n=0;for(let i=0;i<w;i++)if(op(i,y)){n++;if(i<x0)x0=i;if(i>x1)x1=i}if(n>3&&y<y0)y0=y}
 if(x1<=x0)return null;let sx=0,n=0;for(let y=y0;y<y0+h*.16&&y<h;y++)for(let i=0;i<w;i++)if(op(i,y)){sx+=i;n++}
 const reto=q=>{let m=0;for(let y=0;y<h*.8;y++)if(op(q,y))m++;return m>h*.07},E=reto(Math.min(x0+1,w-1)),D=reto(Math.max(x1-1,0)),X0=x0/k,X1=(x1+1)/k,bw=X1-X0;
 let s=Math.min(1000/bw,1.35*900/ft.width);if(E&&D)s=1090/bw;const l=E&&D?540-(X0+X1)/2*s:E?-4-X0*s:D?1084-X1*s:540-(X0+X1)/2*s;
 return {s,l,top:y0/k,h:[n?sx/n/k:ft.width/2,y0/k+230],st:.4,dy:40,ss:84}}
function trataFoto(ft,Q,S){// tratamento de cinema: só luz, cor e contorno; rosto e corpo ficam como são
 const s=Q.s,H0=Math.min(ft.height,Math.ceil(Q.top+(1010-(Q.dy||0))/s)),w=Math.round(ft.width*s),h=Math.round(H0*s),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
 x.imageSmoothingQuality='high';x.drawImage(ft,0,0,ft.width,H0,0,0,w,h);if(Q.raw)return c;
 const I=x.getImageData(0,0,w,h),d=I.data,N=w*h,A=new Float32Array(N),Y=new Float32Array(N);
 for(let i=0,j=0;i<N;i++,j+=4){A[i]=d[j+3]/255;Y[i]=A[i]*(.3*d[j]+.59*d[j+1]+.11*d[j+2])/255}
 const b1=borra(A,w,h,2*s),y3=borra(Y,w,h,1.6*s),y2=borra(Y,w,h,11*s);
 for(let i=0;i<N;i++)b1[i]=Math.min(A[i],Math.max(0,Math.min(1,(b1[i]-.62)/.33)));
 const r1=borra(b1,w,h,3.5*s),r2=borra(b1,w,h,13*s),cl=v=>v<0?0:v>1?1:v;
 const tom=new Float32Array(256);for(let i=0;i<256;i++){let v=Math.pow(i/255,1.32)*.93;tom[i]=v*v*(3-2*v)*.25+v*.75}
 const C=new Float32Array(N*3),hist=new Uint32Array(256);let nh=0;const lim=(Q.top+650)*s;
 for(let i=0,j=0,q=0;i<N;i++,j+=4,q+=3){if(!b1[i])continue;const L0=(.3*d[j]+.59*d[j+1]+.11*d[j+2])/255,dt=b1[i]>.98?(Y[i]-y3[i])*.35+(Y[i]-y2[i])*.15*Math.min(1,r2[i]*r2[i]):0;
  for(let k=0;k<3;k++){const v=cl(L0+(d[j+k]/255-L0)*.78+dt)*255,a=v|0,f=v-a;C[q+k]=tom[a]*(1-f)+tom[Math.min(255,a+1)]*f}
  if(b1[i]>.9&&i<lim*w){hist[(.3*C[q]+.59*C[q+1]+.11*C[q+2])*255|0]++;nh++}}
 let ac=0,p=0;while(p<255&&(ac+=hist[p])<nh*.92)p++;const ex=Q.ex===0?1:Math.max(.85,Math.min(1.7,.66/Math.max(.05,p/255)));
 const [hx,hy]=Q.h,st=Q.st,T=S.tint,R=S.rim;
 for(let y=0,i=0;y<h;y++){const sy=y/s,er=Math.max(.2,Math.min(1,1.15-(sy-100)/1100));for(let X=0;X<w;X++,i++){const j=i*4,q=i*3;if(!b1[i]){d[j+3]=0;continue}const sx=X/s;
  const dd=Math.sqrt(((sx-hx)/330)**2+((sy-hy)/400)**2);let l=Math.max(.42,Math.min(1.1,1.1-.5*Math.max(0,Math.min(1.3,dd-.45))));l=1-(1-l)*(.35+.65*st);
  let kk=cl((sx-hx+85-(sy-hy)*.12)/190);kk=kk*kk*(3-2*kk);l*=1-st*(1-(.74+.36*kk));
  const c0=cl(C[q]*ex),c1=cl(C[q+1]*ex),c2=cl(C[q+2]*ex),lum=.3*c0+.59*c1+.11*c2,e1=cl(b1[i]-r1[i])*2*er*.8,e2=cl(b1[i]-r2[i])*2*er*.34,g=(Math.random()+Math.random()-1)*.026;
  for(let k=0;k<3;k++){let v=cl(((k?k===1?c1:c2:c0)*.78+.22*lum*T[k]/255*1.25)*l);v=1-(1-v)*(1-cl(e1*R[k]/255));v=1-(1-v)*(1-cl(e2*R[k]/255));d[j+k]=cl(v+g)*255}
  d[j+3]=b1[i]*255}}
 x.putImageData(I,0,0);return c}
async function gerarTreino(T,i){
 await Promise.all([document.fonts.load('80px Anton','AÇÃO'),document.fonts.load('bold 40px Fira','AÇÃO')]);
 const img=s=>new Promise((ok,no)=>{const k=new Image();if(/^https?:/.test(String(s)))k.crossOrigin='anonymous';k.onload=()=>ok(k);k.onerror=no;k.src=k.crossOrigin?s+(String(s).includes('?')?'&':'?')+'cors=1':s});
 const CP=!!T.banner,hero=/-hero\.(webp|png)$/i.test(String(T.foto||''));
 const [bg,esc,f0]=await Promise.all([img(CP?T.banner:'bg.jpg'),img('../assets/img/logo-opt.webp').catch(()=>img('logo.png')),hero?img(T.foto).catch(()=>null):null]);
 const dia=T.lista[i],M=+dia.slice(5,7),sem=semanaMes(dia),S=SEMANAS[sem-1],AC=S.ac,BR='#09090b',W=1080,H=1920;
 let Q=null,ft=null;if(f0){const m=QUADROS.find(q=>q[0].test(T.foto));Q=m?m[1]:quadroAuto(f0);if(Q)ft=trataFoto(f0,Q,S)}
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');x.textBaseline='alphabetic';let g;
 const lin=(x0,y0,x1,y1,st,a,b,c,d)=>{const q=x.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>q.addColorStop(s[0],s[1]));x.fillStyle=q;x.fillRect(a,b,c,d)};
 const som=(c,b)=>{x.shadowColor=c;x.shadowBlur=b},semSom=()=>{x.shadowColor='transparent';x.shadowBlur=0};
 // fundo: luz da cor da semana + arena (competidor: banner do cinturão)
 x.fillStyle=BR;x.fillRect(0,0,W,H);
 x.save();x.translate(640,800);x.scale(800,900);g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgb(${S.g1})`);g.addColorStop(.42,`rgba(${S.g2},.9)`);g.addColorStop(1,'rgba(9,9,11,1)');x.fillStyle=g;x.fillRect(-1,-1.2,2.2,3);x.restore();
 if(CP){const bh=900,bw=bg.width*bh/bg.height,bx=215-bw*.527,by=610,c=document.createElement('canvas');c.width=W;c.height=bh;const k=c.getContext('2d');k.drawImage(bg,bx,0,bw,bh);
  k.globalCompositeOperation='color';k.globalAlpha=.45;k.fillStyle=`rgb(${S.g1})`;k.fillRect(0,0,W,bh);k.globalCompositeOperation='source-over';k.globalAlpha=1;k.fillStyle='rgba(9,9,11,.12)';k.fillRect(0,0,W,bh);
  k.globalCompositeOperation='destination-in';let q=k.createLinearGradient(0,0,0,bh);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.16,'#000');q.addColorStop(1,'#000');k.fillStyle=q;k.fillRect(0,0,W,bh);
  q=k.createLinearGradient(0,0,W,0);q.addColorStop(0,'#000');q.addColorStop(.4,'#000');q.addColorStop(Math.min(1,(bx+bw)/W-.01),'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,0)');k.fillStyle=q;k.fillRect(0,0,W,bh);x.drawImage(c,0,by)}
 else{const c=document.createElement('canvas');c.width=W;c.height=1330;const k=c.getContext('2d');k.drawImage(bg,-900,0,2900,1330);const I=k.getImageData(0,0,W,1330),d=I.data;for(let j=0;j<d.length;j+=4){const v=((.3*d[j]+.59*d[j+1]+.11*d[j+2]-128)*1.5+128)*1.05;d[j]=d[j+1]=d[j+2]=v}k.putImageData(I,0,0);x.globalCompositeOperation='soft-light';x.drawImage(c,0,0);x.globalCompositeOperation='source-over'}
 const dx=.9272*860.3,dy=.3746*860.3;lin(540-dx,960-dy,540+dx,960+dy,[[0,'rgba(255,255,255,0)'],[.3,'rgba(255,255,255,0)'],[.302,'rgba(255,255,255,.11)'],[.43,'rgba(255,255,255,.01)'],[.432,'rgba(255,255,255,0)'],[.62,'rgba(255,255,255,0)'],[.622,'rgba(255,255,255,.09)'],[.72,'rgba(255,255,255,0)'],[1,'rgba(255,255,255,0)']],0,0,W,H);
 lin(0,0,0,430,[[0,'rgba(9,9,11,.92)'],[.35,'rgba(9,9,11,.92)'],[1,'rgba(9,9,11,0)']],0,0,W,430);
 // nome gigante atrás do atleta (competidor: apelido)
 const ap=String(T.apelido||'').toUpperCase().replace(/^O\s+/,''),[n1,n2]=CP&&ap?[ap,'']:nomePartes(T.nome);
 x.font='330px Anton';const nw=x.measureText(n1).width,kx=Math.min(1.75,970/nw);x.save();const ny=(Q&&Q.ny)||1;x.translate(540-nw*kx/2,716*(1-ny));x.scale(kx,ny);g=x.createLinearGradient(0,430,0,720);S.nome.forEach(s=>g.addColorStop(s[0],s[1]));x.fillStyle=g;x.fillText(n1,0,716);x.restore();
 // atleta, ou o brasão para quem ainda não tem foto
 if(ft){som('rgba(0,0,0,.7)',70);x.drawImage(ft,Q.l,530+(Q.dy||0)-Q.top*Q.s);semSom()}
 else{som('rgba(255,40,50,.6)',110);x.drawImage(esc,192,661,696,696);semSom()}
 lin(0,H,0,1120,[[0,BR],[.52,BR],[.66,'rgba(9,9,11,.86)'],[1,'rgba(9,9,11,0)']],0,1120,W,800);
 x.save();x.translate(540,1920);x.scale(760,260);g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${S.g1},.42)`);g.addColorStop(1,`rgba(${S.g1},0)`);x.fillStyle=g;x.fillRect(-1,-1,2,1);x.restore();
 // topo: brasão e título (abaixo da faixa que o Instagram cobre)
 const tx=ft?262:60;if(ft){som('rgba(255,40,50,.75)',50);x.drawImage(esc,44,184,206,206);semSom()}
 x.font='82px Anton';x.fillStyle='#fff';x.fillText('RAIO-X DO',tx,275);x.fillStyle=AC;x.fillText('ATLETA',tx,364);
 if(CP){x.textAlign='right';x.font='54px Anton';x.fillStyle='#fff';x.fillText(String(T.nome||'').toUpperCase(),1020,275);x.textAlign='left';x.font='bold 23px Fira';x.fillStyle=AC;txtSp(x,'EQUIPE DE COMPETIÇÃO',1020,318,3,'right')}
 else if(n2){let fs=(Q&&Q.ss)||96;const mx=!ft?205:Q&&Q.ss?270:420;x.font=fs+'px Anton';while(x.measureText(n2).width+n2.length*3>mx&&fs>48){fs-=4;x.font=fs+'px Anton'}som('rgba(0,0,0,.7)',44);x.fillStyle='#fff';txtSp(x,n2,58,742+fs*1.0237,fs>90?5:2);semSom()}
 // selo só para quem cumpriu todos os treinos combinados
 const selo=i+1>=T.meta?'META BATIDA':T.selo||'';
 if(selo){x.font='bold 32px Fira';let w=0;for(const ch of selo)w+=x.measureText(ch).width+3;const bw=w+88,by=1192;x.beginPath();x.moveTo(74,by);x.lineTo(60+bw,by);x.lineTo(46+bw,by+62);x.lineTo(60,by+62);x.closePath();g=x.createLinearGradient(60,0,60+bw,0);g.addColorStop(0,'#fff0b8');g.addColorStop(.5,'#ffcf5c');g.addColorStop(1,'#c98f1e');som('rgba(255,200,80,.6)',30);x.fillStyle=g;x.fill();semSom();
  x.fillStyle='#1a1204';x.beginPath();for(let k=0;k<10;k++){const r=k%2?6.5:15,a=-Math.PI/2+k*Math.PI/5;x.lineTo(104+r*Math.cos(a),by+32+r*Math.sin(a))}x.closePath();x.fill();txtSp(x,selo,130,by+43,3)}
 // treino concluído + gráfico do camp
 x.font='126px Anton';som('#000',50);x.fillStyle='#fff';x.fillText('TREINO ',58,1401);const tw=x.measureText('TREINO ').width;x.fillStyle=AC;x.fillText('CONCLUÍDO',58+tw,1401);semSom();
 x.font='bold 32px Fira';x.fillStyle='#fff';txtSp(x,CP?'CAMP DO COMPETIDOR':'CAMP DE '+MESES_N[M-1],60,1507,CP?5:7);
 x.textAlign='right';x.font='92px Anton';x.fillStyle=AC;x.fillText(sem*25+'%',1020,1517);x.textAlign='left';
 const cw=(960-36)/4;FASES.forEach((f,j)=>{const cx=60+j*(cw+12),on=j<sem;x.beginPath();x.moveTo(cx+3,1538);x.lineTo(cx+cw+3,1538);x.lineTo(cx+cw-3,1558);x.lineTo(cx-3,1558);x.closePath();if(on)som(AC,40);x.fillStyle=on?AC:'rgba(255,255,255,.2)';x.fill();semSom();
  x.font='bold 25px Fira';x.fillStyle=on?'#fff':'rgba(255,255,255,.42)';txtSp(x,f,cx,1596,1.5)});
 if(CP&&T.luta){const n=Math.round((new Date(T.luta+'T12:00:00')-new Date(dia+'T12:00:00'))/864e5);if(n>0){x.font='bold 30px Fira';x.fillStyle='#fff';txtSp(x,(n===1?'FALTA 1 DIA':'FALTAM '+n+' DIAS')+' PARA A LUTA',60,1662,4)}}
 return new Promise((ok,no)=>cv.toBlob(b=>b?ok(b):no(new Error('imagem')),'image/png'));
}
