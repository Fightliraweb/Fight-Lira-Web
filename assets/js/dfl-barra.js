/* Barra do DFL nas páginas soltas (eventos antigos, inscrição, atletas) — 28/11/2026 */
(function(){
  const V='/proximos-eventos/inscricoes-dfl-valquirias-2/';
  const L=[['/dfl.html#eventos','Eventos'],[V+'atletas.html','Atletas'],['/seminarios.html','Seminários'],['/index.html','← Fight Lira']];
  const aqui=location.pathname.replace(/index\.html$/,'');
  // fichas abertas: em cada ficha o botão aponta para ela mesma; fora delas, para a escolha do evento
  const I=/^\/proximos-eventos\/inscricoes-[^/]+\/$/.test(aqui)?aqui:'/dfl.html#eventos';
  const st=document.createElement('style');
  st.textContent=`.dflb{position:sticky;top:0;z-index:15;display:flex;align-items:center;gap:6px;padding:10px 14px;background:rgba(8,8,8,.94);backdrop-filter:blur(8px);border-bottom:1px solid rgba(227,38,43,.45);font:700 12px/1 Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;overflow-x:auto;scrollbar-width:none}
  .dflb::-webkit-scrollbar{display:none}.dflb a{color:#ddd;text-decoration:none;padding:8px 11px;border-radius:999px;white-space:nowrap;border:1px solid transparent}
  .dflb a.lg{font:400 22px/1 Anton,Impact,sans-serif;color:#fff;letter-spacing:.04em;padding:4px 10px 4px 0}.dflb a.lg b{color:#e3262b;font-weight:400}
  .dflb a.on{color:#fff;border-color:rgba(227,38,43,.85);background:rgba(227,38,43,.16)}
  .dflb a.ins{margin-left:auto;background:linear-gradient(180deg,#f12f36,#a70006);color:#fff}.dflb a.ins.on{box-shadow:0 0 0 2px #fff inset}`;
  document.head.appendChild(st);
  const b=document.createElement('nav');b.className='dflb';b.setAttribute('aria-label','Menu DFL');
  b.innerHTML='<a class="lg" href="/dfl.html">D<b>F</b>L</a>'+L.map(([h,t])=>`<a href="${h}"${aqui===h.split('#')[0]?' class="on" aria-current="page"':''}>${t}</a>`).join('')+
    `<a class="ins${aqui===I?' on':''}" href="${I}"${aqui===I?' aria-current="page"':''}>Inscrever atleta</a>`;
  if(document.querySelector('.progress'))b.style.position='static';
  document.body.prepend(b);
})();
