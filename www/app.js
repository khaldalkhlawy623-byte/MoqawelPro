const A=document.getElementById('app'),$=i=>document.getElementById(i);
let T={},L=localStorage.getItem('lang')||'ar',cur='start',tmp=null,CFG={},ACTS=[],okFlag=false;
const DEF=[['tile','m2'],['paint','m2'],['plaster','m2'],['build','m3'],['gypsum','m2'],['plumb','pt'],['elec','pt'],['carp','pc'],['gen','day']];
const UNITS=['m2','m3','m','pt','pc','day'],CURS=['SAR','AED','QAR','KWD','BHD','OMR','EGP','JOD','USD','PKR','INR'];
const t=k=>T[k]||k,esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function log(e){try{const l=JSON.parse(localStorage.getItem('errlog')||'[]');l.push({t:new Date().toISOString(),e:String(e)});localStorage.setItem('errlog',JSON.stringify(l.slice(-100)))}catch(_){}}
addEventListener('error',e=>log(e.message));addEventListener('unhandledrejection',e=>log(e.reason));
const DB=new Promise((res,rej)=>{const r=indexedDB.open('mp',2);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('kv'))d.createObjectStore('kv');if(!d.objectStoreNames.contains('led'))d.createObjectStore('led',{keyPath:'id'})};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const kvGet=async k=>{const d=await DB;return new Promise((res,rej)=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})};
const kvSet=async(k,v)=>{const d=await DB;return new Promise((res,rej)=>{const x=d.transaction('kv','readwrite');x.objectStore('kv').put(v,k);x.oncomplete=res;x.onerror=()=>rej(x.error)})};
const ledAdd=async rows=>{const d=await DB;return new Promise((res,rej)=>{const x=d.transaction('led','readwrite'),o=x.objectStore('led');rows.forEach(r=>o.add(r));x.oncomplete=res;x.onerror=()=>rej(x.error)})};
const ledAll=async()=>{const d=await DB;return new Promise((res,rej)=>{const q=d.transaction('led').objectStore('led').getAll();q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})};
let BAL=null;const num=v=>{v=String(v).replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/٫/g,'.').replace(/[^0-9.\-]/g,'');return v?Math.round(parseFloat(v)*1000)||0:0};
const fm=v=>{const k=CFG.dc??2;return(v/1000).toLocaleString('en-US',{minimumFractionDigits:k,maximumFractionDigits:k})};
async function applyBk(d){const db=await DB;await new Promise((res,rej)=>{const x=db.transaction('led','readwrite'),o=x.objectStore('led');o.clear();d.led.forEach(r=>o.put(r));x.oncomplete=res;x.onerror=()=>rej(x.error)});CFG=d.cfg||{cu:'SAR',dc:2};ACTS=d.acts;await kvSet('cfg',CFG);await kvSet('acts',ACTS);save(d.acct)}
async function calc(){const b={cash:0,bank:0,recv:0,debt:0};(await ledAll()).forEach(r=>{if(r.deleted)return;if(r.acct)b[r.acct]+=r.amount;else if(b[r.kind]!==undefined)b[r.kind]+=r.amount});return b}
const DEV=localStorage.getItem('dev')||(()=>{const d=Math.random().toString(16).slice(2,10);localStorage.setItem('dev',d);return d})();
const enc=new TextEncoder(),hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const rnd=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
async function H(p,s){const k=await crypto.subtle.importKey('raw',enc.encode(p),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(s),iterations:150000},k,256))}
const acct=()=>JSON.parse(localStorage.getItem('acct')||'null'),save=a=>localStorage.setItem('acct',JSON.stringify(a));
const norm=c=>c.toUpperCase().replace(/[^A-Z0-9]/g,'');
function recCode(){const c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',r=crypto.getRandomValues(new Uint8Array(16));return[...r].map(x=>c[x%32]).join('').match(/.{4}/g).join('-')}
const shrink=f=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>{const s=Math.min(1,256/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);c.getContext('2d').drawImage(i,0,0,c.width,c.height);res(c.toDataURL('image/png'))};i.onerror=rej;i.src=URL.createObjectURL(f)});
async function setLang(l){L=l;localStorage.setItem('lang',l);T=await(await fetch('i18n/'+l+'.json')).json();document.documentElement.lang=l;document.documentElement.dir=l==='en'?'ltr':'rtl';$('ft').textContent=t('footer');go(cur)}
function setTheme(x){document.documentElement.dataset.theme=x;localStorage.setItem('theme',x)}
const bar=()=>`<div class="bar"><div class="brand">${CFG.logo?`<img src="${CFG.logo}" alt="">`:''}<b>${esc(CFG.name||'Moqawel Pro')}</b></div><select id="lg"><option value="ar">العربية</option><option value="en">English</option><option value="ur">اردو</option></select><button class="s" id="th">◐</button></div>`;
const nav=n=>`<nav class="nav"><button class="${n==='home'?'':'s'}" data-g="home">${t('navHome')}</button><button class="${n==='settings'?'':'s'}" data-g="settings">${t('navSet')}</button></nav>`;
const field=(id,l,ty='text',extra='',v='')=>`<label>${t(l)}</label><input id="${id}" type="${ty}" value="${esc(v)}" ${extra} autocomplete="off">`;
const aName=a=>a.k?t('a_'+a.k):esc(a.n),opts=(arr,sel,f=x=>x)=>arr.map(x=>`<option value="${x}" ${x==sel?'selected':''}>${f(x)}</option>`).join('');
function view(n){const a=acct();
if(n==='start')return a?view('login'):`<div class="card"><img class="alogo" src="logo.png" alt=""><h1>Moqawel Pro</h1><p>KMA</p><button id="b1">${t('newAcct')}</button><button class="s" id="b2">${t('restore')}</button></div>`;
if(n==='reg')return`<div class="card"><h2>${t('newAcct')}</h2>${field('u','user')}${field('p','pass','password')}${field('pin','pin','password','inputmode="numeric" maxlength="4"')}<div class="err" id="e"></div><button id="b1">${t('create')}</button></div>`;
if(n==='rec')return`<div class="card"><h2>${t('recTitle')}</h2><div class="warn">${t('recWarn')}</div><p></p><div class="code">${tmp}</div><button class="s" id="b1">${t('copy')}</button><button class="s" id="b2">${t('wa')}</button><button id="b3">${t('saved')}</button></div>`;
if(n==='login')return`<div class="card"><img class="alogo" src="logo.png" alt=""><h2>${esc(a.user)}</h2>${field('p','passPin','password')}<div class="err" id="e"></div><button id="b1">${t('login')}</button><button class="s" id="b2">${t('forgot')}</button></div>`;
if(n==='forgot')return`<div class="card"><h2>${t('forgot')}</h2>${field('c','code')}${field('p','newPass','password')}<div class="err" id="e"></div><button id="b1">${t('reset')}</button><button class="s" id="b2">${t('back')}</button></div>`;
if(n==='bk')return`<div class="card"><h2>${t('bkTitle')}</h2><div class="warn">${t('bkWarn')}</div>${field('c','code')}<div class="err" id="e"></div><button id="b1">${t('bkDo')}</button><button class="s" id="b2">${t('back')}</button></div>`;
if(n==='rest')return`<div class="card"><h2>${t('restore')}</h2><input id="rf" type="file" hidden><button class="s" id="b3">${t('rPick')}</button><p id="fn"></p>${field('c','code')}<div class="err" id="e"></div><button id="b1">${t('rDo')}</button><button class="s" id="b2">${t('back')}</button></div>`;
if(n==='wiz')return`<div class="card"><h2>${t('wTitle')}</h2>${field('wd','wDate','date','',new Date().toISOString().slice(0,10))}${['cash','bank','recv','debt'].map(k=>field('w_'+k,'w_'+k,'text','inputmode="decimal"')).join('')}<div class="err" id="e"></div><button id="b1">${t('wApprove')}</button><button class="s" id="b2">${t('back')}</button></div>`;
if(n==='settings'){const ok=okFlag?`<div class="ok">${t('sSaved')}</div>`:'';okFlag=false;
return`<div class="card"><h2>${t('sBiz')}</h2><div class="lg">${CFG.logo?`<img src="${CFG.logo}" alt="">`:'<span>🏗️</span>'}</div><input id="lf" type="file" accept="image/*" hidden><button class="s" id="b4">${t('sLogo')}</button>${field('n','sName','text','',CFG.name||'')}${field('ph','sPhone','tel','',CFG.ph||'')}${field('ad','sAddr','text','',CFG.ad||'')}
<label>${t('sCur')}</label><select id="cu">${opts(CURS,CFG.cu)}</select><label>${t('sDec')}</label><select id="dc">${opts([0,1,2,3],CFG.dc)}</select>${ok}<button id="b1">${t('sSave')}</button></div>
<div class="card"><h2>${t('sActs')}</h2>${ACTS.map(x=>`<div class="row"><label class="ck"><input type="checkbox" data-a="${x.id}" ${x.on?'checked':''}><span>${aName(x)} <small>(${t('u_'+x.u)})</small></span></label>${x.custom?`<button class="x" data-d="${x.id}">✕</button>`:''}</div>`).join('')}
<h2 style="margin-top:18px">${t('aAdd')}</h2>${field('an','aName')}<label>${t('aUnit')}</label><select id="au">${opts(UNITS,'m2',u=>t('u_'+u))}</select><button id="b2">${t('aAdd')}</button></div><div class="card"><h2>${t('sBk')}</h2><button id="b5">${t('bkTitle')}</button><button class="s" id="b6">${t('restore')}</button></div>`}
const on2=ACTS.filter(x=>x.on),bal=BAL||{cash:0,bank:0,recv:0,debt:0},cu=esc(CFG.cu||''),cd=(l,v,c)=>`<div class="kpi"><small>${t(l)}</small><b class="${v<0?'neg':v?c:''}">${fm(v)} <small>${cu}</small></b></div>`;
const dys=CFG.lastBackup?Math.floor((Date.now()-CFG.lastBackup)/864e5):null,old=dys===null||dys>7,bkc=`<div class="card ${old?'bad':'good'}"><b>${old?t('bkOld'):t('bkOk2')}</b>${old?`<button id="b4">${t('bkNow')}</button>`:''}</div>`;
const wz=(!CFG.opened&&!CFG.skipped)?`<div class="card"><h2>${t('wTitle')}</h2><p>${t('wIntro')}</p><button id="b2">${t('wStart')}</button><button class="s" id="b3">${t('wSkip')}</button></div>`:'';
return`<div class="card"><h1>${t('welcome')} ${esc(a.user)}</h1></div>${wz}${bkc}<div class="kpis">${cd('dCash',bal.cash,'pos')}${cd('dBank',bal.bank,'pos')}${cd('dRecv',bal.recv,'pos')}${cd('dDebt',bal.debt,'neg')}</div><div class="card"><div class="chips">${on2.map(x=>`<span>${aName(x)}</span>`).join('')}</div><p>${t('errs')}: ${JSON.parse(localStorage.getItem('errlog')||'[]').length}</p><button class="s" id="b1">${t('logout')}</button></div>`}
async function go(n){cur=n;const a=acct();if(n==='start'&&a&&sessionStorage.getItem('in'))cur=n='home';
if(n==='home')try{BAL=await calc()}catch(e){log(e)}
A.innerHTML=bar()+view(n)+(n==='home'||n==='settings'?nav(n):'');$('lg').value=L;
$('lg').onchange=e=>setLang(e.target.value);$('th').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
A.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>go(b.dataset.g));
const on=(i,f)=>{const x=$(i);if(x)x.onclick=()=>f().catch(e=>{log(e);})},err=m=>{$('e').textContent=t(m)};
if(n==='start'){on('b1',async()=>go('reg'));on('b2',async()=>go('rest'))}
if(n==='reg')on('b1',async()=>{const u=$('u').value.trim(),p=$('p').value,pin=$('pin').value;
if(u.length<3)return err('eUser');if(p.length<6)return err('ePass');if(pin&&!/^\d{4}$/.test(pin))return err('ePin');
const s=rnd(16),r=rnd(16),code=recCode();
save({user:u,s,ph:await H(p,s),pinh:pin?await H(pin,s):null,rs:r,rh:await H(norm(code),r),at:Date.now()});tmp=code;go('rec')});
if(n==='rec'){on('b1',async()=>{try{await navigator.clipboard.writeText(tmp);$('b1').textContent=t('copied')}catch(e){log(e)}});
on('b2',async()=>{location.href='https://wa.me/?text='+encodeURIComponent(tmp)});
on('b3',async()=>{tmp=null;sessionStorage.setItem('in','1');go('settings')})}
if(n==='login'){on('b1',async()=>{const h=await H($('p').value,a.s);if(h===a.ph||(a.pinh&&h===a.pinh)){sessionStorage.setItem('in','1');go('home')}else err('eBad')});on('b2',async()=>go('forgot'))}
if(n==='forgot'){on('b1',async()=>{if($('p').value.length<6)return err('ePass');if(await H(norm($('c').value),a.rs)!==a.rh)return err('eCode');a.ph=await H($('p').value,a.s);save(a);sessionStorage.setItem('in','1');go('home')});on('b2',async()=>go('start'))}
if(n==='home'){on('b1',async()=>{sessionStorage.removeItem('in');go('start')});on('b2',async()=>go('wiz'));on('b4',async()=>go('bk'));on('b3',async()=>{CFG.skipped=true;await kvSet('cfg',CFG);go('home')})}
if(n==='bk'){on('b2',async()=>go('settings'));on('b1',async()=>{const code=$('c').value;if(await H(norm(code),a.rs)!==a.rh)return err('eCode');
const data={acct:a,cfg:CFG,acts:ACTS,led:await ledAll(),at:Date.now()},file=await pack(data,code),name='mokawel-backup-'+new Date().toISOString().slice(0,10)+'.mpb',P=window.Capacitor&&Capacitor.Plugins;
if(P&&P.Filesystem&&P.Share){const r=await P.Filesystem.writeFile({path:name,data:file,directory:'CACHE',encoding:'utf8'});await P.Share.share({title:name,files:[r.uri]})}
else{const u=document.createElement('a');u.href=URL.createObjectURL(new Blob([file]));u.download=name;u.click()}
CFG.lastBackup=Date.now();await kvSet('cfg',CFG);const m=$('e');m.className='ok';m.textContent=t('bkOk')+' ('+data.led.length+')'})}
if(n==='rest'){let RF=null;on('b3',async()=>$('rf').click());$('rf').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;RF=await f.text();$('fn').textContent=f.name}catch(x){log(x)}};
on('b2',async()=>go(a?'settings':'start'));
on('b1',async()=>{if(!RF)return err('rNoFile');let d;try{d=await unpack(RF,$('c').value)}catch(x){log(x);return err('rBad')}
const last=d.led.reduce((m,r)=>r.date>m?r.date:m,'');
if(!confirm(`${t('rSum')}\n${t('rUser')}: ${d.acct.user}\n${t('rLed')}: ${d.led.length}\n${t('rAct')}: ${d.acts.length}\n${t('rLast')}: ${last||'—'}\n\n${t('rWarn')}`))return;
await applyBk(d);sessionStorage.removeItem('in');alert(t('rDone'));go('start')})}
if(n==='wiz'){on('b2',async()=>go('home'));on('b1',async()=>{if(CFG.opened)return go('home');const d0=$('wd').value;if(!d0)return err('wErrDate');
const v={};['cash','bank','recv','debt'].forEach(k=>v[k]=num($('w_'+k).value));if(!confirm(t('wConfirm')))return;
const p=new Date(d0+'T00:00:00Z');p.setUTCDate(p.getUTCDate()-1);const day=p.toISOString().slice(0,10),now=Date.now();
const rows=Object.keys(v).filter(k=>v[k]!==0).map(k=>({id:crypto.randomUUID(),date:day,type:'open',kind:k,acct:(k==='cash'||k==='bank')?k:null,party:k==='recv'?'client':k==='debt'?'supplier':null,amount:v[k],note:'',created_at:now,updated_at:now,device_id:DEV,deleted:0}));
if(rows.length)await ledAdd(rows);CFG.opened=true;CFG.start=d0;await kvSet('cfg',CFG);go('home')})}
if(n==='settings'){
on('b5',async()=>go('bk'));on('b6',async()=>go('rest'));
$('b4').onclick=()=>$('lf').click();
$('lf').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;CFG.logo=await shrink(f);await kvSet('cfg',CFG);go('settings')}catch(x){log(x)}};
on('b1',async()=>{CFG.name=$('n').value.trim();CFG.ph=$('ph').value.trim();CFG.ad=$('ad').value.trim();CFG.cu=$('cu').value;CFG.dc=+$('dc').value;await kvSet('cfg',CFG);okFlag=true;go('settings')});
A.querySelectorAll('[data-a]').forEach(c=>c.onchange=async()=>{ACTS.find(x=>x.id===c.dataset.a).on=c.checked;await kvSet('acts',ACTS)});
A.querySelectorAll('[data-d]').forEach(c=>c.onclick=async()=>{ACTS=ACTS.filter(x=>x.id!==c.dataset.d);await kvSet('acts',ACTS);go('settings')});
on('b2',async()=>{const v=$('an').value.trim();if(!v)return;ACTS.push({id:'c'+Date.now(),n:v,u:$('au').value,on:true,custom:1});await kvSet('acts',ACTS);go('settings')})}}
(async()=>{setTheme(localStorage.getItem('theme')||'light');
const d=()=>DEF.map(([k,u])=>({id:k,k,u,on:true}));
try{CFG=(await kvGet('cfg'))||{cu:'SAR',dc:2};ACTS=(await kvGet('acts'))||d();if(!await kvGet('acts'))await kvSet('acts',ACTS)}catch(e){log(e);CFG={cu:'SAR',dc:2};ACTS=d()}
await setLang(L)})().catch(log);
