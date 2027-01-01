// Visual com material e luz (jan/2027). Liberado para todos do Personal e do Muay Thai em 01/01/2027. ME_TODOS=false volta só para a sala do David.
// Só muda aparência: nada aqui grava no banco.
const ME_TODOS=true;
const meOn=()=>elOn()&&(ME_TODOS||D.alunoId===NV_EXEMPLO);
// caminho do teste: cada treino feito é uma medalha; o que falta é o encaixe vazio
function meTrilha(toca){const Q=vdPassos();if(!Q)return '';const {T,R}=Q,N=R.length,W=346,C=5,x0=36,s=68.5,y0=42,g=70,falta=R.filter(r=>!r.s).length,prox=R.findIndex(r=>!r.s),ult=R.map(r=>r.s).lastIndexOf('p'),lin=Math.max(1,Math.ceil(N/C)),dir=!N||lin%2===1;
 const pos=i=>{const r=Math.floor(i/C),c=i%C;return [x0+(r%2?C-1-c:c)*s,y0+r*g]},volta=(r,y2)=>{const x=r%2?x0:x0+4*s,k=r%2?-40:40;return `L${x} ${y0+r*g}C${x+k} ${y0+r*g} ${x+k} ${y2} ${x} ${y2}`};
 const tr=n=>{let p=`M${pos(0).join(' ')}`;for(let i=1;i<=n;i++)p+=i%C?`L${pos(i).join(' ')}`:volta(i/C-1,y0+i/C*g);return p};
 const yT=N?y0+(lin-1)*g+96:76,xT=dir?W-76:76,H=yT+76,yu=y0+(lin-1)*g,lx=N?pos(N-1)[0]:0,xr=dir?Math.max(lx,xT-44):Math.min(lx,xT+44),cam=N?tr(N-1)+`L${xr} ${yu}C${dir?xr+44:xr-44} ${yu} ${xT} ${yu+20} ${xT} ${yT}`:'',feito=ult>0?tr(ult):'';
 const hoje=Math.round((elDt(T.dia)-elDt(elIso(new Date())))/864e5),sem=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'][elDt(T.dia).getDay()],pc=x=>(x/W*100).toFixed(2)+'%';
 return `${elH('Caminho do teste',falta?`${falta>1?'faltam':'falta'} ${falta} treino${falta>1?'s':''}`:hoje===0?'é hoje':hoje===1?'é amanhã':'')}<${toca?'button onclick="ir(\'teste\')"':'div'} class="vtr" aria-label="${R.filter(r=>r.s==='p').length} treinos feitos, ${falta} até o teste de ${elBr(T.dia)}"><div class="pc" style="height:${H}px" aria-hidden="true">
 <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${cam?`<path class="t" d="${cam}"/><path class="tl" d="${cam}" transform="translate(0 3.5)"/>`:''}${feito?`<path class="u" pathLength="1" d="${feito}"/><path class="ul" pathLength="1" d="${feito}" transform="translate(0 -1.5)"/>`:''}</svg>
 ${R.map((r,i)=>{const [x,y]=pos(i);return `<span class="mo ${r.s||(i===prox?'h':'')}" style="left:${pc(x)};top:${y}px;animation-delay:${(.15+i*.09).toFixed(2)}s">${+r.k.slice(8)}</span>`}).join('')}
 <span class="mop" style="top:${yT-59}px;${dir?'right':'left'}:17px"><b>${EL_NIVEIS[T.nivel-1]}</b><small>minutos</small></span>
 <span class="moi" style="top:${yT-22}px;${dir?'left:20px':'left:153px'}">Seu teste<b>${sem}, ${elBr(T.dia)}</b>${T.nivel<3?'Vale o nível '+(T.nivel+1):'Nível máximo'}</span></div></${toca?'button':'div'}>`}
{const v0=vdTrilha;vdTrilha=function(t){return meOn()?meTrilha(t):v0(t)}}
{const v0=render0;render0=function(){document.body.classList.toggle('me',!!D&&meOn()&&!ptTranca());v0()}}
{const v0=painel;painel=function(){document.body.classList.remove('me');v0()}}
if(D&&meOn())render();
