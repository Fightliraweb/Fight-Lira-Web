// Patrocinadores na primeira tela de todas as salas (jan/2027). A lista fica em /assets/js/patrocinadores.js.
function pcPoe(){if(!D||ADMIN&&D===ADMIN||tab!=='hoje'||!window.fxPatro)return;const v=$('#view');if(!v||v.querySelector('.fxp')||document.body.classList.contains('pt-on'))return;
 const f=window.fxPatro(),el=v.querySelector('.elp');
 const t=v.querySelector('.elt');// Personal, Muay Thai e Boxe: a faixa aparece já na primeira tela, entre o botão e o menu
 if(t&&el){f.classList.add('mini');t.style.height='calc(100svh - 140px - env(safe-area-inset-bottom))';t.after(f);return}
 f.style.margin='14px -20px 0';const w=v.querySelector('.words');if(w){w.after(f);return}
 const a=v.querySelector('.card,.next,.foco,.pagb');if(a)a.before(f);else v.append(f)}
{const v0=render0;render0=function(){v0();try{pcPoe()}catch(e){console.error(e)}}}
