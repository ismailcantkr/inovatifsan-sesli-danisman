/* inovatifsan.com "Dijital asistana sor" düğmesi. Düğme yalnız sunucu açıksa görünür; kapatmak için temaya dokunmak gerekmez. */
(function(){
if(window.__invAsistan)return;window.__invAsistan=1;
var UC='https://jpzkp3cr.rpcld.co/webhook/sesli-ajan-token?k=site&durum=1',SAYFA='https://ismailcantkr.github.io/inovatifsan-sesli-danisman/?site=1';
var yalnizAna=(document.currentScript&&document.currentScript.dataset.sayfa)!=='hepsi';
if(yalnizAna&&location.pathname.replace(/\/+$/,'')!=='')return;
if(!navigator.mediaDevices||!window.AudioWorkletNode||!window.WebSocket)return;
function kur(){
var st=document.createElement('style');
st.textContent='#invA-ac{position:fixed;left:16px;bottom:84px;z-index:9990;display:flex;align-items:center;gap:8px;min-height:48px;padding:0 18px 0 14px;border:0;border-radius:24px;background:#0b4ea2;color:#fff;font:700 15px/1.2 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 6px 20px rgba(8,38,77,.32);cursor:pointer}#invA-ac:focus-visible,#invA-kapat:focus-visible{outline:3px solid #9cd0ff;outline-offset:2px}#invA-pen{position:fixed;left:16px;bottom:16px;z-index:99990;width:390px;height:min(680px,calc(100vh - 32px));border-radius:18px;overflow:hidden;background:#08264d;box-shadow:0 18px 60px rgba(8,38,77,.45)}#invA-pen[hidden]{display:none}#invA-pen iframe{width:100%;height:100%;border:0;display:block}#invA-kapat{position:absolute;right:8px;top:8px;width:44px;height:44px;border:0;border-radius:22px;background:rgba(255,255,255,.16);color:#fff;font:400 24px/1 system-ui,sans-serif;cursor:pointer}@media(max-width:560px){#invA-pen{left:0;right:0;bottom:0;width:100%;height:88vh;height:88dvh;border-radius:18px 18px 0 0}}';
document.head.appendChild(st);
var b=document.createElement('button');b.id='invA-ac';b.type='button';b.setAttribute('aria-haspopup','dialog');
b.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><span>Dijital asistana sor</span>';
var p=document.createElement('div');p.id='invA-pen';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','İnovatifsan dijital asistan');
var x=document.createElement('button');x.id='invA-kapat';x.type='button';x.setAttribute('aria-label','Kapat');x.textContent='\u00d7';
function kapat(){var f=p.querySelector('iframe');if(f)f.remove();p.hidden=true;b.style.display='';b.focus()}
b.onclick=function(){var f=document.createElement('iframe');f.allow='microphone; autoplay';f.title='İnovatifsan dijital asistan';
f.src=SAYFA+'&p='+encodeURIComponent(location.href.slice(0,300))+'&t='+encodeURIComponent(document.title.slice(0,150))+'&r='+encodeURIComponent((document.referrer||'').slice(0,300));
p.insertBefore(f,x);p.hidden=false;b.style.display='none';x.focus()};
x.onclick=kapat;document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!p.hidden)kapat()});
p.appendChild(x);document.body.appendChild(b);document.body.appendChild(p)}
function sor(){fetch(UC,{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){if(j&&j.acik===true)kur()}).catch(function(){})}
if(document.readyState==='complete')setTimeout(sor,1500);else addEventListener('load',function(){setTimeout(sor,1500)});
})();
