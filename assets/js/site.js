/* MENU GLOBAL — Fight Lira e DFL no mesmo site (atualizado 25/11/2026)
 * Páginas do DFL ganham menu próprio; páginas da Fight Lira ganham a faixa DFL no topo e o botão DFL em destaque. */
const PAGINA = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
const PAGINAS_DFL = ['dfl.html','dfl1.html','dfl3.html','dfl-valquirias.html','inscricoes.html','seminarios.html','projeto-social.html','acoes-sociais.html'];
const EH_DFL = PAGINAS_DFL.includes(PAGINA) || PAGINA.startsWith('seminario');
const WA_AULA = 'https://wa.me/553599101762?text=' + encodeURIComponent('Olá! Quero agendar minha aula experimental na Fight Lira.');
const INSCR = 'proximos-eventos/inscricoes-dfl-valquirias-2/';

(function estiloMenu(){
  const st = document.createElement('style');
  st.textContent = `
  .dfl-bar{position:fixed;left:0;right:0;top:0;z-index:110;height:36px;display:flex;align-items:center;justify-content:center;gap:12px;
    background:linear-gradient(90deg,#7b0004,#e3262b 30%,#e3262b 70%,#7b0004);color:#fff;text-decoration:none;
    font:800 11px/1 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.22em;text-transform:uppercase;box-shadow:0 6px 18px rgba(0,0,0,.35)}
  .dfl-bar b{font-family:Anton,sans-serif;font-weight:400;font-size:17px;letter-spacing:.06em}
  .dfl-bar .seta{display:inline-block;transition:transform .2s}.dfl-bar:hover .seta{transform:translateX(4px)}
  body.tem-dfl-bar{padding-top:36px}body.tem-dfl-bar .nav{top:36px}
  .nav-links a.nav-dfl{border:1px solid rgba(227,38,43,.75)!important;color:#fff;background:rgba(227,38,43,.12)}
  .nav-links a.nav-dfl:hover{background:rgba(227,38,43,.28)}
  .mobile-panel a.m-dfl{color:var(--red)}
  .mobile-panel a.mobile-wa{margin-top:18px;min-height:56px;display:flex;align-items:center;justify-content:center;border:0;border-radius:999px;background:linear-gradient(180deg,#f12f36,#a70006);font-family:Archivo,Arial,sans-serif;font-size:13px!important;font-weight:900;letter-spacing:.1em;text-align:center}
  .mobile-panel a.m-volta{font-size:20px!important;color:var(--muted);border-bottom:0!important;padding-top:18px!important}
  .brand-dfl{font-family:Anton,sans-serif;font-size:30px;letter-spacing:.04em;display:flex;align-items:baseline;gap:10px}
  .brand-dfl small{font:700 9px 'JetBrains Mono',monospace;letter-spacing:.2em;color:var(--muted);white-space:nowrap}
  .nav-links a{white-space:nowrap}
  @media(max-width:1240px){.brand-dfl small{display:none}}
  @media(max-width:640px){.dfl-bar{font-size:12px;letter-spacing:.08em;gap:8px}.dfl-bar b{font-size:15px}}`;
  document.head.appendChild(st);
})();

const desktopMenu = document.querySelector('.nav-links');
const mobileMenu = document.querySelector('.mobile-panel');

if (EH_DFL) {
  const brand = document.querySelector('.nav .brand');
  if (brand) { brand.setAttribute('href','dfl.html'); brand.innerHTML = '<span class="brand-dfl">D<span class="red">F</span>L <small>DESAFIO FIGHT LIRA</small></span>'; }
  if (desktopMenu) desktopMenu.innerHTML = `
    <a href="dfl.html#eventos">Eventos</a>
    <a href="${INSCR}atletas.html">Atletas</a>
    <a href="seminarios.html">Seminários</a>
    <a href="projeto-social.html">Social</a>
    <a href="dfl.html#patrocinadores">Patrocinadores</a>
    <a href="index.html">← Fight Lira</a>
    <a class="nav-cta" href="dfl.html#eventos">Inscrever atleta</a>`;
  if (mobileMenu) mobileMenu.innerHTML = `
    <button class="mobile-close" aria-label="Fechar menu">×</button>
    <a href="dfl.html#eventos">Eventos</a>
    <a href="${INSCR}">Ficha Valkírias 2</a>
    <a href="proximos-eventos/inscricoes-dfl-4/">Ficha DFL 4</a>
    <a href="${INSCR}atletas.html">Atletas confirmadas</a>
    <a href="seminarios.html">Seminários</a>
    <a href="projeto-social.html">Projeto Social</a>
    <a href="dfl.html#patrocinadores">Patrocinadores</a>
    <a class="m-volta" href="index.html">← Academia Fight Lira</a>`;
} else {
  if (desktopMenu) desktopMenu.innerHTML = `
    <a href="index.html#horarios">Horários</a>
    <a href="personal-fight.html">Personal Fight</a>
    <a href="muaythai.html">Muay Thai</a>
    <a href="jiujitsu.html">Jiu-Jitsu</a>
    <a href="professores.html">Professores</a>
    <a href="camp/">Área do Aluno</a>
    <a class="nav-dfl" href="dfl.html">DFL →</a>
    <a class="nav-cta" href="${WA_AULA}" target="_blank" rel="noopener">Aula experimental</a>`;
  if (mobileMenu) mobileMenu.innerHTML = `
    <button class="mobile-close" aria-label="Fechar menu">×</button>
    <a href="index.html">Início</a>
    <a href="index.html#horarios">Turmas e horários</a>
    <a href="personal-fight.html">Personal Fight</a>
    <a href="muaythai.html">Muay Thai</a>
    <a href="jiujitsu.html">Jiu-Jitsu</a>
    <a href="index.html#kids">Kids</a>
    <a href="professores.html">Professores</a>
    <a href="index.html#contato">Contato</a>
    <a href="camp/">Área do Aluno</a>
    <a class="m-dfl" href="dfl.html">DFL →</a>
    <a class="mobile-wa" href="${WA_AULA}" target="_blank" rel="noopener">Agendar aula experimental</a>`;
  const bar = document.createElement('a');
  bar.className = 'dfl-bar'; bar.href = 'dfl.html';
  bar.innerHTML = '<b>DFL</b><span>Eventos e inscrições</span><span class="seta">→</span>';
  document.body.prepend(bar); document.body.classList.add('tem-dfl-bar');
}

/* VOCÊ ESTÁ AQUI (28/11/2026): marca no menu a página/seção atual e fecha as páginas de modalidade com o próximo passo */
(function voceEstaAqui(){
  const st=document.createElement('style');
  st.textContent=`.nav-links a.aqui{color:#fff;border-color:rgba(227,38,43,.85)!important;background:rgba(227,38,43,.16)}
  .mobile-panel a.aqui{color:var(--red)}.mobile-panel a.aqui:before{content:'● ';font-size:.6em;vertical-align:middle}
  .proximo-passo{padding:64px clamp(20px,4vw,56px);text-align:center;border-top:1px solid var(--line);background:linear-gradient(180deg,#0b0b0b,#140405)}
  .proximo-passo small{display:block;font:700 11px 'JetBrains Mono',monospace;letter-spacing:.24em;color:var(--red);text-transform:uppercase}
  .proximo-passo h2{font-family:Anton,sans-serif;font-weight:400;font-size:clamp(34px,6vw,64px);line-height:.95;margin:12px 0 10px;text-transform:uppercase}
  .proximo-passo p{color:var(--muted);max-width:520px;margin:0 auto 22px;line-height:1.5}
  .proximo-passo .buttons{justify-content:center}`;
  document.head.appendChild(st);
  const alvo=(h)=>{const u=new URL(h,location.href),g=u.pathname.split('/').filter(Boolean);let f=(g.pop()||'index.html').toLowerCase();if(u.pathname.endsWith('/')&&g.length+1&&f!=='index.html')f+='/';return f+(u.hash||'')};
  const links=[...document.querySelectorAll('.nav-links a:not(.nav-cta),.mobile-panel a:not(.mobile-wa)')];
  const marcar=(chave)=>links.forEach(a=>{const on=alvo(a.getAttribute('href'))===chave;a.classList.toggle('aqui',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  const pag=PAGINA==='acoes-sociais.html'?'projeto-social.html':PAGINA;
  if(pag==='dfl.html'){
    const secs=['eventos','arquivo','patrocinadores'].map(id=>document.getElementById(id)).filter(Boolean);
    const atual=()=>{let k='';const y=innerHeight*.35;secs.forEach(s=>{if(s.getBoundingClientRect().top<y)k='dfl.html#'+(s.id==='arquivo'?'eventos':s.id)});marcar(k)};
    addEventListener('scroll',atual,{passive:true});atual();
  } else if(pag==='index.html'&&!EH_DFL){
    const secs=['horarios','kids','contato'].map(id=>document.getElementById(id)).filter(Boolean);
    const atual=()=>{let k='index.html';const y=innerHeight*.35;secs.forEach(s=>{if(s.getBoundingClientRect().top<y)k='index.html#'+s.id});
      if(k==='index.html#kids'&&!links.some(a=>alvo(a.getAttribute('href'))===k))k='index.html#horarios';marcar(k)};
    addEventListener('scroll',atual,{passive:true});atual();
  } else marcar(pag);
  const MOD={'muaythai.html':['Muay Thai','Venha fazer uma aula de Muay Thai. A primeira é por nossa conta.'],
             'jiujitsu.html':['Jiu-Jitsu','Venha fazer uma aula de Jiu-Jitsu. A primeira é por nossa conta.'],
             'professores.html':['','Conheça a equipe no tatame. A primeira aula é por nossa conta.']}[PAGINA];
  const foot=document.querySelector('footer');
  if(MOD&&foot){const wa='https://wa.me/553599101762?text='+encodeURIComponent('Olá! Quero agendar minha aula experimental'+(MOD[0]?' de '+MOD[0]:'')+'.');
    const sec=document.createElement('section');sec.className='proximo-passo';
    sec.innerHTML=`<small>Próximo passo</small><h2>Agende sua aula experimental</h2><p>${MOD[1]}</p>
    <div class="buttons"><a class="btn primary" href="${wa}" target="_blank" rel="noopener">Agendar pelo WhatsApp</a><a class="btn" href="index.html#horarios">Ver horários</a></div>`;
    foot.before(sec)}
})();

const nav=document.querySelector('.nav');if(nav){addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>35),{passive:true});}
const mb=document.querySelector('.menu-btn'),mp=document.querySelector('.mobile-panel'),mc=document.querySelector('.mobile-close');
if(mb&&mp){mb.addEventListener('click',()=>mp.classList.add('open'));mc?.addEventListener('click',()=>mp.classList.remove('open'));mp.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mp.classList.remove('open')))}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.10});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

function setupCarousel(){
  const track=document.querySelector('[data-carousel-track]');
  if(!track)return;
  const slides=[...track.children],dots=document.querySelector('[data-carousel-dots]');
  let idx=0,timer;
  slides.forEach((_,i)=>{
    const d=document.createElement('span');
    d.className='dot'+(i===0?' active':'');
    dots.appendChild(d)
  });
  const dotEls=[...dots.children];
  const show=i=>{
    idx=(i+slides.length)%slides.length;
    track.style.transform=`translateX(-${idx*100}%)`;
    dotEls.forEach((d,j)=>d.classList.toggle('active',j===idx));
    restart()
  };
  const restart=()=>{
    clearInterval(timer);
    timer=setInterval(()=>show(idx+1),5600)
  };
  document.querySelector('[data-prev]')?.addEventListener('click',()=>show(idx-1));
  document.querySelector('[data-next]')?.addEventListener('click',()=>show(idx+1));
  restart();
  document.querySelector('.carousel')?.addEventListener('mouseenter',()=>clearInterval(timer));
  document.querySelector('.carousel')?.addEventListener('mouseleave',restart)
}
setupCarousel();

document.querySelectorAll('[data-room]').forEach(btn=>btn.addEventListener('click',()=>{
  const id=btn.getAttribute('data-room');
  document.querySelectorAll('.room-view').forEach(v=>v.classList.toggle('active',v.id===id));
  document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'center'});
}));

/* Fight Lira 9.9.5 — Parceiros escalável até 15+ logos
   Mostra apenas logos reais cadastradas.
   Troca automática a cada 3 segundos em loop infinito.
*/
(function setupPartnerLoop995(){
  const strip=document.querySelector('.partner-strip-official');
  if(!strip)return;

  const cards=[...strip.querySelectorAll('.sponsor-card')];
  if(!cards.length)return;

  const style=document.createElement('style');
  style.id='fight-lira-partners-995';
  style.textContent=`
    .partner-feature{
      padding:30px clamp(20px,4vw,56px) 34px!important;
      background:linear-gradient(180deg,#0b0b0b,#080808)!important;
      overflow:hidden;
    }
    .partner-feature-head{
      margin-bottom:14px!important;
      display:block!important;
    }
    .partner-feature-title{
      font-size:clamp(31px,3.6vw,50px)!important;
      line-height:.94!important;
      margin-top:5px!important;
    }
    .partner-feature-copy{display:none!important}

    .partner-strip-official.partner-loop-995{
      position:relative!important;
      display:block!important;
      width:min(100%,760px)!important;
      max-width:760px!important;
      height:156px!important;
      min-height:156px!important;
      margin:0 auto!important;
      padding:0!important;
      overflow:hidden!important;
      background:transparent!important;
    }

    .partner-loop-995 .sponsor-card{
      position:absolute!important;
      left:50%!important;
      top:50%!important;
      width:188px!important;
      height:116px!important;
      min-height:0!important;
      padding:11px!important;
      margin:0!important;
      display:flex!important;
      align-items:center!important;
      justify-content:center!important;
      border-radius:17px!important;
      border:1px solid rgba(255,255,255,.07)!important;
      background:
        radial-gradient(circle at 50% 45%,rgba(255,255,255,.025),transparent 62%),
        #070707!important;
      box-shadow:
        0 13px 28px rgba(0,0,0,.34),
        inset 0 1px 0 rgba(255,255,255,.025)!important;
      opacity:0!important;
      transform:translate(-50%,-50%) scale(.72)!important;
      transition:
        transform .62s cubic-bezier(.2,.75,.2,1),
        opacity .48s ease,
        border-color .48s ease,
        box-shadow .48s ease!important;
      pointer-events:none!important;
      z-index:0!important;
    }

    .partner-loop-995 .sponsor-card::before{display:none!important}

    .partner-loop-995 .sponsor-card img{
      width:auto!important;
      height:auto!important;
      max-width:88%!important;
      max-height:90px!important;
      object-fit:contain!important;
      animation:none!important;
      filter:drop-shadow(0 7px 13px rgba(0,0,0,.35))!important;
    }

    .partner-loop-995 .sponsor-pdk img{
      max-width:74%!important;
      max-height:96px!important;
    }
    .partner-loop-995 .sponsor-pagpouco img{
      max-width:86%!important;
      max-height:88px!important;
    }
    .partner-loop-995 .sponsor-caipiovs img{
      max-width:82%!important;
      max-height:91px!important;
    }

    .partner-loop-995 .sponsor-card.is-prev{
      opacity:.34!important;
      transform:translate(calc(-50% - 224px),-50%) scale(.84)!important;
      z-index:1!important;
    }
    .partner-loop-995 .sponsor-card.is-active{
      opacity:1!important;
      transform:translate(-50%,-50%) scale(1)!important;
      border-color:rgba(240,200,63,.24)!important;
      box-shadow:
        0 19px 38px rgba(0,0,0,.48),
        0 0 22px rgba(240,200,63,.035),
        inset 0 1px 0 rgba(255,255,255,.04)!important;
      z-index:3!important;
    }
    .partner-loop-995 .sponsor-card.is-next{
      opacity:.34!important;
      transform:translate(calc(-50% + 224px),-50%) scale(.84)!important;
      z-index:1!important;
    }

    @media(max-width:640px){
      .partner-feature{
        padding:26px 18px 28px!important;
      }
      .partner-strip-official.partner-loop-995{
        width:100%!important;
        height:142px!important;
        min-height:142px!important;
        overflow:visible!important;
      }
      .partner-loop-995 .sponsor-card{
        width:164px!important;
        height:104px!important;
      }
      .partner-loop-995 .sponsor-card img{
        max-height:80px!important;
      }
      .partner-loop-995 .sponsor-card.is-prev{
        opacity:.20!important;
        transform:translate(calc(-50% - 174px),-50%) scale(.76)!important;
      }
      .partner-loop-995 .sponsor-card.is-next{
        opacity:.20!important;
        transform:translate(calc(-50% + 174px),-50%) scale(.76)!important;
      }
    }

    @media(prefers-reduced-motion:reduce){
      .partner-loop-995 .sponsor-card{
        transition:opacity .2s ease!important;
      }
    }
  `;
  document.head.appendChild(style);

  strip.classList.add('partner-loop-995');

  let index=0;
  let timer=null;

  const clearStates=()=>{
    cards.forEach(card=>{
      card.classList.remove('is-prev','is-active','is-next');
      card.setAttribute('aria-hidden','true');
    });
  };

  const render=()=>{
    clearStates();

    if(cards.length===1){
      cards[0].classList.add('is-active');
      cards[0].setAttribute('aria-hidden','false');
      return;
    }

    if(cards.length===2){
      cards[index].classList.add('is-active');
      cards[index].setAttribute('aria-hidden','false');
      cards[(index+1)%2].classList.add('is-next');
      cards[(index+1)%2].setAttribute('aria-hidden','false');
      return;
    }

    const prev=(index-1+cards.length)%cards.length;
    const next=(index+1)%cards.length;

    cards[prev].classList.add('is-prev');
    cards[index].classList.add('is-active');
    cards[next].classList.add('is-next');

    cards[prev].setAttribute('aria-hidden','false');
    cards[index].setAttribute('aria-hidden','false');
    cards[next].setAttribute('aria-hidden','false');
  };

  const start=()=>{
    clearInterval(timer);
    if(cards.length>1){
      timer=setInterval(()=>{
        index=(index+1)%cards.length;
        render();
      },3000);
    }
  };

  render();
  start();

  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){
      clearInterval(timer);
    }else{
      start();
    }
  });
})();


/* Fight Lira 9.9.6 — troca para logos transparentes */
(function applyTransparentPartnerLogos996(){
  const swaps = [
    ['.sponsor-pdk img','assets/img/partners/pdk-personal-doktor.webp'],
    ['.sponsor-pagpouco img','assets/img/partners/pag-pouco.webp'],
    ['.sponsor-caipiovs img','assets/img/partners/caipiovs.webp']
  ];
  swaps.forEach(([selector,src])=>{
    const img=document.querySelector(selector);
    if(img) img.setAttribute('src',src);
  });
})();
