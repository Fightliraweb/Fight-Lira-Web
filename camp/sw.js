// Camp Fight Lira: deixa o app instalável e abre a tela mesmo com internet fraca.
// A página vem da internet primeiro; a cópia guardada só entra se ela falhar ou demorar 4 segundos.
const C='camp-v2';
const BASE=['./','./index.html','./logo.png','./icon-192.png','./manifest.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Arquivo com ?v= nunca muda: usa a cópia do celular. Imagem e letra: mostra a cópia e troca por trás.
const guarda=(k,res)=>{if(res.ok&&res.status===200){const cp=res.clone();return caches.open(C).then(c=>c.put(k,cp)).catch(()=>{})}return Promise.resolve()};
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range'))return; // banco de dados e fotos externas passam direto
  if(r.mode==='navigate'){
    if(!/\/camp\/(index\.html)?$/.test(u.pathname))return; // o painel do professor sempre vem da internet
    const rede=fetch(r).then(res=>{if(res.ok)e.waitUntil(guarda('./index.html',res));return res});rede.catch(()=>{});
    const demora=new Promise(ok=>setTimeout(ok,4000)).then(()=>caches.match('./index.html')).then(m=>m||rede);
    e.respondWith(Promise.race([rede,demora]).catch(()=>caches.match('./index.html').then(m=>m||Response.error())));return}
  if(!/\/(camp|assets\/img\/ficha-vk2|assets\/js)\/.*\.(js|css|webp|png|jpg|ttf|woff2|json)$/.test(u.pathname)||/sw\.js$/.test(u.pathname))return;
  e.respondWith(caches.match(r).then(m=>{
    if(m&&u.searchParams.has('v'))return m;
    const rede=fetch(r).then(res=>{e.waitUntil(guarda(r,res));return res});
    if(m){e.waitUntil(rede.catch(()=>{}));return m}
    return rede}));
});

// avisos no celular
self.addEventListener('push',e=>{let m={};try{m=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(m.titulo||'Camp Fight Lira',{body:m.texto||'',icon:'icon-192.png',badge:'selo-aviso.png',tag:m.tag||'camp',renotify:true,lang:'pt-BR',data:{ir:m.ir||'hoje'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const ir=(e.notification.data||{}).ir||'hoje';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{const c=L.find(x=>/\/camp\/(index\.html)?(\?|#|$)/.test(x.url));if(c)return c.focus().then(x=>(x||c).postMessage({ir}));return self.clients.openWindow('./?app=1&ir='+encodeURIComponent(ir))}))});
