// Diseño "Vitrina". No cambia datos ni la conexión a Supabase.
(()=>{
const font=document.createElement('link');font.rel='stylesheet';
font.href='https://fonts.googleapis.com/css2?family=Manrope:wght@400;700;800&display=swap';
const css=document.createElement('style');
css.textContent=`
:root{color-scheme:light;--bg:#eef2f0;--card:#fff;--ink:#14231d;--blue:#0f6b45}
body{font-family:Manrope,sans-serif;-webkit-font-smoothing:antialiased}
header,main{max-width:1080px;padding:16px 20px}
#title{font-size:1.75rem;font-weight:800;line-height:1.15}
nav{display:flex;flex-wrap:wrap;gap:8px}
h1{font-size:1.25rem;margin:0 0 12px}
.center h1{font-size:2.3rem}
button,.btn,input,select,textarea{border:0;border-radius:24px;min-height:46px;padding:10px 18px}
textarea{border-radius:18px}
input,select,textarea{box-shadow:inset 0 0 0 1px #14231d26}
button:focus-visible,.btn:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid #14231d;outline-offset:2px}
input[type=radio]{min-height:0;box-shadow:none;accent-color:#0f6b45}
#q{margin:0}
#app>.row:has(#q) #cat{display:none}
.chips{display:flex;gap:8px;overflow-x:auto;padding:4px;margin:10px 0 16px}
.chips button{flex:none;text-transform:capitalize}
.chips button[aria-pressed=true]{background:#14231d;color:#fff}
#grid{grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:20px;align-items:start}
article{display:grid;grid-template-columns:1fr auto;column-gap:10px;padding:0 0 14px;border-radius:24px;overflow:hidden;box-shadow:0 8px 24px #14231d14}
article>*{grid-column:1/-1;margin-left:16px;margin-right:16px}
article>.ph{margin:0 0 12px;border-radius:0;aspect-ratio:4/3}
article>h3{grid-column:1;grid-row:2;margin-top:0;margin-bottom:2px;font-size:1rem}
article>.price{grid-column:1;grid-row:3;justify-self:start;background:none;color:inherit;clip-path:none;padding:0;font-size:1.45rem}
article>p{margin-top:8px;margin-bottom:4px}
article:has(.wa)>.row{grid-column:2;grid-row:2/4;align-self:center;margin:0 16px 0 0}
.wa{display:inline-flex;align-items:center;background:#0f6b45}
.sold>.price{text-decoration:line-through}
dialog{border-radius:24px;padding:22px;box-shadow:0 20px 60px #0005}
dialog::backdrop{background:#14231d99}`;
document.head.append(font,css);

const app=document.getElementById('app');
function decorate(){
  app.querySelectorAll('.wa').forEach(a=>{if(a.textContent!=='WhatsApp')a.textContent='WhatsApp'});
  const cat=app.querySelector('#cat');
  if(!cat||app.querySelector('.chips'))return;
  const bar=document.createElement('div');bar.className='chips';
  [...cat.options].forEach(o=>{
    const b=document.createElement('button');b.type='button';
    b.textContent=o.value||'Todo';b.setAttribute('aria-pressed',o.value===cat.value);
    b.onclick=()=>{cat.value=o.value;bar.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()};
    bar.append(b);
  });
  cat.parentElement.after(bar);
}
new MutationObserver(decorate).observe(app,{childList:true,subtree:true});
decorate();
})();
