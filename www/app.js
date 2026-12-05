const A=document.getElementById('app'),$=i=>document.getElementById(i);
let T={},L=localStorage.getItem('lang')||'ar',cur='start',tmp=null,CFG={},ACTS=[],okFlag=false;
const DEF=[['tile','m2'],['paint','m2'],['plaster','m2'],['build','m3'],['gypsum','m2'],['plumb','pt'],['elec','pt'],['carp','pc'],['gen','day']];
const UNITS=['m2','m3','m','pt','pc','day'],CURS=['SAR','AED','QAR','KWD','BHD','OMR','EGP','JOD','USD','PKR','INR'];
const t=k=>T[k]||k,esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function log(e){try{const l=JSON.parse(localStorage.getItem('errlog')||'[]');l.push({t:new Date().toISOString(),e:String(e)});localStorage.setItem('errlog',JSON.stringify(l.slice(-100)));const f=FS();if(f)f.appendFile({path:ROOT+'/logs/log-'+new Date().toISOString().slice(0,7)+'.txt',data:new Date().toISOString()+' '+String(e)+'\n',directory:'DATA',encoding:'utf8'}).catch(()=>{})}catch(_){}}
addEventListener('error',e=>log(e.message));addEventListener('unhandledrejection',e=>log(e.reason));
const DB=new Promise((res,rej)=>{const r=indexedDB.open('mp',5);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('kv'))d.createObjectStore('kv');if(!d.objectStoreNames.contains('led'))d.createObjectStore('led',{keyPath:'id'});['workers','clients','projects','att','stm','agr','aud'].forEach(n=>{if(!d.objectStoreNames.contains(n))d.createObjectStore(n,{keyPath:'id'})})};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const kvGet=async k=>{const d=await DB;return new Promise((res,rej)=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})};
const kvSet=async(k,v)=>{const d=await DB;return new Promise((res,rej)=>{const x=d.transaction('kv','readwrite');x.objectStore('kv').put(v,k);x.oncomplete=res;x.onerror=()=>rej(x.error)})};
const ledAdd=async rows=>{const d=await DB;try{rows.forEach(r=>audit('put','led',r))}catch(e){}return new Promise((res,rej)=>{const x=d.transaction('led','readwrite'),o=x.objectStore('led');rows.forEach(r=>o.add(r));x.oncomplete=res;x.onerror=()=>rej(x.error)})};
const ledAll=async()=>{const d=await DB;return new Promise((res,rej)=>{const q=d.transaction('led').objectStore('led').getAll();q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})};
let BAL=null,FOUND=null,PRE=null,PREN='',STOR=[];const num=v=>{v=String(v).replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/٫/g,'.').replace(/[^0-9.\-]/g,'');return v?Math.round(parseFloat(v)*1000)||0:0};
const fm=v=>{const k=CFG.dc??2;return(v/1000).toLocaleString('en-US',{minimumFractionDigits:k,maximumFractionDigits:k})};
async function applyBk(d){const db=await DB,S={led:d.led,workers:d.workers||[],clients:d.clients||[],projects:d.projects||[],att:d.att||[],stm:d.stm||[],agr:d.agr||[],aud:d.aud||[]};await new Promise((res,rej)=>{const x=db.transaction(Object.keys(S),'readwrite');for(const k in S){const o=x.objectStore(k);o.clear();S[k].forEach(r=>o.put(r))}x.oncomplete=res;x.onerror=()=>rej(x.error)});if((await ledAll()).length!==d.led.length)throw new Error('restore-verify');
for(const p in d.photos||{})try{await FS().writeFile({path:p,data:d.photos[p],directory:'DATA',recursive:true})}catch(e){log(e)}
CFG=d.cfg||{cu:'SAR',dc:2};ACTS=d.acts;await kvSet('cfg',CFG);await kvSet('acts',ACTS);save(d.acct)}
const FS=()=>window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Filesystem,ROOT='MokawelPro',DIRS=['photos/receipts','photos/statements','photos/workers','logs','pdf','temp'];
const kb=b=>b<1024?b+' B':b<1048576?(b/1024).toFixed(1)+' KB':(b/1048576).toFixed(1)+' MB';
async function ensureDirs(){const f=FS();if(!f)return;for(const p of DIRS){try{await f.mkdir({path:ROOT+'/'+p,directory:'DATA',recursive:true})}catch(e){}}
try{await f.requestPermissions()}catch(e){}let ok=true;for(const p of ['Backups','Reports']){try{await f.mkdir({path:ROOT+'/'+p,directory:'DOCUMENTS',recursive:true})}catch(e){if(!/exist/i.test(String(e&&e.message||e)))ok=false}}
CFG.docsOk=ok;await kvSet('cfg',CFG)}
async function findBk(){const f=FS();if(!f)return null;try{const r=await f.readdir({path:ROOT+'/Backups',directory:'DOCUMENTS'});const x=(r.files||[]).filter(z=>/\.mpb$/.test(z.name)).sort((a,b)=>(b.mtime||0)-(a.mtime||0))[0];return x?x.name:null}catch(e){return null}}
async function scan(){const f=FS(),out=[];if(!f)return out;for(const [d,ps] of [['DATA',DIRS.map(p=>ROOT+'/'+p)],['DOCUMENTS',['Backups','Reports'].map(p=>ROOT+'/'+p)]])for(const p of ps){let n=0,z=0;try{const r=await f.readdir({path:p,directory:d});(r.files||[]).forEach(q=>{n++;z+=q.size||0})}catch(e){}out.push({p:(d==='DOCUMENTS'?'Documents/':'')+p,n,s:kb(z)})}return out}
async function calc(){const b={cash:0,bank:0,recv:0,debt:0,adv:0};(await ledAll()).forEach(r=>{if(r.deleted)return;if(r.fx){for(const k in r.fx)b[k]+=r.fx[k]}else if(r.acct)b[r.acct]+=r.amount;else if(b[r.kind]!==undefined)b[r.kind]+=r.amount});return b}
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
const bar=()=>`<div class="bar"><div class="brand">${CFG.logo?`<img src="${CFG.logo}" alt="">`:''}<b>${esc(CFG.name||t('appName'))}</b></div><select id="lg"><option value="ar">العربية</option><option value="en">English</option><option value="ur">اردو</option></select><button class="s" id="th">🌓</button></div>`;
const nav=n=>`<nav class="nav"><button class="${n==='home'?'':'s'}" data-g="home">🏠 ${t('navHome')}</button><button class="${n==='settings'?'':'s'}" data-g="settings">⚙️ ${t('navSet')}</button></nav>`;
const field=(id,l,ty='text',extra='',v='')=>`<label>${t(l)}</label><input id="${id}" type="${ty}" value="${esc(v)}" ${extra} autocomplete="off">`;
const aName=a=>a.k?t('a_'+a.k):esc(a.n),opts=(arr,sel,f=x=>x)=>arr.map(x=>`<option value="${x}" ${x==sel?'selected':''}>${f(x)}</option>`).join('');
function view(n){const a=acct();if(V[n])return V[n](a);
if(n==='start')return a?view('login'):`<div class="card"><img class="alogo" src="logo.png" alt=""><h1>${t('appName')}</h1><p>${t('tagline')}</p><button id="b1">${t('newAcct')}</button><button class="s" id="b2">${t('restore')}</button>${FOUND?`<button id="b3">💾 ${t('foundBk')}: ${esc(FOUND)}</button>`:''}</div>`;
if(n==='reg')return`<div class="card"><h2>${t('newAcct')}</h2>${field('u','user')}${field('p','pass','password')}${field('pin','pin','password','inputmode="numeric" maxlength="4"')}<div class="err" id="e"></div><button id="b1">${t('create')}</button></div>`;
if(n==='rec')return`<div class="card"><h2>${t('recTitle')}</h2><div class="warn">${t('recWarn')}</div><p></p><div class="code">${tmp}</div><button class="s" id="b1">${t('copy')}</button><button class="s" id="b2">${t('wa')}</button><button id="b3">${t('saved')}</button></div>`;
if(n==='login')return`<div class="card"><img class="alogo" src="logo.png" alt=""><h2>${esc(a.user)}</h2>${field('p','passPin','password')}<div class="err" id="e"></div><button id="b1">${t('login')}</button><button class="s" id="b2">${t('forgot')}</button></div>`;
if(n==='forgot')return`<div class="card"><h2>${t('forgot')}</h2>${field('c','code')}${field('p','newPass','password')}<div class="err" id="e"></div><button id="b1">${t('reset')}</button><button class="s" id="b3">${t('supNo')}</button><button class="s" id="b2">${t('back')}</button></div>`;
if(n==='stor')return`<div class="card"><h2>🗂️ ${t('stTitle')}</h2><p>${CFG.docsOk?'✔ '+t('stDocsOk'):'⚠ '+t('stDocsNo')}</p>${STOR.map(r=>`<div class="row"><span class="ck"><span dir="ltr">${esc(r.p)} <small>(${r.n})</small></span></span><b dir="ltr">${r.s}</b></div>`).join('')}<button class="s" id="b1">${t('stClean')}</button><button class="s" id="b2">${t('back')}</button></div>`;
if(n==='bk')return`<div class="card"><h2>${t('bkTitle')}</h2><div class="warn">${t('bkWarn')}</div>${field('c','code')}<label class="ck"><input type="checkbox" id="ph"><span>${t('bkPh')}</span></label><div class="err" id="e"></div><button id="b1">${t('bkDo')}</button><button class="s" id="b2">${t('back')}</button></div>`;
if(n==='rest')return`<div class="card"><h2>${t('restore')}</h2><input id="rf" type="file" hidden><button class="s" id="b3">${t('rPick')}</button><p id="fn"></p>${field('c','code')}<div class="err" id="e"></div><button id="b1">${t('rDo')}</button><button class="s" id="b2">${t('back')}</button></div>`;
if(n==='wiz')return`<div class="card"><h2>${t('wTitle')}</h2>${field('wd','wDate','date','',new Date().toISOString().slice(0,10))}${['cash','bank','recv','debt'].map(k=>field('w_'+k,'w_'+k,'text','inputmode="decimal"')).join('')}<div class="err" id="e"></div><button id="b1">${t('wApprove')}</button><button class="s" id="b2">${t('back')}</button></div>`;
if(n==='settings'){const ok=okFlag?`<div class="ok">${t('sSaved')}</div>`:'';okFlag=false;
return`<div class="card"><h2>🏢 ${t('sBiz')}</h2><div class="lg">${CFG.logo?`<img src="${CFG.logo}" alt="">`:'<span>🏗️</span>'}</div><input id="lf" type="file" accept="image/*" hidden><button class="s" id="b4">${t('sLogo')}</button>${field('n','sName','text','',CFG.name||'')}${field('ph','sPhone','tel','',CFG.ph||'')}${field('ad','sAddr','text','',CFG.ad||'')}
<label>${t('sCur')}</label><select id="cu">${opts(CURS,CFG.cu)}</select><label>${t('sDec')}</label><select id="dc">${opts([0,1,2,3],CFG.dc)}</select>${ok}<button id="b1">${t('sSave')}</button></div>
<div class="card"><h2>🧱 ${t('sActs')}</h2>${ACTS.map(x=>`<div class="row"><label class="ck"><input type="checkbox" data-a="${x.id}" ${x.on?'checked':''}><span>${aName(x)} <small>(${t('u_'+x.u)})</small></span></label>${x.custom?`<button class="x ed" data-e="${x.id}">✎</button><button class="x" data-d="${x.id}">✕</button>`:''}</div>`).join('')}
<h2 style="margin-top:18px">${t('aAdd')}</h2>${field('an','aName')}<label>${t('aUnit')}</label><select id="au">${opts(UNITS,'m2',u=>t('u_'+u))}</select><button id="b2">${t('aAdd')}</button></div><div class="card"><h2>💾 ${t('sBk')}</h2><button id="b5">${t('bkTitle')}</button><button class="s" id="b6">${t('restore')}</button><button class="s" id="b7">🗂️ ${t('stOpen')}</button></div>
<div class="card"><h2>🔐 ${t('cpTitle')}</h2>${field('op','cpOld','password')}${field('np','newPass','password')}${field('np2','pin','password','inputmode="numeric" maxlength="4"')}<div class="err" id="e3"></div><button id="b8">${t('cpDo')}</button></div>`}
const on2=ACTS.filter(x=>x.on),bal=BAL||{cash:0,bank:0,recv:0,debt:0},cu=esc(CFG.cu||''),net=bal.cash+bal.bank+bal.recv-bal.debt;
const dys=CFG.lastBackup?Math.floor((Date.now()-CFG.lastBackup)/864e5):null,old=dys===null||dys>7,bkc=`<div class="card ${old?'bad':'good'}"><b>${old?t('bkOld'):t('bkOk2')}</b>${old?`<button id="b4">${t('bkNow')}</button>`:''}</div>`;
const wz=(!CFG.opened&&!CFG.skipped)?`<div class="card"><h2>${t('wTitle')}</h2><p>${t('wIntro')}</p><button id="b2">${t('wStart')}</button><button class="s" id="b3">${t('wSkip')}</button></div>`:'';
const h=new Date().getHours(),gr=t(h<12?'g_m':h<18?'g_a':'g_e'),dt=new Date().toLocaleDateString(({ar:'ar',en:'en-GB',ur:'ur'})[L]+'-u-nu-latn',{weekday:'long',day:'numeric',month:'long'});
const pos=x=>Math.max(x,0),seg=(v,c)=>`<i style="flex:${pos(v)};background:${c}"></i>`,tot=pos(bal.cash)+pos(bal.bank)+pos(bal.recv);
const cd=(ic,l,v,c)=>`<div class="kpi"><span class="ic">${ic}</span><small>${t(l)}</small><b class="${v<0?'neg':v?c:''}">${fm(v)} <small>${cu}</small></b></div>`;
const qa=(ic,l)=>`<button class="qa" disabled><span>${ic}</span>${t(l)}<em>${t('soon')}</em></button>`;
return`<div class="hero"><div class="hg">${gr}</div><div class="hn">${esc(CFG.name||a.user)}</div><div class="hd">${dt}</div><div class="hl">${t('dNet')}</div><div class="hv ${net<0?'neg2':''}">${fm(net)} <small>${cu}</small></div><div class="mix">${tot?seg(bal.cash,'#f2a900')+seg(bal.bank,'#5aa0ff')+seg(bal.recv,'#4ccf8a'):'<i style="flex:1;background:rgba(255,255,255,.2)"></i>'}</div><div class="lgd"><span><u style="background:#f2a900"></u>${t('dCash')}</span><span><u style="background:#5aa0ff"></u>${t('dBank')}</span><span><u style="background:#4ccf8a"></u>${t('dRecv')}</span></div></div>
<h3 class="st">${t('qaTitle')}</h3><div class="qas">${qa('👷','qa1')}${qa('💸','qa2')}${qa('💰','qa3')}${qa('📷','qa4')}</div>
<h3 class="st">${t('aTitle')}</h3>${wz}${bkc}
<h3 class="st">${t('kTitle')}</h3><div class="kpis">${cd('💵','dCash',bal.cash,'pos')}${cd('🏦','dBank',bal.bank,'pos')}${cd('🤝','dRecv',bal.recv,'pos')}${cd('📉','dDebt',bal.debt,'neg')}</div>
<div class="chips scroll">${on2.map(x=>`<span>${aName(x)}</span>`).join('')}</div><p class="ft2">${t('errs')}: ${JSON.parse(localStorage.getItem('errlog')||'[]').length}</p><button class="s" id="b1">${t('logout')}</button>`}
async function go(n){cur=n;const a=acct();if(n==='start'&&a)cur=n=sessionStorage.getItem('in')?'home':'login';
if(a&&sessionStorage.getItem('in')){if(!LIC.ready)try{await refreshLic()}catch(e){log(e)}if(ROLE()==='entry'&&!['home','att','form'].includes(n))cur=n='home';else if(!licOk()&&!['lic','bk','more','stor','settings','usr','aud'].includes(n))cur=n='lic'}
if(n==='aud')try{AUD=(await dbAll('aud',1)).sort((x,y)=>y.ts-x.ts).slice(0,200)}catch(e){log(e)}
if(a&&sessionStorage.getItem('in'))try{await loadD()}catch(e){log(e)}
if(n==='home')try{BAL=await calc()}catch(e){log(e)}
if(n==='start'&&!a)try{FOUND=await findBk()}catch(e){FOUND=null}
if(n==='stor')try{STOR=await scan()}catch(e){log(e)}
A.innerHTML=bar()+view(n)+(NAVOF[n]?nav2(NAVOF[n]):'');$('lg').value=L;
$('lg').onchange=e=>setLang(e.target.value);$('th').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
A.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>go(b.dataset.g));
const on=(i,f)=>{const x=$(i);if(x)x.onclick=()=>f().catch(e=>{log(e);})},err=m=>{$('e').textContent=t(m)};
if(HD[n])HD[n](a,on,err);
if(n==='start'){on('b1',async()=>go('reg'));on('b2',async()=>go('rest'));on('b3',async()=>{const r=await FS().readFile({path:ROOT+'/Backups/'+FOUND,directory:'DOCUMENTS',encoding:'utf8'});PRE=r.data;PREN=FOUND;go('rest')})}
if(n==='reg')on('b1',async()=>{const u=$('u').value.trim(),p=$('p').value,pin=$('pin').value;
if(u.length<3)return err('eUser');if(p.length<6)return err('ePass');if(pin&&!/^\d{4}$/.test(pin))return err('ePin');
const s=rnd(16),r=rnd(16),code=recCode();
save({user:u,s,ph:await H(p,s),pinh:pin?await H(pin,s):null,rs:r,rh:await H(norm(code),r),at:Date.now()});tmp=code;go('rec')});
if(n==='rec'){on('b1',async()=>{try{await navigator.clipboard.writeText(tmp);$('b1').textContent=t('copied')}catch(e){log(e)}});
on('b2',async()=>{location.href='https://wa.me/?text='+encodeURIComponent(tmp)});
on('b3',async()=>{tmp=null;sessionStorage.setItem('in','1');go('settings')})}
if(n==='login'){on('b1',async()=>{const h=await H($('p').value,a.s);if(h===a.ph||(a.pinh&&h===a.pinh)){sessionStorage.setItem('in','1');sessionStorage.setItem('role','admin');go('home')}else if(a.ent&&h===a.ent.h){sessionStorage.setItem('in','1');sessionStorage.setItem('role','entry');go('home')}else err('eBad')});on('b2',async()=>go('forgot'))}
if(n==='forgot'){on('b1',async()=>{if($('p').value.length<6)return err('ePass');if(await H(norm($('c').value),a.rs)!==a.rh)return err('eCode');a.ph=await H($('p').value,a.s);save(a);sessionStorage.setItem('in','1');sessionStorage.setItem('role','admin');go('home')});on('b3',async()=>go('sup'));on('b2',async()=>go('start'))}
if(n==='home'){on('b1',async()=>{sessionStorage.removeItem('in');sessionStorage.removeItem('role');go('start')});on('b2',async()=>go('wiz'));on('b4',async()=>go('bk'));on('b3',async()=>{CFG.skipped=true;await kvSet('cfg',CFG);go('home')})}
if(n==='bk'){on('b2',async()=>go('settings'));on('b1',async()=>{const code=$('c').value;if(await H(norm(code),a.rs)!==a.rh)return err('eCode');
const data={acct:a,cfg:CFG,acts:ACTS,led:await ledAll(),workers:await dbAll('workers',1),clients:await dbAll('clients',1),projects:await dbAll('projects',1),att:await dbAll('att',1),stm:await dbAll('stm',1),agr:await dbAll('agr',1),aud:await dbAll('aud',1),at:Date.now()};
if($('ph')&&$('ph').checked&&FS()){data.photos={};for(const r of data.led)if(r.photo)try{data.photos[r.photo]=(await FS().readFile({path:r.photo,directory:'DATA'})).data}catch(e){log(e)}}
const file=await pack(data,code),name='tabidiyal-backup-'+new Date().toISOString().slice(0,10)+'.mpb',P=window.Capacitor&&Capacitor.Plugins;
let where='';if(FS()&&CFG.docsOk){try{await FS().writeFile({path:ROOT+'/Backups/'+name,data:file,directory:'DOCUMENTS',encoding:'utf8',recursive:true});where='Documents/'+ROOT+'/Backups'}catch(e){log(e)}}
if(P&&P.Filesystem&&P.Share){const r=await P.Filesystem.writeFile({path:name,data:file,directory:'CACHE',encoding:'utf8'});await P.Share.share({title:name,files:[r.uri]})}
else{const u=document.createElement('a');u.href=URL.createObjectURL(new Blob([file]));u.download=name;u.click()}
CFG.lastBackup=Date.now();await kvSet('cfg',CFG);const m=$('e');m.className='ok';m.textContent=t('bkOk')+' ('+data.led.length+')'+(data.led.length?'':' — '+t('bkEmpty'))+(where?' — '+t('bkSaved')+': '+where:'')})}
if(n==='rest'){let RF=PRE;if(PRE){$('fn').textContent=PREN;PRE=null}on('b3',async()=>$('rf').click());$('rf').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;RF=await f.text();$('fn').textContent=f.name}catch(x){log(x)}};
on('b2',async()=>go(a?'settings':'start'));
on('b1',async()=>{if(!RF)return err('rNoFile');let d;try{d=await unpack(RF,$('c').value)}catch(x){log(x);return err('rBad')}
const last=d.led.reduce((m,r)=>r.date>m?r.date:m,'');
if(!confirm(`${t('rSum')}\n${t('rUser')}: ${d.acct.user}\n${t('rLed')}: ${d.led.length}\n${t('rAct')}: ${d.acts.length}\n${t('rLast')}: ${last||'—'}\n\n${t('rWarn')}`))return;
try{await applyBk(d)}catch(x){log(x);alert(t('rFail'));return}sessionStorage.removeItem('in');alert(t('rDone'));go('start')})}
if(n==='stor'){on('b2',async()=>go('settings'));on('b1',async()=>{const f=FS();if(f){try{const r=await f.readdir({path:ROOT+'/temp',directory:'DATA'});for(const z of r.files||[])await f.deleteFile({path:ROOT+'/temp/'+z.name,directory:'DATA'})}catch(e){log(e)}}go('stor')})}
if(n==='wiz'){on('b2',async()=>go('home'));on('b1',async()=>{if(CFG.opened)return go('home');const d0=$('wd').value;if(!d0)return err('wErrDate');
const v={};['cash','bank','recv','debt'].forEach(k=>v[k]=num($('w_'+k).value));if(!confirm(t('wConfirm')))return;
const p=new Date(d0+'T00:00:00Z');p.setUTCDate(p.getUTCDate()-1);const day=p.toISOString().slice(0,10),now=Date.now();
const rows=Object.keys(v).filter(k=>v[k]!==0).map(k=>({id:crypto.randomUUID(),date:day,type:'open',kind:k,acct:(k==='cash'||k==='bank')?k:null,party:k==='recv'?'client':k==='debt'?'supplier':null,amount:v[k],note:'',created_at:now,updated_at:now,device_id:DEV,deleted:0}));
if(rows.length)await ledAdd(rows);CFG.opened=true;CFG.start=d0;await kvSet('cfg',CFG);go('home')})}
if(n==='settings'){
on('b5',async()=>go('bk'));on('b6',async()=>go('rest'));on('b7',async()=>go('stor'));
on('b8',async()=>{const e3=$('e3'),h=await H($('op').value,a.s);e3.className='err';if(h!==a.ph&&h!==a.pinh)return e3.textContent=t('eBad');const np=$('np').value,pn=$('np2').value;if(!np&&!pn)return e3.textContent=t('cpNone');if(np&&np.length<6)return e3.textContent=t('ePass');if(pn&&!/^\d{4}$/.test(pn))return e3.textContent=t('ePin');if(np)a.ph=await H(np,a.s);if(pn)a.pinh=await H(pn,a.s);save(a);e3.className='ok';e3.textContent=t('cpOk')});
A.querySelectorAll('[data-e]').forEach(c=>c.onclick=async()=>{const x=ACTS.find(y=>y.id===c.dataset.e),v=(prompt(t('aName'),x.n)||'').trim();if(!v)return;x.n=v;await kvSet('acts',ACTS);go('settings')});
$('b4').onclick=()=>$('lf').click();
$('lf').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;CFG.logo=await shrink(f);await kvSet('cfg',CFG);go('settings')}catch(x){log(x)}};
on('b1',async()=>{CFG.name=$('n').value.trim();CFG.ph=$('ph').value.trim();CFG.ad=$('ad').value.trim();CFG.cu=$('cu').value;CFG.dc=+$('dc').value;await kvSet('cfg',CFG);okFlag=true;go('settings')});
A.querySelectorAll('[data-a]').forEach(c=>c.onchange=async()=>{ACTS.find(x=>x.id===c.dataset.a).on=c.checked;await kvSet('acts',ACTS)});
A.querySelectorAll('[data-d]').forEach(c=>c.onclick=async()=>{ACTS=ACTS.filter(x=>x.id!==c.dataset.d);await kvSet('acts',ACTS);go('settings')});
on('b2',async()=>{const v=$('an').value.trim();if(!v)return;ACTS.push({id:'c'+Date.now(),n:v,u:$('au').value,on:true,custom:1});await kvSet('acts',ACTS);go('settings')})}}
let hid=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)hid=Date.now();else if(hid&&Date.now()-hid>12e4&&sessionStorage.getItem('in')){sessionStorage.removeItem('in');go('start')}});
(async()=>{setTheme(localStorage.getItem('theme')||'light');
const d=()=>DEF.map(([k,u])=>({id:k,k,u,on:true}));
try{CFG=(await kvGet('cfg'))||{cu:'SAR',dc:2};ACTS=(await kvGet('acts'))||d();if(!await kvGet('acts'))await kvSet('acts',ACTS)}catch(e){log(e);CFG={cu:'SAR',dc:2};ACTS=d()}
await ensureDirs().catch(log);await setLang(L);setTimeout(()=>{const x=$('splash');if(x){x.classList.add('out');setTimeout(()=>x.remove(),500)}},900)})().catch(log);
