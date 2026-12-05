/* Mokawel Pro 1.0 — core UI layer: icons, toasts, dialogs, shell, login, PDF preview */
const IP={
home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
build:'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4M10 10h4M10 14h4M10 18h4"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
chart:'<path d="M3 3v18h18"/><path d="M7 16v-5M12 16V7M17 16v-8"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
eyeoff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19M14.12 14.12a3 3 0 1 1-4.24-4.24M1 1l22 22"/>',
moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
chev:'<path d="m9 6 6 6-6 6"/>',
file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
x:'<path d="M18 6 6 18M6 6l12 12"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
bank:'<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M2 10l10-7 10 7z"/>',
people:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M15 15c3 0 6 1.5 6 4"/>',
down:'<path d="M22 17l-8.5-8.5-5 5L2 7M16 17h6v-6"/>',
up:'<path d="M22 7l-8.5 8.5-5-5L2 17M16 7h6v6"/>',
sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3"/>',
camera:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/>',
clip:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 13l2 2 4-4"/>',
check:'<path d="M20 6 9 17l-5-5"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
wrench:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>',
list:'<path d="M4 4h16v16H4zM8 9h8M8 13h8M8 17h5"/>',
arin:'<path d="M17 7 7 17M17 17H7V7"/>',
arout:'<path d="M7 17 17 7M7 7h10v10"/>',
coin:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 10h4.5a2 2 0 0 1 0 4H9"/>',
dollar:'<path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
clipb:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h6"/>',
layers:'<path d="m12 3 10 5-10 5L2 8zM2 13l10 5 10-5"/>',
refresh:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>',
clip2:'<path d="m21 11-9 9a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8"/>',
warn:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'};
const ic=(n,s)=>`<svg class="i" width="${s||20}" height="${s||20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IP[n]||''}</svg>`;
const EMO={'🏠':'home','🏗':'build','👷':'users','📒':'list','☰':'menu','⚙':'sliders','🗂':'folder','💾':'db','♻':'refresh','📄':'file','📊':'chart','🤝':'people','👥':'users','🧾':'list','🔑':'key','🛠':'wrench','💸':'arout','💰':'arin','💵':'cash','🏦':'bank','🤲':'coin','📉':'down','📈':'up','📷':'camera','📎':'clip2','✎':'edit','✕':'x','🗑':'trash','📤':'share','📋':'clipb','✅':'check','🔐':'lock','🏢':'build','🧱':'layers','🏁':'flag','👤':'user','🆘':'info','✨':'star','🌓':'moon','⚠':'warn','📅':'cal','🔒':'lock','📝':'edit'};
const ER1=new RegExp('('+Object.keys(EMO).join('|')+')\\uFE0F?'),ERG=new RegExp('('+Object.keys(EMO).join('|')+')\\uFE0F?','g');
function icoNode(root){if(!root)return;if(root.nodeType===3){if(ER1.test(root.nodeValue)&&root.parentNode&&!/^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE)$/.test(root.parentNode.nodeName))icoText(root);return}
if(root.nodeType!==1)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),list=[];let n;while(n=w.nextNode()){if(ER1.test(n.nodeValue)&&!/^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE)$/.test(n.parentNode.nodeName))list.push(n)}list.forEach(icoText)}
function icoText(n){const parts=n.nodeValue.split(ERG),f=document.createDocumentFragment();for(let i=0;i<parts.length;i++){if(i%2){const s=document.createElement('span');s.className='ei';s.innerHTML=ic(EMO[parts[i]],'1.05em').replace('width="1.05em" height="1.05em"','width="1.05em" height="1.05em" style="width:1.05em;height:1.05em"');f.appendChild(s)}else if(parts[i])f.appendChild(document.createTextNode(parts[i]))}n.parentNode.replaceChild(f,n)}
new MutationObserver(ms=>{for(const m of ms)m.addedNodes.forEach(x=>icoNode(x))}).observe(document.documentElement,{childList:true,subtree:true});
/* ---------- toasts & dialogs ---------- */
function toast(msg,type,undo){const c=document.getElementById('toasts');if(!c)return;const d=document.createElement('div');d.className='toast '+(type||'ok');d.innerHTML=`<span class="ti2">${ic(type==='err'?'x':type==='info'?'info':'check',16)}</span><b>${esc(String(msg))}</b>${undo?`<button type="button">${t('undo')}</button>`:''}`;c.appendChild(d);let to;const gone=()=>{clearTimeout(to);d.remove()};
if(undo)d.querySelector('button').onclick=()=>{gone();Promise.resolve(undo()).catch(e=>log(e))};to=setTimeout(gone,undo?6500:3200)}
window.alert=m=>toast(String(m),'info');
function ask(msg,ok,danger){return new Promise(r=>{const o=document.createElement('div');o.className='ov mdlw';o.innerHTML=`<div class="mdl" role="dialog"><p class="mq">${esc(msg).replace(/\n/g,'<br>')}</p><div class="mb"><button class="s" data-n type="button">${t('cancelBtn')}</button><button class="${danger?'dg':''}" data-y type="button">${esc(ok||t('okBtn'))}</button></div></div>`;document.body.appendChild(o);const f=v=>{o.remove();r(v)};o.querySelector('[data-n]').onclick=()=>f(false);o.querySelector('[data-y]').onclick=()=>f(true);o.onclick=e=>{if(e.target===o)f(false)}})}
function askText(label,def){return new Promise(r=>{const o=document.createElement('div');o.className='ov mdlw';o.innerHTML=`<div class="mdl" role="dialog"><p class="mq">${esc(label)}</p><input id="atx" value="${esc(def||'')}" autocomplete="off"><div class="mb" style="margin-top:12px"><button class="s" data-n type="button">${t('cancelBtn')}</button><button data-y type="button">${t('okBtn')}</button></div></div>`;document.body.appendChild(o);const i=o.querySelector('#atx'),f=v=>{o.remove();r(v)};setTimeout(()=>i.focus(),50);o.querySelector('[data-n]').onclick=()=>f(null);o.querySelector('[data-y]').onclick=()=>f(i.value);i.onkeydown=e=>{if(e.key==='Enter')f(i.value)};o.onclick=e=>{if(e.target===o)f(null)}})}
async function softDel(store,row,back){await dbPut(store,{...row,deleted:1,updated_at:Date.now()});toast(t('tDel'),'ok',async()=>{await dbPut(store,{...row,deleted:0,updated_at:Date.now()});toast(t('tUndone'));go(cur)});go(back||cur)}
/* ---------- amount masking ---------- */
let SHOWALL=false;const hideOn=()=>CFG.mask!==false&&!SHOWALL;
const mv=(s,cls)=>hideOn()?`<span class="mv ${cls||''}" data-v="${esc(s)}" role="button" tabindex="0">••••••</span>`:`<span class="mv on ${cls||''}" data-v="${esc(s)}">${s}</span>`;
function bindMv(){A.querySelectorAll('.mv').forEach(e=>e.onclick=()=>{if(e.classList.contains('on')){if(hideOn()){e.classList.remove('on');e.textContent='••••••'}}else{e.classList.add('on');e.textContent=e.dataset.v;if(hideOn())setTimeout(()=>{if(e.isConnected){e.classList.remove('on');e.textContent='••••••'}},6000)}})}
/* ---------- shell: fixed top bar + bottom nav ---------- */
const AUTH=new Set(['start','reg','rec','login','forgot','sup']);
const TTL={pj:'nPj',wk:'wkTitle',led:'ldTitle',more:'mTitle',settings:'navSet',stor:'mFiles',bk:'bkTitle',rest:'restore',rep:'mRep',stl:'mStm',agl:'agList',usr:'usrTitle',aud:'audTitle',lic:'licTitle',att:'atTitle',wiz:'wTitle'};
const BK={pd:'pj',att:'wk',wr:'wk',stl:'more',stx:'stl',settings:'more',stor:'settings',bk:'settings',rest:'settings',agl:'more',usr:'more',aud:'more',lic:'more',led:'more',wiz:'home',form:()=>FM.back};
const isDark=()=>document.documentElement.dataset.theme==='dark';
const langRow=()=>`<div class="langs">${LGO.map(([k,l])=>`<button type="button" class="${L===k?'on':''}" data-lg="${k}">${l}</button>`).join('')}</div>`;
function ttlOf(n){if(n==='form')return String(FM.title||'').replace(/^[^\p{L}\p{N}]+/u,'');if(n==='pd'){const p=D.p.find(x=>x.id===SEL);return p?p.name:t('nPj')}if(n==='wr'){const w=D.w.find(x=>x.id===RP.wid);return w?w.name:t('nWk')}if(n==='stx')return t('sdTitle')+' #'+(STX?STX.no:'');return t(TTL[n]||'appName')}
function shell(n){const T=document.getElementById('top');
if(AUTH.has(n)){T.innerHTML='';A.insertAdjacentHTML('afterbegin',langRow());A.querySelectorAll('[data-lg]').forEach(b=>b.onclick=()=>setLang(b.dataset.lg));return}
let h;if(n==='home'){h=`<div class="br2"><img src="${CFG.logo||'logo.png'}" alt=""><b>${esc(CFG.name||t('appName'))}</b></div>${ROLE()==='entry'?'':`<button type="button" class="tbb" id="tbEye" aria-label="eye">${ic(hideOn()?'eye':'eyeoff',22)}</button>`}<button type="button" class="tbb" id="tbTh" aria-label="theme">${ic(isDark()?'sun':'moon',22)}</button>`}
else{const b=BK[n];h=`${b?`<button type="button" class="tbb bk" id="tbBk" aria-label="back">${ic('chev',24)}</button>`:''}<div class="tt">${esc(ttlOf(n))}</div>`}
T.innerHTML=`<div class="tb">${h}</div>`;
const q=i=>T.querySelector('#'+i);if(q('tbEye'))q('tbEye').onclick=()=>{SHOWALL=!SHOWALL;go('home')};if(q('tbTh'))q('tbTh').onclick=()=>{setTheme(isDark()?'light':'dark');shell(n)};
if(q('tbBk'))q('tbBk').onclick=()=>{const b=BK[n];go(typeof b==='function'?b():b)}}
nav2=n=>ROLE()==='entry'?'':`<nav class="nav">${[['home','home','navHome'],['pj','build','nPj'],['wk','users','nWk'],['rep','chart','mRep'],['more','menu','nMore']].map(([k,i,l])=>`<button type="button" class="${n===k?'on':''}" data-g="${k}">${ic(i,24)}<span>${t(l)}</span></button>`).join('')}</nav>`;
/* ---------- welcome & login ---------- */
V.start=a=>a?view('login'):`<div class="auth-hero"><img src="logo.png" alt=""><h1>${t('appName')}</h1><p>${t('tagline')}</p></div><div class="card" style="margin-top:22px"><button id="b1">${t('newAcct')}</button><button class="s" id="b2">${t('restore')}</button>${FOUND?`<button id="b3">💾 ${t('foundBk')}: ${esc(FOUND)}</button>`:''}</div>`;
V.login=a=>{const pinOk=!!(a.pinh||a.ent);return`<div class="auth-hero"><img src="logo.png" alt=""><h1>${t('loginHi')}</h1><p>${esc(a.user)}</p></div><div class="card" id="lgc" data-m="${pinOk?'pin':'pw'}" style="margin-top:18px"><div class="lm lm-pin"><div class="dots4" id="dts"><i></i><i></i><i></i><i></i></div><div class="pad">${[1,2,3,4,5,6,7,8,9,'',0,'b'].map(k=>k===''?'<span></span>':`<button type="button" data-k="${k}">${k==='b'?'⌫':k}</button>`).join('')}</div></div><div class="lm lm-pw"><label>${t('pass')}</label><input id="p" type="password" autocomplete="off"><button type="button" id="lg1">${t('login')}</button></div><div class="lk" id="lk"></div>${pinOk?`<button type="button" class="lnk" id="mt">${t('usePw')}</button>`:''}<button type="button" class="lnk" id="fg">${t('forgot')}</button></div>`};
HD.login=a=>{const c=$('lgc');let pin='',busy=false;
const left=()=>{const x=JSON.parse(localStorage.getItem('lk')||'{}');return x.until>Date.now()?Math.ceil((x.until-Date.now())/1000):0};
const msg=()=>{const s=left(),e=$('lk');if(e&&s)e.textContent=t('lockMsg').replace('{n}',s);else if(e&&e.dataset.bad!=='1')e.textContent='';return s};
const tm=setInterval(()=>{if(!$('lk')){clearInterval(tm);return}if(!left()){const e=$('lk');if(e&&e.dataset.bad!=='1')e.textContent='';}else msg()},1000);msg();
const draw=()=>c.querySelectorAll('.dots4 i').forEach((e,i)=>e.classList.toggle('f',i<pin.length));
const ok=role=>{localStorage.removeItem('lk');sessionStorage.setItem('in','1');sessionStorage.setItem('role',role);SHOWALL=false;go('home')};
const fail=()=>{const x=JSON.parse(localStorage.getItem('lk')||'{}');x.n=(x.n||0)+1;if(x.n>=5){x.until=Date.now()+30000;x.n=0}localStorage.setItem('lk',JSON.stringify(x));const d=$('dts');d.classList.add('sk');setTimeout(()=>d.classList.remove('sk'),400);pin='';draw();const e=$('lk');if(!msg()){e.textContent=t('eBad');e.dataset.bad='1'}};
const chk=async s=>{if(busy||left()){msg();return}busy=true;try{const h=await H(s,a.s);if(h===a.ph||(a.pinh&&h===a.pinh))return ok('admin');if(a.ent&&h===a.ent.h)return ok('entry');fail()}finally{busy=false}};
c.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const e=$('lk');e.dataset.bad='0';if(!left())e.textContent='';if(busy||left())return;const k=b.dataset.k;if(k==='b')pin=pin.slice(0,-1);else if(pin.length<4)pin+=k;draw();if(pin.length===4){const p=pin;setTimeout(()=>chk(p),100)}});
$('lg1').onclick=()=>{$('lk').dataset.bad='0';chk($('p').value)};$('p').onkeydown=e=>{if(e.key==='Enter')$('lg1').click()};
if($('mt'))$('mt').onclick=()=>{c.dataset.m=c.dataset.m==='pin'?'pw':'pin';$('mt').textContent=t(c.dataset.m==='pin'?'usePw':'usePin');pin='';draw()};
$('fg').onclick=()=>go('forgot')};
/* ---------- migration: statements no longer post receivables ---------- */
async function migrate1(){const rows=await ledAll();for(const r of rows.filter(r=>r.type==='stm'&&r.fx&&r.fx.recv))await dbPut('led',{...r,fx:{},ttl:r.ttl||t('sdTitle')+' #'+(r.sno||'')});CFG.mig1=1;await kvSet('cfg',CFG)}
/* ---------- PDF: save / share with buttons at the TOP ---------- */
async function sharePdf(bytes,name,mode){const f=FS(),P=window.Capacitor&&Capacitor.Plugins,b64=toB64(bytes);
if(f&&P&&P.Share){let where='';if(CFG.docsOk)try{await f.writeFile({path:ROOT+'/Reports/'+name,data:b64,directory:'DOCUMENTS',recursive:true});where='Documents/'+ROOT+'/Reports/'+name}catch(e){log(e)}
try{await f.writeFile({path:ROOT+'/pdf/'+name,data:b64,directory:'DATA',recursive:true});if(!where)where=ROOT+'/pdf/'+name}catch(e){log(e)}
if(mode==='save'&&where){toast(t('pdSaved').replace('{p}',where));return}
const r=await f.writeFile({path:name,data:b64,directory:'CACHE'});await P.Share.share({title:name,files:[r.uri]})}
else{const u=document.createElement('a');u.href=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));u.download=name;document.body.appendChild(u);u.click();u.remove();if(mode==='save')toast(t('pdSaved').replace('{p}',name))}}
function openPv(pages,name){const o=document.createElement('div');o.className='ov pv';o.innerHTML=`<div class="pvb"><button type="button" class="pbk" id="pv2" aria-label="close">${ic('x',20)}</button><span class="pvt">${esc(name.replace(/\.pdf$/,''))}</span><button type="button" class="pbp" id="pv0">${ic('file',18)} PDF</button><button type="button" class="pbs" id="pv1">${ic('share',18)} ${t('shareB')}</button></div><div class="pvs">${pages.map(u=>`<img src="${u}" alt="">`).join('')}</div>`;document.body.appendChild(o);
const by=()=>mkPdf(pages.map(u=>({b:fromB64(u.split(',')[1]),w:1240,h:1754}))),go2=m=>async()=>{try{await sharePdf(by(),name,m)}catch(e){log(e);toast(String(e&&e.message||e),'err')}};
o.querySelector('#pv2').onclick=()=>o.remove();o.querySelector('#pv0').onclick=go2('save');o.querySelector('#pv1').onclick=go2('share')}
function previewDoc(pages,name){openPv(pages,name)}
function previewPdf(pages,s){openPv(pages,'statement-'+s.no+'.pdf')}
