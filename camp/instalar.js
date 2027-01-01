// Botão "Instalar o app" do Camp Fight Lira (Android e iPhone)
(function(){
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
  const naTela=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  if(naTela)return;
  const ua=navigator.userAgent, ios=/iphone|ipad|ipod/i.test(ua)||(/Macintosh/.test(ua)&&'ontouchend' in document);
  const safari=ios&&!/CriOS|FxiOS|EdgiOS|Instagram|FBAN|FBAV|WhatsApp/i.test(ua);
  const inApp=/Instagram|FBAN|FBAV|WhatsApp|wv\)/i.test(ua);
  let ev=null;
  const css=document.createElement('style');
  css.textContent=`#inst-b{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:15;display:flex;align-items:center;gap:10px;border:1px solid rgba(232,176,74,.55);background:linear-gradient(180deg,#1b1b20,#0f0f12);color:#fff;border-radius:999px;padding:10px 14px 10px 10px;font:700 14px system-ui,sans-serif;letter-spacing:.3px;box-shadow:0 10px 30px rgba(0,0,0,.6),0 0 24px rgba(224,20,31,.25);cursor:pointer;white-space:nowrap}
#inst-b img{width:30px;height:30px;border-radius:8px}#inst-b .x{margin-left:4px;color:#9a9a9a;font-size:18px;padding:0 4px}
body.sem-nav #inst-b{bottom:calc(22px + env(safe-area-inset-bottom))}
#inst-m{position:fixed;inset:0;z-index:30;background:rgba(0,0,0,.9);backdrop-filter:blur(6px);display:flex;align-items:flex-end;justify-content:center}
#inst-m .c{width:100%;max-width:440px;background:#111114;border-top:2px solid #e0141f;border-radius:22px 22px 0 0;padding:26px 22px calc(26px + env(safe-area-inset-bottom));text-align:center;color:#fff;font-family:system-ui,sans-serif}
#inst-m img.i{width:84px;height:84px;border-radius:20px;box-shadow:0 0 40px rgba(224,20,31,.35)}
#inst-m h3{font-family:Anton,Impact,sans-serif;font-weight:400;font-size:30px;margin:12px 0 4px;letter-spacing:.5px}
#inst-m p{color:#bdbdbd;font-size:15px;margin:0 0 16px;line-height:1.4}
#inst-m ol{text-align:left;margin:0 0 6px;padding:0;list-style:none;counter-reset:p}
#inst-m li{counter-increment:p;display:flex;gap:12px;align-items:center;padding:12px 0;border-top:1px solid #222;font-size:16px}
#inst-m li:before{content:counter(p);flex:none;width:30px;height:30px;border-radius:50%;background:#e0141f;display:grid;place-items:center;font-weight:800}
#inst-m b{color:#e8b04a}#inst-m svg{width:20px;height:20px;vertical-align:-4px;fill:none;stroke:#4da3ff;stroke-width:2}
#inst-m .ok{display:block;width:100%;border:0;border-radius:16px;padding:16px;font-weight:800;font-size:17px;color:#fff;background:linear-gradient(180deg,#f0202b,#b30e18);margin-top:16px;cursor:pointer}
#inst-m .no{background:none;border:0;color:#9a9a9a;font-size:14px;margin-top:12px;cursor:pointer}`;
  document.head.appendChild(css);
  const share='<svg viewBox="0 0 24 24"><path d="M12 3v12M7 8l5-5 5 5M5 12v8h14v-8"/></svg>';
  function folha(){
    let corpo;
    if(ev){corpo='<p>Coloca o Camp na tela do seu celular. Toca uma vez e já abre na sua sala.</p><button class="ok" id="inst-go">INSTALAR AGORA</button>';}
    else if(ios&&!inApp){
      // iOS 26 em diante esconde o Compartilhar nos 3 pontinhos do Safari
      const crios=/CriOS/i.test(ua),v=+((ua.match(/Version\/(\d+)/)||[])[1]||0);
      const p1=crios?'Toca em '+share+' <b>Compartilhar</b>, na barra do endereço':safari&&v>=26?'Toca nos <b>3 pontinhos</b> da barra do Safari e depois em '+share+' <b>Compartilhar</b>':'Toca em '+share+' <b>Compartilhar</b>, na barra do Safari';
      corpo='<p>Deixa esta tela aberta e segue os passos:</p><ol><li><span>'+p1+'</span></li><li><span>Desce a lista e toca em <b>Adicionar à Tela de Início</b></span></li><li><span>Toca em <b>Adicionar</b>, no canto de cima</span></li><li><span>Abre pelo <b>ícone novo</b> e entra com turma, nome e 4 números</span></li></ol><button class="ok" id="inst-fx">ENTENDI</button>';}
    else if(inApp){corpo='<p>Abre este link no '+(ios?'<b>Safari</b>':'<b>Chrome</b>')+' para instalar:</p><ol><li><span>Toca nos <b>3 pontinhos</b> e em <b>Abrir no navegador</b></span></li><li><span>Já no '+(ios?'Safari':'Chrome')+', segue o passo a passo que aparece</span></li></ol><button class="ok" id="inst-cp">COPIAR O LINK</button>';}
    else{corpo='<p>No Chrome:</p><ol><li><span>Toca nos <b>3 pontinhos</b> lá em cima, no canto direito</span></li><li><span>Toca em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b></span></li><li><span>Confirma em <b>Instalar</b></span></li></ol><button class="ok" id="inst-fx">ENTENDI</button>';}
    const m=document.createElement('div');m.id='inst-m';
    m.innerHTML='<div class="c"><img class="i" src="icon-192.png" alt=""><h3>CAMP NO SEU CELULAR</h3>'+corpo+'<button class="no" id="inst-nao">Agora não</button></div>';
    document.body.appendChild(m);
    const fecha=()=>m.remove();
    m.addEventListener('click',e=>{if(e.target===m)fecha()});
    m.querySelector('#inst-nao').onclick=fecha;
    const fx=m.querySelector('#inst-fx');if(fx)fx.onclick=fecha;
    const cp=m.querySelector('#inst-cp');if(cp)cp.onclick=()=>{const u=location.origin+'/camp/?instalar';(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>{cp.textContent='LINK COPIADO ✓'}).catch(()=>{cp.textContent=u})};
    const go=m.querySelector('#inst-go');if(go)go.onclick=async()=>{fecha();ev.prompt();try{const r=await ev.userChoice;if(r.outcome==='accepted')botao(false)}catch(e){}ev=null};
  }
  window.instFolha=folha;
  let b;
  function botao(mostra){
    if(!mostra){b&&b.remove();b=null;return}
    if(b)return;
    b=document.createElement('button');b.id='inst-b';
    b.innerHTML='<img src="icon-192.png" alt="">Instalar o app<span class="x" aria-label="Fechar">×</span>';
    b.onclick=e=>{if(e.target.classList.contains('x')){try{sessionStorage.setItem('inst-x','1')}catch(_){}botao(false);return}folha()};
    document.body.appendChild(b);
  }
  function navVisivel(){const a=document.getElementById('app');document.body.classList.toggle('sem-nav',!a||a.classList.contains('hide'))}
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e});
  window.addEventListener('appinstalled',()=>botao(false));
  const inicia=()=>{
    let x=null;try{x=sessionStorage.getItem('inst-x')}catch(_){}
    navVisivel();new MutationObserver(navVisivel).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']});
    if(!x)botao(true);
    if(/[?&]instalar/.test(location.search))setTimeout(folha,ev?0:900);
  };
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',inicia):inicia();
})();
