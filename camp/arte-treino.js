// Cartaz Raio-X do Atleta (v3, dez/2026): usado pelo app do aluno (index.html) e pelo painel do professor.
// A cor e a porcentagem seguem a SEMANA DO MÊS (camp), não a presença. Sem ctx.filter: funciona também no iPhone.
const FASES=['PREPARAÇÃO','DISCIPLINA','DOMÍNIO','VITÓRIA'];
const MESES_N=['JANEIRO','FEVEREIRO','MARÇO','ABRIL','MAIO','JUNHO','JULHO','AGOSTO','SETEMBRO','OUTUBRO','NOVEMBRO','DEZEMBRO'];
// v4 (10/12/2026): layout do Otávio — fundo da arena, brilho vermelho, brasão atrás do atleta, sombra preta em volta dele.
// Vermelho nas 3 primeiras semanas; dourado na última (prêmio de quem fecha o mês).
const COR_V={g:'190,10,20',ac:'#ff2a33',fx:['#c4000c','#ff3b46','#c4000c']},COR_O={g:'200,140,20',ac:'#ffcf5c',fx:['#8a5a08','#ffcf5c','#8a5a08']};
// ajuste à mão por foto (s escala, x esquerda, top topo da cabeça na foto). raw = desenha sem tratar.
const QUADROS=[
 [/otavio-ramos-hero/,{raw:1,s:.983,x:265,top:113}],
 [/giovanne-af640ffc-hero/,{ex:1.55}],// foto escura: clareia
 [/erick2-hero/,{raw:1}],// foto do Erick: não mexer
 [/luis-hero/,{raw:1}]];// foto do Caçador: não mexer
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
function quadroAuto(ft,fix){// acha a pessoa: topo da cabeça em 210, foto grande até o pé do cartaz, rosto à direita do brasão
 const k=240/Math.max(ft.width,ft.height),w=Math.round(ft.width*k),h=Math.round(ft.height*k),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(ft,0,0,w,h);
 const d=x.getImageData(0,0,w,h).data,op=(i,y)=>d[(y*w+i)*4+3]>90;let x0=w,x1=0,y0=h;
 for(let y=0;y<h;y++){let n=0;for(let i=0;i<w;i++)if(op(i,y)){n++;if(i<x0)x0=i;if(i>x1)x1=i}if(n>3&&y<y0)y0=y}
 if(x1<=x0)return null;let sx=0,n=0;for(let y=y0;y<y0+h*.16&&y<h;y++)for(let i=0;i<w;i++)if(op(i,y)){sx+=i;n++}
 const reto=q=>{let m=0;for(let y=0;y<h*.8;y++)if(op(q,y))m++;return m>h*.07},D=reto(Math.max(x1-1,0)),X0=x0/k,X1=(x1+1)/k,top=y0/k,fx=n?sx/n/k:(X0+X1)/2;
 let s=1300/(ft.height-top);s=Math.min(s,1000/(X1-X0),1.8);if(fix&&fix.s)s=fix.s;
 let xx=D?1084-X1*s:700-fx*s;xx=Math.min(xx,1080-X1*s+40);
 return Object.assign({s,x:xx,top,h:[fx,top+230],st:.4,dy:-140},fix||{})}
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
 let ac=0,p=0;while(p<255&&(ac+=hist[p])<nh*.92)p++;const ex=Q.ex>0?Q.ex:Q.ex===0?1:Math.max(.85,Math.min(1.7,.66/Math.max(.05,p/255)));
 const [hx,hy]=Q.h,st=Q.st,T=S.tint,R=S.rim;
 for(let y=0,i=0;y<h;y++){const sy=y/s,er=Math.max(.2,Math.min(1,1.15-(sy-100)/1100));for(let X=0;X<w;X++,i++){const j=i*4,q=i*3;if(!b1[i]){d[j+3]=0;continue}const sx=X/s;
  const dd=Math.sqrt(((sx-hx)/330)**2+((sy-hy)/400)**2);let l=Math.max(.42,Math.min(1.1,1.1-.5*Math.max(0,Math.min(1.3,dd-.45))));l=1-(1-l)*(.35+.65*st);
  let kk=cl((sx-hx+85-(sy-hy)*.12)/190);kk=kk*kk*(3-2*kk);l*=1-st*(1-(.74+.36*kk));
  const c0=cl(C[q]*ex),c1=cl(C[q+1]*ex),c2=cl(C[q+2]*ex),lum=.3*c0+.59*c1+.11*c2,e1=cl(b1[i]-r1[i])*2*er*.8,e2=cl(b1[i]-r2[i])*2*er*.34,g=(Math.random()+Math.random()-1)*.026;
  for(let k=0;k<3;k++){let v=cl(((k?k===1?c1:c2:c0)*.78+.22*lum*T[k]/255*1.25)*l);v=1-(1-v)*(1-cl(e1*R[k]/255));v=1-(1-v)*(1-cl(e2*R[k]/255));d[j+k]=cl(v+g)*255}
  d[j+3]=b1[i]*255}}
 x.putImageData(I,0,0);return c}
// v5 (10/12/2026): faixa do jiu-jitsu na arte (cor real, ponteira preta; na faixa preta, ponteira vermelha).
const COR_FX={branca:['#e9e9e9','#ffffff','#cfcfcf','#111'],azul:['#123f86','#2a78e0','#123f86','#111'],roxa:['#4a1878','#8a3fd0','#4a1878','#111'],marrom:['#4a2a14','#8a5530','#4a2a14','#111'],preta:['#0c0c0e','#2a2a2e','#0c0c0e','#d0101a'],cinza:['#6a6a6a','#a5a5a5','#6a6a6a','#111'],amarela:['#b89400','#f2cf1a','#b89400','#111'],laranja:['#b2540c','#f08a2a','#b2540c','#111'],verde:['#1c6e30','#36b257','#1c6e30','#111']};
function desenhaFaixa(x,f,X,Y,W,H){const c=COR_FX[f];if(!c)return;x.save();
 x.shadowColor='rgba(0,0,0,.9)';x.shadowBlur=24;let g=x.createLinearGradient(0,Y,0,Y+H);g.addColorStop(0,c[1]);g.addColorStop(.5,c[0]);g.addColorStop(1,c[2]);x.fillStyle=g;x.fillRect(X,Y,W,H);x.shadowBlur=0;x.shadowColor='transparent';
 x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=2.5;x.strokeRect(X+1,Y+1,W-2,H-2);
 x.strokeStyle=f==='branca'?'rgba(0,0,0,.18)':'rgba(255,255,255,.13)';x.lineWidth=1.5;x.setLineDash([7,5]);for(const k of [.3,.5,.7]){x.beginPath();x.moveTo(X+8,Y+H*k);x.lineTo(X+W-8,Y+H*k);x.stroke()}x.setLineDash([]);
 const tx=X+W*.72,tw=W*.2;g=x.createLinearGradient(0,Y,0,Y+H);g.addColorStop(0,f==='preta'?'#ff2a33':'#2a2a2e');g.addColorStop(.5,c[3]);g.addColorStop(1,f==='preta'?'#8a0008':'#000');x.fillStyle=g;x.fillRect(tx,Y,tw,H);
 x.restore()}
async function gerarTreino(T,i){
 await Promise.all([document.fonts.load('80px Anton','AÇÃO'),document.fonts.load('bold 40px Fira','AÇÃO')]);
 const img=s=>new Promise((ok,no)=>{const k=new Image();if(/^https?:/.test(String(s)))k.crossOrigin='anonymous';k.onload=()=>ok(k);k.onerror=no;k.src=k.crossOrigin?s+(String(s).includes('?')?'&':'?')+'cors=1':s});
 const CP=!!T.banner,hero=/-hero\.(webp|png)$/i.test(String(T.foto||''));
 const [bg,esc,f0]=await Promise.all([img(CP?T.banner:'bg.jpg').catch(()=>img('bg.jpg')),img('../assets/img/logo-opt.webp').catch(()=>img('logo.png')),hero?img(T.foto).catch(()=>null):null]);
 const dia=T.lista[i],M=+dia.slice(5,7),sem=semanaMes(dia),C=sem===4&&!T.pre?COR_O:COR_V,AC=C.ac,W=1080,H=1920;
 let Q=null,ft=null;if(f0){const m=QUADROS.find(q=>q[0].test(T.foto));Q=m&&m[1].x!=null?m[1]:quadroAuto(f0,m&&m[1]);if(Q)ft=trataFoto(f0,Object.assign({},Q,{dy:Q.dy==null?-140:Q.dy}),{tint:[230,224,220],rim:[0,0,0]})}
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');x.textBaseline='alphabetic';let g;
 const som=(c,b)=>{x.shadowColor=c;x.shadowBlur=b},semSom=()=>{x.shadowColor='transparent';x.shadowBlur=0};
 x.fillStyle='#0a0a0c';x.fillRect(0,0,W,H);
 // fundo: arena em preto e branco (competidor: banner do cinturão)
 {const bh=1360,c=document.createElement('canvas');c.width=W;c.height=bh;const k=c.getContext('2d');const r=Math.max(W/bg.width,bh/bg.height),bw=bg.width*r,bhh=bg.height*r;k.drawImage(bg,(W-bw)/2,(bh-bhh)*.3,bw,bhh);
  const I=k.getImageData(0,0,W,bh),d=I.data;for(let j=0;j<d.length;j+=4){const L=.3*d[j]+.59*d[j+1]+.11*d[j+2];if(CP){for(let q=0;q<3;q++)d[j+q]=d[j+q]*.5}else{const v=((L*.5-128)*1.2+128);d[j]=d[j+1]=d[j+2]=v}}k.putImageData(I,0,0);x.drawImage(c,0,0)}
 // brilho da cor + escurecido em cima e embaixo
 x.save();x.translate(800,700);x.scale(720,900);g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${C.g},.85)`);g.addColorStop(.6,`rgba(${C.g},.28)`);g.addColorStop(1,`rgba(${C.g},0)`);x.fillStyle=g;x.fillRect(-2,-2,4,4);x.restore();
 g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(10,10,12,.75)');g.addColorStop(.22,'rgba(10,10,12,0)');g.addColorStop(.48,'rgba(10,10,12,0)');g.addColorStop(.73,'#0a0a0c');x.fillStyle=g;x.fillRect(0,0,W,H);
 // brasão atrás do atleta
 x.globalAlpha=.78;som(`rgba(${C.g},.8)`,60);if(ft)x.drawImage(esc,-30,250,660,660);else x.drawImage(esc,170,250,740,740);semSom();x.globalAlpha=1;
 // atleta: sombra preta em volta, some suave embaixo
 if(ft){const y=210-Q.top*Q.s,c=document.createElement('canvas');c.width=W;c.height=H;const k=c.getContext('2d');k.drawImage(ft,Q.x,y);k.globalCompositeOperation='destination-in';
  const fe=Math.min(1360,y+ft.height);g=k.createLinearGradient(0,fe-300,0,fe);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');k.fillStyle=g;k.fillRect(0,0,W,fe);
  som('rgba(0,0,0,.85)',40);x.drawImage(c,0,0);som('rgba(0,0,0,.95)',4);x.drawImage(c,0,0);semSom()}
 // textos
 x.font='bold 36px Fira';x.fillStyle=AC;som('#000',14);txtSp(x,'RAIO-X DO ATLETA',60,1115,11);
 const FX=T.faixa||(T.mod==='jj'?((String(T.turma||'').match(/FAIXA\s+(\S+)/i)||[])[1]||'').toLowerCase():'');
 if(COR_FX[FX]){x.font='bold 30px Fira';x.fillStyle='#fff';som('#000',14);txtSp(x,'FAIXA '+FX.toUpperCase(),1020,1050,8,'right');semSom();desenhaFaixa(x,FX,580,1068,440,58)}
 let p=String(T.nome||'ATLETA').trim().toUpperCase().split(/\s+/).filter(t=>!/^(DE|DA|DO|DAS|DOS|E)$/.test(t));const nm=p.length>2?p[0]+' '+p[p.length-1]:p.join(' ');
 let fs=168;x.font=fs+'px Anton';while(x.measureText(nm).width>960&&fs>90){fs-=4;x.font=fs+'px Anton'}som('#000',44);x.fillStyle='#fff';x.fillText(nm,58,1310);semSom();
 // faixa
 x.save();x.translate(540,1428);x.rotate(-2*Math.PI/180);som(`rgba(${C.g},.65)`,60);g=x.createLinearGradient(-580,0,580,0);g.addColorStop(0,C.fx[0]);g.addColorStop(.5,C.fx[1]);g.addColorStop(1,C.fx[2]);x.fillStyle=g;x.fillRect(-580,-56,1160,112);semSom();
 x.fillStyle='rgba(255,255,255,.35)';x.fillRect(-580,-56,1160,3);x.fillRect(-580,53,1160,3);
 x.font='60px Anton';let cx=-500;for(const w of ['EVOLUÇÃO','DISCIPLINA','PRESENÇA']){x.fillStyle='#fff';som('rgba(0,0,0,.45)',8);x.fillText(w,cx,22);semSom();cx+=x.measureText(w).width+44;x.save();x.translate(cx,0);x.rotate(Math.PI/4);x.fillStyle='#0a0a0c';x.fillRect(-11,-11,22,22);x.restore();cx+=44}
 x.restore();
 x.font='88px Anton';x.fillStyle='#fff';x.fillText(T.pre?'PRONTO PARA O CAMP':'TREINO CONCLUÍDO',58,1612);if(!T.pre){x.textAlign='right';x.font='112px Anton';x.fillStyle=AC;x.fillText(sem*25+'%',1022,1622);x.textAlign='left'}
 const cw=(960-36)/4;for(let j=0;j<4;j++){const bx=60+j*(cw+12),on=!T.pre&&j<sem;x.beginPath();x.moveTo(bx+3,1646);x.lineTo(bx+cw+3,1646);x.lineTo(bx+cw-3,1668);x.lineTo(bx-3,1668);x.closePath();if(on)som(AC,30);x.fillStyle=on?AC:'rgba(255,255,255,.17)';x.fill();semSom()}
 x.font='bold 30px Fira';x.fillStyle='rgba(255,255,255,.85)';txtSp(x,CP?'CAMP DO COMPETIDOR':'CAMP DE '+MESES_N[M-1],60,1730,7);
 if(CP&&T.luta){const n=Math.round((new Date(T.luta+'T12:00:00')-new Date(dia+'T12:00:00'))/864e5);if(n>0){x.fillStyle=AC;txtSp(x,n===1?'FALTA 1 DIA':'FALTAM '+n+' DIAS',1020,1730,4,'right')}}
 const selo=T.pre?'':i+1>=T.meta?'META BATIDA':T.selo||'';if(selo){x.font='bold 30px Fira';x.fillStyle=COR_O.ac;som('rgba(255,200,80,.6)',20);txtSp(x,'★ '+selo,60,1790,5);semSom()}
 return new Promise((ok,no)=>cv.toBlob(b=>b?ok(b):no(new Error('imagem')),'image/png'));
}
