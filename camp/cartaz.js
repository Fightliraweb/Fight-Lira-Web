// Cartazes do Personal (jan/2027): 3 montagens que se revezam a cada treino + cartaz dourado do golpe aprovado.
// Vale só para quem está em EL_FOTOS. Os outros continuam no cartaz de sempre (arte-treino.js).
// Cada aluno tem até 3 fotos: [corpo, rosto, movimento] e, se quiser, uma 4ª para o cartaz dourado. Uma foto só também funciona.
// A foto pode levar ajuste à mão: s escala, px/py canto da foto no cartaz, fim/some onde ela apaga, lado do nome.
const EL_FOTOS={'f/david-hero.webp':[{f:'f/david-e1-hero.webp',s:1.25,px:-270,py:236},{f:'f/david-e2-hero.webp',s:1.15,px:-162,py:96,fim:1330,some:430,lado:'d'},{f:'f/david-e3-hero.webp',s:1.95,px:-415,py:150,fim:1330,some:380},'f/david-hero.webp']};
const elF=v=>v&&v.f?v:{f:v};
const EL_OURO='#d9b36a',EL_BR='#f3f0ea',EL_IMG={};
const elImg=s=>EL_IMG[s]||(EL_IMG[s]=new Promise((ok,no)=>{const k=new Image();if(/^https?:/.test(s))k.crossOrigin='anonymous';k.onload=()=>ok(k);k.onerror=()=>{delete EL_IMG[s];no(new Error('img '+s))};k.src=k.crossOrigin?s+(s.includes('?')?'&':'?')+'cors=1':s}));
const elCv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function elMede(ft){// acha cabeça, queixo e laterais pelo recorte
 const k=300/Math.max(ft.width,ft.height),w=Math.round(ft.width*k),h=Math.round(ft.height*k),c=elCv(w,h),x=c.getContext('2d');x.drawImage(ft,0,0,w,h);
 const d=x.getImageData(0,0,w,h).data,L=[];let x0=w,x1=0,y0=-1,y1=0;
 for(let y=0;y<h;y++){let a=-1,b=-1;for(let i=0;i<w;i++)if(d[(y*w+i)*4+3]>110){if(a<0)a=i;b=i}L.push([a,b]);if(b-a>2){if(y0<0)y0=y;y1=y;x0=Math.min(x0,a);x1=Math.max(x1,b)}}
 let m=0,my=y0,nk=0;for(let y=y0;y<y0+(y1-y0)*.5;y++){const q=L[y][1]-L[y][0];if(q>m){if(nk)break;m=q;my=y}else if(q<m*.86&&y-my>2&&!nk){nk=y;break}}
 const ok=nk&&m<(x1-x0)*.75,hw=ok?m:(y1-y0)*.22,ch=ok?nk:y0+hw*1.35,cx=ok?(L[my][0]+L[my][1])/2:(x0+x1)/2;
 return {top:y0/k,bot:(y1+1)/k,x0:x0/k,x1:(x1+1)/k,cx:cx/k,hw:hw/k,ch:ch/k}}
function elSp(x,t,px,py,sp,al){return txtSp(x,t,px,py,sp,al)}
function elFt(x,t,larg,max,min,peso){let s=max;const f=()=>x.font=`${peso} ${s}px Saira`;f();while(x.measureText(t).width>larg&&s>min){s-=4;f()}return s}
function elNome(n){const p=String(n||'ATLETA').trim().toUpperCase().split(/\s+/).filter(t=>!/^(DE|DA|DO|DAS|DOS|E)$/.test(t));return [p[0],p.length>1?p[p.length-1]:'']}
function elGrad(x,a,b,c,d,L){const g=x.createLinearGradient(a,b,c,d);L.forEach(([p,q])=>g.addColorStop(p,q));return g}
function elFoto(x,ft,M,o){// desenha a pessoa: o.s escala, o.cx centro da cabeça, o.ty topo da cabeça, o.fim onde some
 const t=trataFoto(ft,{s:o.s,top:M.top,h:[M.cx,M.top+M.hw*1.1],st:o.st==null?.45:o.st,dy:-(o.fim||1400),ex:o.ex},{tint:o.tint||[236,230,222],rim:o.rim||[0,0,0]});
 const c=elCv(1080,1920),k=c.getContext('2d');k.drawImage(t,o.px!=null?o.px:o.cx-M.cx*o.s,o.py!=null?o.py:o.ty-M.top*o.s);
 if(o.pb){const I=k.getImageData(0,0,1080,1920),d=I.data;for(let j=0;j<d.length;j+=4){if(!d[j+3])continue;let L=(.34*d[j]+.56*d[j+1]+.1*d[j+2])/255;L=Math.min(1,Math.pow(L,1.02)*1.22);d[j]=L*250;d[j+1]=L*246;d[j+2]=L*238}k.putImageData(I,0,0)}
 const f=Math.min(o.fim,o.py!=null?o.py+ft.height*o.s:o.ty+(M.bot-M.top)*o.s);k.globalCompositeOperation='destination-in';k.fillStyle=elGrad(k,0,f-(o.some||320),0,f,[[0,'#000'],[1,'rgba(0,0,0,0)']]);k.fillRect(0,0,1080,1920);return c}
function elGrao(x){const c=elCv(270,480),k=c.getContext('2d'),I=k.createImageData(270,480),d=I.data;for(let j=0;j<d.length;j+=4){d[j]=d[j+1]=d[j+2]=255;d[j+3]=Math.random()*13}k.putImageData(I,0,0);x.drawImage(c,0,0,1080,1920)}
function elBrasao(x,br,cx,cy,h,a){x.save();x.globalAlpha=a==null?1:a;const w=h*br.width/br.height;x.drawImage(br,cx-w/2,cy-h/2,w,h);x.restore()}
function elRodape(x,sem,mes,y){// treino concluído + porcentagem do mês, igual nas três montagens
 x.textAlign='left';x.font='500 62px Saira';x.fillStyle=EL_BR;elSp(x,'TREINO CONCLUÍDO',64,y,3);x.font='200 118px Saira';x.fillStyle=EL_OURO;x.textAlign='right';x.fillText(sem*25+'%',1018,y+4);x.textAlign='left';
 for(let j=0;j<4;j++){x.fillStyle=j<sem?EL_OURO:'rgba(255,255,255,.2)';x.fillRect(64+j*241,y+36,229,5)}
 x.font='bold 27px Fira';x.fillStyle='rgba(243,240,234,.78)';elSp(x,'CAMP DE '+mes,64,y+92,7);elSp(x,FASES[sem-1],1016,y+92,7,'right')}
const elPronto=()=>Promise.all([document.fonts.load('200 80px Saira','AÇÃO'),document.fonts.load('500 80px Saira','AÇÃO'),document.fonts.load('bold 40px Fira','AÇÃO')]);
const elBlob=cv=>new Promise((ok,no)=>cv.toBlob(b=>b?ok(b):no(new Error('imagem')),'image/jpeg',.94));
async function elTreino(T,i,modelo){await elPronto();const F=EL_FOTOS[T.foto]||[T.foto],m=!T.foto?0:modelo==null?i%3:modelo,dia=T.lista[i],sem=semanaMes(dia),mes=MESES_N[+dia.slice(5,7)-1],A=elF(F[m]||F[0]);
 const [ft,br,bg]=await Promise.all([T.foto?elImg(A.f):null,elImg('n/brasao.webp'),elImg('n/el-ring.webp')]),M=ft&&elMede(ft),[n1,n2]=elNome(T.nome),cv=elCv(1080,1920),x=cv.getContext('2d');
 x.fillStyle='#0b0b0c';x.fillRect(0,0,1080,1920);
 if(m===0){// CORPO: brasão grande atrás, atleta inteiro na frente
  x.drawImage(bg,0,0,1080,1500);x.fillStyle=elGrad(x,0,0,0,1500,[[0,'rgba(11,11,12,.55)'],[.3,'rgba(11,11,12,.1)'],[.75,'rgba(11,11,12,.55)'],[1,'#0b0b0c']]);x.fillRect(0,0,1080,1500);
  elBrasao(x,br,540,560,900,.92);
  if(ft){const s=/* sem foto, fica só o brasão */Math.min(1040/(M.x1-M.x0),330/M.hw),a=elFoto(x,ft,M,Object.assign({s,cx:Math.max((M.cx-M.x0)*s+20,Math.min(1060-(M.x1-M.cx)*s,540)),ty:330,fim:1440,some:360},A));
  x.shadowColor='rgba(0,0,0,.95)';x.shadowBlur=46;x.drawImage(a,0,0);x.shadowBlur=6;x.drawImage(a,0,0);x.shadowColor='transparent';x.shadowBlur=0}
  x.fillStyle=elGrad(x,0,1020,0,1420,[[0,'rgba(11,11,12,0)'],[1,'rgba(11,11,12,.96)']]);x.fillRect(0,1020,1080,900);
  x.font='bold 29px Fira';x.fillStyle=EL_OURO;elSp(x,'RAIO-X DO ATLETA',64,1170,10);
  const t=n1+' '+n2;let fs=250;const med=()=>{x.font=`200 ${fs}px Saira`;const a=x.measureText(n1).width;x.font=`500 ${fs}px Saira`;return [a,x.measureText(n2).width]};let q=med();while(q[0]+q[1]+fs*.2>950&&fs>110){fs-=4;q=med()}
  x.fillStyle=EL_BR;x.font=`200 ${fs}px Saira`;x.fillText(n1,58,1420);x.font=`500 ${fs}px Saira`;x.fillText(n2,58+q[0]+fs*.2,1420);
  x.fillStyle=EL_OURO;x.fillRect(64,1490,952,2);elRodape(x,sem,mes,1640)}
 else if(m===1){// ROSTO: preto e branco, rosto enorme, nome na vertical
  x.fillStyle=(()=>{const g=x.createRadialGradient(700,620,60,700,620,900);g.addColorStop(0,'#3a3936');g.addColorStop(.6,'#161617');g.addColorStop(1,'#0b0b0c');return g})();x.fillRect(0,0,1080,1920);
  const s=Math.min(600/M.hw,3.1),dr=A.lado==='d',a=elFoto(x,ft,M,Object.assign({s,cx:668,ty:190,fim:1540,some:520,pb:1,st:dr?.35:.9},A));x.drawImage(a,0,0);
  x.fillStyle=elGrad(x,dr?1080:0,0,dr?700:420,0,[[0,'rgba(11,11,12,.92)'],[.45,'rgba(11,11,12,.6)'],[1,'rgba(11,11,12,0)']]);x.fillRect(dr?700:0,0,420,1920);
  x.fillStyle=elGrad(x,0,1060,0,1500,[[0,'rgba(11,11,12,0)'],[1,'#0b0b0c']]);x.fillRect(0,1060,1080,860);
  x.save();x.translate(dr?1008:/[À-Ý]/.test(n1+n2)?262:238,1452);x.rotate(-Math.PI/2);x.fillStyle=EL_BR;let fs=elFt(x,n1,560,270,120,200);const w1=x.measureText(n1).width;x.fillText(n1,0,0);const g=fs*.2;let f2=fs;x.font=`500 ${f2}px Saira`;while(x.measureText(n2).width>1180-w1-g&&f2>90){f2-=4;x.font=`500 ${f2}px Saira`}x.fillText(n2,w1+g,0);x.restore();
  elBrasao(x,br,dr?142:930,dr?1270:1330,190);x.font='bold 29px Fira';x.fillStyle=EL_OURO;elSp(x,'RAIO-X DO ATLETA',dr?64:330,1420,10);
  x.fillStyle=EL_OURO;x.fillRect(64,1490,952,2);elRodape(x,sem,mes,1640)}
 else{// MOVIMENTO: iniciais gigantes atrás, corpo com rastro
  x.drawImage(bg,-540,0,2160,1500);x.fillStyle='rgba(11,11,12,.5)';x.fillRect(0,0,1080,1500);
  const ini=(n1[0]||'')+(n2[0]||'');x.textAlign='center';x.font='200 1000px Saira';const fn=Math.min(1.2,880/x.measureText(ini).width);x.font=`200 ${1000*fn|0}px Saira`;x.strokeStyle=EL_OURO;x.lineWidth=5;x.strokeText(ini,596,1120);x.fillStyle='rgba(217,179,106,.1)';x.fillText(ini,596,1120);x.textAlign='left';
  const s=Math.min(1240/(M.bot-M.top),1000/(M.x1-M.x0),2.1),a=elFoto(x,ft,M,Object.assign({s,cx:Math.max((M.cx-M.x0)*s+30,Math.min(1050-(M.x1-M.cx)*s,560)),ty:215,fim:1480,some:300,ex:1},A));
  [[-150,.1],[-100,.17],[-52,.28]].forEach(([dx,o])=>{x.globalAlpha=o;x.drawImage(a,dx,0)});x.globalAlpha=1;
  x.shadowColor='rgba(0,0,0,.9)';x.shadowBlur=40;x.drawImage(a,0,0);x.shadowColor='transparent';x.shadowBlur=0;
  x.fillStyle=elGrad(x,0,1060,0,1480,[[0,'rgba(11,11,12,0)'],[1,'#0b0b0c']]);x.fillRect(0,1060,1080,860);
  elBrasao(x,br,138,190,190);x.font='bold 29px Fira';x.fillStyle=EL_OURO;elSp(x,'RAIO-X DO ATLETA',1016,150,10,'right');
  const s2=elFt(x,n1,950,150,90,200);x.fillStyle=EL_BR;x.font=`200 ${s2}px Saira`;x.fillText(n1,60,/[À-Ý]/.test(n2)?1262:1290);let f2=elFt(x,n2||n1,950,210,100,500);x.fillText(n2,58,1290+f2*.84);
  x.fillStyle=EL_OURO;x.fillRect(64,1510,952,2);elRodape(x,sem,mes,1650)}
 elGrao(x);return elBlob(cv)}
// cartaz dourado: só sai quando o professor deixa o golpe verde naquela etapa
async function elAprovado(T,G){await elPronto();const F=EL_FOTOS[T.foto]||[T.foto];const [ft,br,bg]=await Promise.all([T.foto?elImg(elF(F[3]||F[2]||F[0]).f):null,elImg('n/brasao.webp'),elImg('n/el-ouro.webp')]),M=ft&&elMede(ft),[n1,n2]=elNome(T.nome),cv=elCv(1080,1920),x=cv.getContext('2d');
 x.drawImage(bg,0,0,1080,1920);x.fillStyle=elGrad(x,0,0,0,1920,[[0,'rgba(10,8,5,.5)'],[.25,'rgba(10,8,5,.05)'],[.5,'rgba(10,8,5,.35)'],[.72,'rgba(10,8,5,.95)'],[1,'#0a0805']]);x.fillRect(0,0,1080,1920);
 if(ft){const s=Math.min(300/M.hw,1060/(M.x1-M.x0),2.3),o={s,cx:Math.max((M.cx-M.x0)*s+10,Math.min(1070-(M.x1-M.cx)*s,540)),ty:330,fim:1330,some:380,ex:1,tint:[255,226,170],rim:[150,104,36]},a=elFoto(x,ft,M,o);
 x.shadowColor='rgba(255,206,120,.75)';x.shadowBlur=90;x.drawImage(a,0,0);x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=18;x.drawImage(a,0,0);x.shadowColor='transparent';x.shadowBlur=0}
 x.fillStyle=elGrad(x,0,960,0,1300,[[0,'rgba(10,8,5,0)'],[1,'rgba(10,8,5,.97)']]);x.fillRect(0,960,1080,960);
 if(ft)elBrasao(x,br,540,178,230);else elBrasao(x,br,540,620,820);const ou=elGrad(x,0,1250,0,1500,[[0,'#fff3d2'],[.5,'#e9c47c'],[1,'#b07f2f']]);
 x.textAlign='center';x.fillStyle=EL_BR;x.font='500 70px Saira';const ap=G.tec?'TÉCNICA APROVADA':'GOLPE APROVADO';{let w=0;for(const c of ap)w+=x.measureText(c).width+12;elSp(x,ap,540,1235,12,'center');x.fillStyle=EL_OURO;x.fillRect(64,1211,Math.max(0,540-w/2-94),2);x.fillRect(540+w/2+30,1211,Math.max(0,1016-(540+w/2+30)),2)}
 const nome=G.nome.toUpperCase(),W=nome.split(' ');let L=[nome];x.font='500 200px Saira';if(x.measureText(nome).width>1000&&W.length>1){let b=1,d=1e9;for(let q=1;q<W.length;q++){const z=Math.abs(x.measureText(W.slice(0,q).join(' ')).width-x.measureText(W.slice(q).join(' ')).width);if(z<d){d=z;b=q}}L=[W.slice(0,b).join(' '),W.slice(b).join(' ')]}
 let fs=L.length>1?176:230;x.font=`500 ${fs}px Saira`;while(Math.max(...L.map(t=>x.measureText(t).width))>960&&fs>80){fs-=4;x.font=`500 ${fs}px Saira`}x.fillStyle=ou;const y0=L.length>1?1400:1450;x.textAlign='center';L.forEach((t,q)=>x.fillText(t,540,y0+q*fs*.9));
 const ye=y0+(L.length-1)*fs*.9;x.font='200 84px Saira';x.fillStyle=EL_BR;elSp(x,G.etapa.toUpperCase(),540,ye+104,6,'center');
 x.textAlign='left';x.fillStyle='rgba(217,179,106,.55)';x.fillRect(64,1752,952,2);x.font='500 62px Saira';x.fillStyle=EL_BR;x.fillText((n1+' '+n2).trim(),62,1832);x.font='bold 25px Fira';x.fillStyle='rgba(243,240,234,.78)';elSp(x,'AVALIADO POR',1016,1800,6,'right');x.fillStyle=EL_OURO;elSp(x,'DAVID LIRA'+(G.data?' · '+G.data:''),1016,1838,4,'right');
 elGrao(x);return elBlob(cv)}
const velhoTreino=gerarTreino;gerarTreino=function(T,i){return EL_FOTOS[T.foto]&&!T.banner&&!T.pre?elTreino(T,i):velhoTreino(T,i)};
