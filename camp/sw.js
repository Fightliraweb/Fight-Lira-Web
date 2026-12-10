// Camp Fight Lira: deixa o app instalável e abre a tela mesmo com internet fraca.
// Sempre busca a versão nova primeiro; só usa a cópia guardada se a internet falhar.
const C='camp-v1';
const BASE=['./','./index.html','./logo.png','./icon-192.png','./manifest.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return; // banco de dados e fotos externas passam direto
  e.respondWith(fetch(r).then(res=>{const u=new URL(r.url).pathname;if(res.ok&&r.mode==='navigate'&&/\/camp\/(index\.html)?$/.test(u)){const cp=res.clone();caches.open(C).then(c=>c.put('./index.html',cp))}return res})
    .catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'&&!/painel/.test(r.url)?caches.match('./index.html'):undefined))));
});
