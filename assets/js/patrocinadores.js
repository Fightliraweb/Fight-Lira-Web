// Faixa de patrocinadores (jan/2027): usada na Sala de Guerra (camp) e nas fichas de inscrição.
// Entrou ou saiu patrocinador: mexer só nesta lista. A home e o dfl.html têm a própria faixa. claro = logo escura, pede fundo claro.
(function(){
  var L=[['rima','RIMA Assessoria Contábil',1],['silva','Silva Sports'],['pdk','PDK Personal Doktor'],['pag','Supermercado Pague Pouco'],['marina','Dra. Marina Faria'],['caipi','CaipiOvos']];
  var css=document.createElement('style');
  css.textContent='.fxp{margin:0;padding:12px 0 14px;overflow:hidden;border-block:1px solid rgba(255,255,255,.12);background:rgba(0,0,0,.35)}.fxp p{margin:0 0 9px;text-align:center;font:600 13px/1.2 Fira,Archivo,system-ui,sans-serif;letter-spacing:0;color:#bdb8b3}'+
   '.fxp .j{overflow:hidden}.fxp .t{display:flex;width:max-content;animation:fxp 26s linear infinite}.fxp .g{display:flex;gap:9px;padding-right:9px}.fxp .c{flex:none;width:132px;height:68px;border-radius:9px;background:#101013;border:1px solid rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;padding:6px 9px;box-sizing:border-box}.fxp .c.cl{background:#eef3fa}'+
   '.fxp.mini{padding:8px 0}.fxp.mini p{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.fxp.mini .c{width:112px;height:56px}.fxp .c img{display:block;width:100%;height:54px;object-fit:contain;position:static;filter:none;border:0;border-radius:0;box-shadow:none;margin:0;max-width:none}@keyframes fxp{to{transform:translateX(-50%)}}.fxp.mini .c img{height:43px}@media(prefers-reduced-motion:reduce){.fxp .t{animation:none}.fxp .j{overflow-x:auto}}';
  document.head.appendChild(css);
  function grupo(oc){return '<div class="g"'+(oc?' aria-hidden="true"':'')+'>'+L.map(function(l){return '<div class="c'+(l[2]?' cl':'')+'"><img src="/assets/img/ficha-vk2/'+l[0]+'.webp" alt="'+(oc?'':l[1])+'"></div>'}).join('')+'</div>'}
  window.fxPatro=function(){var d=document.createElement('div');d.className='fxp';d.setAttribute('aria-label','Patrocinadores');
    d.innerHTML='<p>Nossos parceiros</p><div class="j"><div class="t">'+grupo()+grupo(1)+'</div></div>';
    // não recomeça do zero quando a tela é refeita
    d.querySelector('.t').style.animationDelay='-'+(Date.now()%26000)+'ms';return d};
  document.querySelectorAll('[data-patrocinadores]').forEach(function(e){e.appendChild(window.fxPatro())});
})();
