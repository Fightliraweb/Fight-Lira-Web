// Vai e volta entre a ficha do professor e o painel (jan/2027).
// O botão só aparece na sala do David. O painel continua pedindo a senha do professor.
// 'camp-modo' é gravado pelo painel.html: 'prof' = o app abre no painel da próxima vez.
{const b=document.createElement('button');b.id='pfbt';b.type='button';b.className='hide';b.textContent='Modo professor';
 b.style.cssText='position:absolute;z-index:9;top:calc(env(safe-area-inset-top) + 10px);left:50%;transform:translateX(-50%);height:44px;padding:0 20px;border:1px solid #e8b04a;border-radius:22px;background:rgba(10,10,12,.86);color:#f3cf86;font:700 15px Fira,system-ui,sans-serif;white-space:nowrap';
 b.onclick=()=>{location.href='painel.html'};document.body.appendChild(b);
 const ve=()=>b.classList.toggle('hide',!(D&&!ADMIN&&D.alunoId===NV_EXEMPLO));
 const v0=render0;render0=function(){ve();v0()};ve()}
