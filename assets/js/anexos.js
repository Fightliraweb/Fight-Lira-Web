/* Anexos das fichas do DFL — lê qualquer foto ou PDF, em qualquer celular.
   Ordem: 1) abre e diminui a foto no celular (JPEG 1600 px);
          2) se for HEIC/HEIF que o navegador não abre, converte com heic2any;
          3) se nada abrir, envia o arquivo original como está (até 20 MB).
   Nunca trava a atleta por causa do formato. */
(function(){
  const MAX_ORIGINAL = 20*1024*1024;
  const HEIC_LIB = 'https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js';
  const MIME = {jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',gif:'image/gif',bmp:'image/bmp',
    heic:'image/heic',heif:'image/heif',avif:'image/avif',tif:'image/tiff',tiff:'image/tiff',dng:'image/x-adobe-dng',pdf:'application/pdf'};

  const ext = f => ((f.name||'').split('.').length>1 ? f.name.split('.').pop() : '').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,5);
  const tempo = (p,ms) => Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(new Error('tempo')),ms))]);

  async function cabecalho(f){try{const b=new Uint8Array(await f.slice(0,16).arrayBuffer());return String.fromCharCode(...b)}catch(e){return ''}}
  async function tipo(f){
    const e=ext(f), h=await cabecalho(f);
    if(h.startsWith('%PDF')) return {pdf:true,mime:'application/pdf',ext:'pdf'};
    const heic=/ftyp(heic|heix|hevc|hevx|heim|heis|mif1|msf1)/.test(h) || /heic|heif/.test((f.type||'')+e);
    if(heic) return {heic:true,mime:'image/heic',ext:'heic'};
    const mime=f.type || MIME[e] || 'application/octet-stream';
    return {img: mime.startsWith('image/') || !f.type && e!=='pdf', mime, ext: e || (mime.split('/')[1]||'bin')};
  }

  // desenha num canvas e devolve JPEG; null se o navegador não conseguir
  function paraJpeg(fonte,w,h,max=1600,q=.85){
    const k=Math.min(1,max/Math.max(w,h)); w=Math.max(1,Math.round(w*k)); h=Math.max(1,Math.round(h*k));
    const c=document.createElement('canvas'); c.width=w; c.height=h;
    const g=c.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,w,h); g.drawImage(fonte,0,0,w,h);
    const url=c.toDataURL('image/jpeg',q); c.width=c.height=0;
    return url.length>1000 ? {data:url.split(',')[1],mime:'image/jpeg',ext:'jpg',preview:url} : null;
  }
  function viaImg(blob){return new Promise((res,rej)=>{const u=URL.createObjectURL(blob),im=new Image();
    im.onload=()=>{try{const r=paraJpeg(im,im.naturalWidth,im.naturalHeight);URL.revokeObjectURL(u);r?res(r):rej(new Error('canvas'))}catch(e){URL.revokeObjectURL(u);rej(e)}};
    im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('img'))}; im.src=u;});}
  async function viaBitmap(blob){
    if(!window.createImageBitmap) throw new Error('sem bitmap');
    const bm=await createImageBitmap(blob,{imageOrientation:'from-image'}); const r=paraJpeg(bm,bm.width,bm.height); bm.close&&bm.close();
    if(!r) throw new Error('canvas'); return r;
  }
  async function abrir(blob){ try{return await tempo(viaImg(blob),25000)}catch(e){ return await tempo(viaBitmap(blob),25000) } }

  let lib;
  function carregarHeic(){ return lib || (lib=new Promise((res,rej)=>{ if(window.heic2any) return res(window.heic2any);
    const s=document.createElement('script'); s.src=HEIC_LIB; s.onload=()=>res(window.heic2any); s.onerror=()=>{lib=null;rej(new Error('lib'))}; document.head.appendChild(s); })); }

  function original(f,t){return new Promise((res,rej)=>{
    if(f.size>MAX_ORIGINAL) return rej(new Error('grande'));
    const r=new FileReader(); r.onload=()=>res({data:String(r.result).split(',')[1]||'',mime:t.mime,ext:t.ext,preview:null,original:true});
    r.onerror=()=>rej(new Error('leitura')); r.readAsDataURL(f);});}

  async function ler(f){
    const t=await tipo(f);
    if(t.pdf) return original(f,t);
    if(t.img || t.heic){
      try{ return await abrir(f) }catch(e){}
      if(t.heic){ try{ const h=await tempo(carregarHeic(),20000); let out=await tempo(h({blob:f,toType:'image/jpeg',quality:.85}),60000);
        if(Array.isArray(out)) out=out[0]; return await abrir(out); }catch(e){} }
    }
    return original(f,t);   // último recurso: manda o arquivo como veio
  }

  // ===== liga nas caixas de anexo da ficha =====
  function ligar(files,aoMudar){
    document.querySelectorAll('input[type=file]').forEach(inp=>{
      inp.removeAttribute('capture');
      inp.addEventListener('change',async()=>{
        const f=inp.files&&inp.files[0]; if(!f) return;
        const box=inp.closest('.drop,.filebox'); const tit=box.querySelector('.t b, b'); const antes=tit?tit.dataset.orig||(tit.dataset.orig=tit.textContent):'';
        box.classList.remove('has','erro'); box.querySelector('.anx-msg')?.remove(); if(tit) tit.textContent='LENDO…'; box.style.opacity=.6;
        try{
          const r=await ler(f); files[inp.name]={data:r.data,mime:r.mime,ext:r.ext};
          box.classList.add('has');
          if(box.classList.contains('drop')){
            let im=box.querySelector('img'); if(!im){im=document.createElement('img');box.prepend(im)}
            if(r.preview){im.src=r.preview;im.style.display=''} else {im.style.display='none'}
            if(tit) tit.textContent=r.preview?antes:'✓ FOTO RECEBIDA';
          } else if(tit){ tit.textContent='✓ '+(f.name||'arquivo').slice(0,34); }
          box.closest('.field')?.classList.remove('bad');
        }catch(e){
          delete files[inp.name]; if(tit) tit.textContent=antes; box.classList.add('erro');
          const m=document.createElement('small'); m.className='anx-msg';
          m.textContent = e.message==='grande' ? 'Arquivo acima de 20 MB. Tire um print da foto e anexe o print.' : 'Não deu para ler. Tire um print da foto e anexe o print.';
          box.appendChild(m);
        }finally{ box.style.opacity=''; inp.value=''; aoMudar&&aoMudar(inp); }
      });
    });
    avisoNavegadorInterno();
  }

  // ===== aviso para quem abriu dentro do Instagram/Facebook/TikTok =====
  function avisoNavegadorInterno(){
    const ua=navigator.userAgent||''; if(!/Instagram|FBAN|FBAV|FB_IAB|FBIOS|musical_ly|TikTok|BytedanceWebview|Snapchat|Line\//i.test(ua)) return;
    const form=document.querySelector('form'); if(!form||document.getElementById('anx-app')) return;
    const andr=/Android/i.test(ua), d=document.createElement('div'); d.id='anx-app'; d.className='notice'; d.style.marginBottom='16px';
    const alvo=location.href.replace(/^https?:\/\//,'');
    d.innerHTML='<b>Abra no navegador antes de começar.</b><br>Dentro do Instagram as fotos podem não anexar. '+
      (andr?'<a href="intent://'+alvo+'#Intent;scheme=https;package=com.android.chrome;end" style="display:inline-block;margin-top:10px;background:#FF303B;color:#fff;padding:10px 14px;font-weight:700;text-decoration:none">ABRIR NO CHROME</a><br><small>Se não abrir: toque nos 3 pontinhos ⋮ no canto e escolha “Abrir no navegador”.</small>'
           :'Toque nos 3 pontinhos ⋯ no canto e escolha “Abrir no navegador externo”.');
    form.parentNode.insertBefore(d,form);
  }

  const css=document.createElement('style');
  css.textContent='.drop img{z-index:1}.drop .ok{z-index:2}.drop.erro,.filebox.erro{border:1px solid #FF303B}.anx-msg{display:block;color:#FF303B;font-size:12px;margin-top:6px;position:relative;z-index:1}.drop .anx-msg{position:absolute;bottom:8px;left:8px;right:8px}';
  document.head.appendChild(css);

  window.DFLAnexos={ler,ligar};
})();
