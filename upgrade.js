// JJ Enterprises Upgrade
(function(){
const css=document.createElement('style');
css.textContent=`
body{background:#0b0b0f!important;color:#f5f5f5!important;font-family:Arial,sans-serif!important}
header,.header,nav{background:#111!important;border-bottom:2px solid #d4af37!important}
h1,h2,h3{color:#d4af37!important}
button,.btn{background:#d4af37!important;color:#000!important;border:none!important;border-radius:10px!important;padding:10px 16px!important;font-weight:bold!important;cursor:pointer}
input,select,textarea{background:#1a1a22!important;color:#fff!important;border:1px solid #444!important;border-radius:8px!important;padding:10px!important;width:100%;box-sizing:border-box;margin:5px 0}
.card,.product-card,.product{background:#16161e!important;border:1px solid #333!important;border-radius:14px!important;padding:15px!important;box-shadow:0 4px 15px rgba(0,0,0,.4)}
img{border-radius:10px;max-width:100%}
#jjSettings{background:#16161e;border:2px solid #d4af37;border-radius:14px;padding:15px;margin:20px}
#jjWhats{position:fixed;right:15px;bottom:15px;z-index:9999;background:#25D366;color:#fff;padding:14px 18px;border-radius:50px;font-weight:bold;text-decoration:none;box-shadow:0 4px 15px rgba(0,0,0,.5)}
`;
document.head.appendChild(css);

let S={};
async function loadSettings(){
  try{
    const {data}=await supabaseClient.from('settings').select('*').eq('id',1).single();
    if(data){S=data;applySettings();}
  }catch(e){console.log(e)}
}
function applySettings(){
  if(S.business_name){
    document.title=S.business_name;
    document.querySelectorAll('h1').forEach(h=>{if(h.textContent.includes('JJ'))h.textContent=S.business_name});
  }
  let w=document.getElementById('jjWhats');
  if(!w){w=document.createElement('a');w.id='jjWhats';w.target='_blank';document.body.appendChild(w);}
  w.textContent='💬 WhatsApp Us';
  w.href='https://wa.me/'+(S.whatsapp||'2348000000000');
  if(S.announcement && !document.getElementById('jjAnn')){
    const a=document.createElement('div');a.id='jjAnn';
    a.style.cssText='background:#d4af37;color:#000;text-align:center;padding:10px;font-weight:bold';
    a.textContent=S.announcement;document.body.prepend(a);
  }
}
function addAdminPanel(){
  if(document.getElementById('jjSettings'))return;
  const box=document.createElement('div');box.id='jjSettings';
  box.innerHTML=`<h2>⚙️ Business Settings</h2>
  <label>Business Name</label><input id="s_name" value="${S.business_name||''}">
  <label>WhatsApp Number (234...)</label><input id="s_whats" value="${S.whatsapp||''}">
  <label>Phone</label><input id="s_phone" value="${S.phone||''}">
  <label>Email</label><input id="
