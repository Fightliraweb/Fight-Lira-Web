// Arte Raio-X do Atleta — usada pelo app do aluno (index.html) e pelo painel do professor
const FASES=['PREPARAÇÃO','DISCIPLINA','DOMÍNIO','VITÓRIA'];
const FRASES=[
 [['Aparecer é a primeira técnica.',''],['Quem conhece o adversário e conhece a si mesmo não teme cem batalhas.','SUN TZU'],['Primeiro o espelho. Depois o saco de pancada. Depois a manopla. Depois a luta.',''],['Mil dias de treino para forjar, dez mil para lapidar.','MIYAMOTO MUSASHI'],[{mt:'A canela endurece um treino de cada vez.',jj:'A pegada endurece um treino de cada vez.'},'']],
 [['Cair sete vezes, levantar oito.','PROVÉRBIO JAPONÊS'],['O golpe repetido hoje vira reflexo amanhã.',''],[{mt:'Todo chute bom já foi errado mil vezes.',jj:'Toda guarda boa já foi passada mil vezes.'},''],['Prepare-se em silêncio. Na hora de agir, caia como um raio.','SUN TZU'],['Quem treina com constância não depende de sorte.','']],
 [['No tatame, técnica vence força. E treino vence técnica.',''],['Hoje, vencer quem você era ontem.','MIYAMOTO MUSASHI'],[{mt:'No clinch, quem treinou respira.',jj:'Embaixo, quem treinou respira.'},''],['O bom guerreiro primeiro se torna invencível. Depois espera a chance de vencer.','SUN TZU'],['Cada round de hoje tira uma dúvida da luta de amanhã.','']],
 [[{mt:'A luta é consequência. O treino é a decisão.',jj:'A faixa é consequência. O treino é a decisão.'},''],['Cada treino é um degrau que ninguém tira de você.',''],['Ninguém chega pronto. Chega treinado.',''],['A luta se decide no treino que ninguém viu.',''],['O vencedor vence primeiro e só depois vai à guerra.','SUN TZU']]
];
const MESES_N=['JANEIRO','FEVEREIRO','MARÇO','ABRIL','MAIO','JUNHO','JULHO','AGOSTO','SETEMBRO','OUTUBRO','NOVEMBRO','DEZEMBRO'];
function txtSp(x,t,px,py,sp,align){// texto com espaçamento entre letras
 let w=0;for(const ch of t)w+=x.measureText(ch).width+sp;w-=sp;let cx=align==='right'?px-w:align==='center'?px-w/2:px;
 const a=x.textAlign;x.textAlign='left';for(const ch of t){x.fillText(ch,cx,py);cx+=x.measureText(ch).width+sp}x.textAlign=a;return w}
function quebra(x,t,max){const ws=t.split(' '),ls=[];let l='';ws.forEach(w=>{const tt=l?l+' '+w:w;if(x.measureText(tt).width>max&&l){ls.push(l);l=w}else l=tt});if(l)ls.push(l);return ls}
async function gerarTreino(T,i){
 await Promise.all([document.fonts.load('80px Anton'),document.fonts.load('bold 40px Fira'),document.fonts.load('40px Fira')]);
 const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;const x=cv.getContext('2d');
 const img=s=>new Promise((ok,no)=>{const k=new Image();if(/^https?:/.test(String(s)))k.crossOrigin='anonymous';k.onload=()=>ok(k);k.onerror=no;k.src=k.crossOrigin?s+(String(s).includes('?')?'&':'?')+'cors=1':s});
 const CP=!!T.banner;// competidor: banner do cinturão + foto recortada; demais: arena + escudo Fight Lira
 const [bg,logo,esc,ft]=await Promise.all([img(CP?T.banner:'bg.jpg'),img('logo.png'),CP?null:img('../assets/img/logo-opt.webp').catch(()=>img('logo.png')),T.foto?img(T.foto).catch(()=>null):null]);
 const n=i+1,meta=T.meta,full=n>=meta,pct=Math.min(100,Math.round(100*n/meta)),early=pct<25;
 const dia=T.lista[i],Y=+dia.slice(0,4),M=+dia.slice(5,7),diasMes=new Date(Y,M,0).getDate();
 const fase=Math.min(4,Math.ceil(4*Math.min(n,meta)/meta)),ini=Math.floor((fase-1)*meta/4)+1,k=Math.max(0,n-ini);
 let [fr,au]=FRASES[fase-1][(k+M+48)%5];if(typeof fr==='object')fr=fr[T.mod];
 const RED='#e3242b',AC='#e8b04a',BR='#0e0e10',L=90,R=990;
 // fundo: banner até a linha da frequência
 x.fillStyle=BR;x.fillRect(0,0,1080,1920);
 let g;
 if(CP){const s=760/bg.height,bw=bg.width*s;x.filter='brightness(.5) saturate(1.15) contrast(1.1)';x.drawImage(bg,545-bw*.527,0,bw,760);x.filter='none'}
 else{const s=Math.max(760/bg.height,1080/bg.width),bw=bg.width*s,bh=bg.height*s;x.filter='brightness(.42) contrast(1.15)';x.drawImage(bg,(1080-bw)/2,0,bw,bh);x.filter='none';
  if(ft){x.globalAlpha=.22;x.drawImage(esc,170,130,600,600);x.globalAlpha=1}}
 g=x.createLinearGradient(0,0,1080,0);g.addColorStop(0,'rgba(14,14,16,.6)');g.addColorStop(.5,'rgba(14,14,16,.3)');g.addColorStop(1,'rgba(130,6,12,.55)');x.fillStyle=g;x.fillRect(0,0,1080,760);
 g=x.createLinearGradient(0,0,0,760);g.addColorStop(0,BR);g.addColorStop(.22,'rgba(14,14,16,.1)');g.addColorStop(.62,'rgba(14,14,16,.2)');g.addColorStop(.86,BR);x.fillStyle=g;x.fillRect(0,0,1080,761);
 const fb=660;
 const HERO=CP||/-hero\.(webp|png)$/i.test(String(T.foto||''));// foto recortada: grande, igual à do competidor
 if(HERO&&ft){const fh=560,fw=ft.width*fh/ft.height,fx=825-fw/2;x.save();x.shadowColor='rgba(224,20,31,.8)';x.shadowBlur=40;x.drawImage(ft,fx,fb-fh,fw,fh);x.restore();
  g=x.createLinearGradient(0,fb-120,0,fb);g.addColorStop(0,'rgba(14,14,16,0)');g.addColorStop(1,BR);x.fillStyle=g;x.fillRect(fx-40,fb-120,fw+80,121)}
 else if(ft){// foto comum: quadro com brilho vermelho
  const fx=655,fy=140,fw=345,fh=470,rd=26,pth=()=>{x.beginPath();x.moveTo(fx+rd,fy);x.arcTo(fx+fw,fy,fx+fw,fy+fh,rd);x.arcTo(fx+fw,fy+fh,fx,fy+fh,rd);x.arcTo(fx,fy+fh,fx,fy,rd);x.arcTo(fx,fy,fx+fw,fy,rd);x.closePath()};
  x.save();x.shadowColor='rgba(224,20,31,.75)';x.shadowBlur=45;pth();x.fillStyle=BR;x.fill();x.restore();
  x.save();pth();x.clip();const s=Math.max(fw/ft.width,fh/ft.height),w=ft.width*s,h=ft.height*s;x.drawImage(ft,fx+(fw-w)/2,fy+(fh-h)*.2,w,h);
  g=x.createLinearGradient(0,fy+fh*.7,0,fy+fh);g.addColorStop(0,'rgba(14,14,16,0)');g.addColorStop(1,'rgba(14,14,16,.55)');x.fillStyle=g;x.fillRect(fx,fy,fw,fh);x.restore();
  pth();x.lineWidth=3;x.strokeStyle='rgba(227,36,43,.9)';x.stroke()}
 else if(esc){// sem foto: o escudo da Fight Lira é o destaque
  x.save();x.shadowColor='rgba(224,20,31,.7)';x.shadowBlur=50;x.drawImage(esc,640,170,380,380);x.restore()}
 x.fillStyle=BR;x.fillRect(0,fb,1080,100);
 g=x.createRadialGradient(540,0,10,540,0,800);g.addColorStop(0,'rgba(255,255,255,.09)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920);
 g=x.createRadialGradient(540,1920,10,540,1920,650);g.addColorStop(0,'rgba(227,36,43,.08)');g.addColorStop(1,'rgba(227,36,43,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920);
 // topo
 x.drawImage(logo,L,215,82,82);x.fillStyle='rgba(255,255,255,.85)';x.font='bold 28px Fira';x.textBaseline='alphabetic';txtSp(x,'CAMP FIGHT LIRA',L+102,258,9);
 x.font='bold 21px Fira';x.fillStyle=CP?AC:'rgba(255,255,255,.6)';txtSp(x,CP?'EQUIPE DE COMPETIÇÃO':'ACOMPANHAMENTO INDIVIDUAL',L+102,292,5);
 x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=24;x.font='112px Anton';x.fillStyle='#fff';x.fillText('RAIO-X DO',L,425);x.fillStyle=RED;x.fillText('ATLETA',L,530);
 if(T.apelido){x.font='bold 24px Fira';x.fillStyle=RED;txtSp(x,T.apelido.toUpperCase(),L,572,7)}x.shadowBlur=0;
 let fs=66;x.font=fs+'px Anton';const nm=T.nome.toUpperCase(),nmax=560;while(x.measureText(nm).width>nmax&&fs>40){fs-=2;x.font=fs+'px Anton'}x.fillStyle='#fff';x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=20;x.fillText(nm,L,640);x.shadowBlur=0;
 x.font='27px Fira';x.fillStyle='rgba(255,255,255,.6)';txtSp(x,T.turma+' · '+dia.slice(8,10)+'/'+dia.slice(5,7)+'/'+Y,L,686,3);
 x.fillStyle=AC;x.beginPath();x.arc(L+6,728,6,0,7);x.fill();
 const status=(n>meta?'TREINO EXTRA':full?'MÊS 100% CONCLUÍDO':'TREINO CONCLUÍDO')+' · FASE '+fase+' '+FASES[fase-1];
 x.font='bold 23px Fira';x.fillStyle=full?AC:'rgba(255,255,255,.8)';let sp=6;while(sp>1){let w=0;for(const ch of status)w+=x.measureText(ch).width+sp;if(w<880)break;sp--}txtSp(x,status,L+26,736,sp);
 x.fillStyle='rgba(255,255,255,.12)';x.fillRect(L,760,R-L,1);x.fillRect(L,1130,R-L,1);
 // frequência
 x.font='bold 23px Fira';x.fillStyle='rgba(255,255,255,.5)';txtSp(x,'FREQUÊNCIA DE '+MESES_N[M-1],L,830,8);
 const st=full?['META DO MÊS','BATIDA']:early?['EM','CAMPO']:['EVOLUINDO A','CADA TREINO'];
 x.font='62px Anton';x.fillStyle='#fff';x.fillText(st[0],L,912);x.fillStyle=AC;x.fillText(st[1],L,979);
 const gx=840,gy=945,gr=118;x.lineWidth=10;x.strokeStyle='rgba(255,255,255,.10)';x.beginPath();x.arc(gx,gy,gr,0,7);x.stroke();
 x.strokeStyle=AC;x.lineCap='round';x.beginPath();x.arc(gx,gy,gr,-Math.PI/2,-Math.PI/2+2*Math.PI*Math.max(pct,4)/100);x.stroke();x.lineCap='butt';
 x.fillStyle='#fff';x.textAlign='center';
 if(early){x.font='44px Anton';x.fillText('MÊS',gx,gy-5);x.fillText('INICIADO',gx,gy+45)}else{x.font='84px Anton';x.fillText(pct+'%',gx,gy+28)}
 x.textAlign='left';
 if(n<=3&&!full){
 x.font='bold 23px Fira';x.fillStyle='rgba(255,255,255,.5)';txtSp(x,'JORNADA DO MÊS',L,1195,8);
 const ord=['PRIMEIRO','SEGUNDO','TERCEIRO'][n-1]+' TREINO';let f2=118;x.font=f2+'px Anton';while(x.measureText(ord).width>900&&f2>60){f2-=4;x.font=f2+'px Anton'}x.fillStyle='#fff';x.fillText(ord,L,1335);x.fillStyle=AC;x.font='70px Anton';x.fillText('DE '+MESES_N[M-1],L,1418);
 const sw=(R-L-3*16)/4;FASES.forEach((f,j)=>{const sx=L+j*(sw+16),on=j<fase;
  x.fillStyle=on?AC:'rgba(255,255,255,.12)';x.fillRect(sx,1468,sw,8);
  x.font='bold 19px Fira';x.fillStyle=on?'#fff':'rgba(255,255,255,.35)';txtSp(x,f,sx,1508,3)});
 }else{
 // evolução — escada de treinos: uma barra por treino, sempre subindo até a meta
 x.font='bold 23px Fira';x.fillStyle='rgba(255,255,255,.5)';txtSp(x,'EVOLUÇÃO NO MÊS',L,1195,8);
 const S=Math.max(meta,n),W=R-L,top=1250,base=1500,hmax=base-top-20;
 const bw=Math.min(66,(W-10*(S-1))/S),gap=S>1?(W-bw*S)/(S-1):0,BX=j=>L+j*(bw+gap),BH=j=>Math.max(14,hmax*(j+1)/S);
 const rr=(px,py,w,h,r)=>{x.beginPath();if(x.roundRect)x.roundRect(px,py,w,h,[r,r,2,2]);else x.rect(px,py,w,h)};
 const ym=base-hmax*meta/S;// linha da meta
 x.strokeStyle=AC;x.globalAlpha=full?.8:.45;x.lineWidth=2;x.setLineDash([8,10]);x.beginPath();x.moveTo(L,ym-14);x.lineTo(R,ym-14);x.stroke();x.setLineDash([]);x.globalAlpha=1;
 x.font='bold 21px Fira';x.fillStyle=full?AC:'rgba(232,176,74,.75)';txtSp(x,'META 100%',L,ym-30,5);
 x.fillStyle='rgba(255,255,255,.18)';x.fillRect(L,base+1,W,2);
 const ds=T.lista.slice(0,n).map(d=>d.slice(8,10));
 for(let j=0;j<S;j++){const bx=BX(j),bh=BH(j),by=base-bh;
  if(j<n){const last=j===n-1;
   g=x.createLinearGradient(0,by,0,base);g.addColorStop(0,last?'#ffd27a':AC);g.addColorStop(1,'rgba(232,176,74,'+(last?.35:.18)+')');
   x.save();if(last){x.shadowColor='rgba(232,176,74,.85)';x.shadowBlur=34}rr(bx,by,bw,bh,Math.min(10,bw/4));x.fillStyle=g;x.fill();x.restore();
   x.fillStyle=last?'#fff':'rgba(255,255,255,.55)';x.fillRect(bx,by,bw,last?5:3);
   if(last){x.beginPath();x.arc(bx+bw/2,by-26,10,0,7);x.fillStyle='#fff';x.fill();x.lineWidth=4;x.strokeStyle=AC;x.stroke()}
   x.font=(last?'bold ':'')+(bw<40?'19':'23')+'px Fira';x.fillStyle=last?'#fff':'rgba(255,255,255,.5)';x.textAlign='center';x.fillText(ds[j],bx+bw/2,base+40);x.textAlign='left'}
  else{rr(bx+1,by+1,bw-2,bh-2,Math.min(10,bw/4));x.lineWidth=2;x.strokeStyle='rgba(255,255,255,.10)';x.stroke()}}
 }
 // frase
 x.textAlign='center';x.font='34px Fira';x.fillStyle='rgba(255,255,255,.92)';const ls=quebra(x,'“'+fr+'”',900);let yy=ls.length>1?1595:1620;
 ls.forEach(l=>{x.fillText(l,540,yy);yy+=46});
 if(au){x.font='bold 20px Fira';x.fillStyle='rgba(255,255,255,.45)';txtSp(x,au,540,yy+4,6,'center')}
 // rodapé
 x.textAlign='left';x.font='bold 24px Fira';x.fillStyle='rgba(255,255,255,.7)';txtSp(x,'@lira_personal7',L,1745,4);
 const wr=txtSp(x,'ALPINÓPOLIS–MG',R,1745,4,'right');
 x.fillStyle=RED;const px=R-wr-24,py=1726;x.beginPath();x.arc(px,py,9,Math.PI,0);x.lineTo(px,py+20);x.closePath();x.fill();x.fillStyle=BR;x.beginPath();x.arc(px,py,3.5,0,7);x.fill();
 return new Promise(ok=>cv.toBlob(ok,'image/png'));
}
