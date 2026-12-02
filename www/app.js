const A=document.getElementById('app'),$=i=>document.getElementById(i);
let T={},L=localStorage.getItem('lang')||'ar',cur='start',tmp=null;
const t=k=>T[k]||k,esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function log(e){try{const l=JSON.parse(localStorage.getItem('errlog')||'[]');l.push({t:new Date().toISOString(),e:String(e)});localStorage.setItem('errlog',JSON.stringify(l.slice(-100)))}catch(_){}}
addEventListener('error',e=>log(e.message));addEventListener('unhandledrejection',e=>log(e.reason));
const enc=new TextEncoder(),hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const rnd=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
async function H(p,s){const k=await crypto.subtle.importKey('raw',enc.encode(p),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(s),iterations:150000},k,256))}
const acct=()=>JSON.parse(localStorage.getItem('acct')||'null'),save=a=>localStorage.setItem('acct',JSON.stringify(a));
const norm=c=>c.toUpperCase().replace(/[^A-Z0-9]/g,'');
function recCode(){const c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',r=crypto.getRandomValues(new Uint8Array(16));return[...r].map(x=>c[x%32]).join('').match(/.{4}/g).join('-')}
async function setLang(l){L=l;localStorage.setItem('lang',l);T=await(await fetch('i18n/'+l+'.json')).json();document.documentElement.lang=l;document.documentElement.dir=l==='en'?'ltr':'rtl';$('ft').textContent=t('footer');go(cur)}
function setTheme(x){document.documentElement.dataset.theme=x;localStorage.setItem('theme',x)}
const bar=()=>`<div class="bar"><select id="lg"><option value="ar">العربية</option><option value="en">English</option><option value="ur">اردو</option></select><button class="s" id="th">◐</button></div>`;
const field=(id,l,ty='text',extra='')=>`<label>${t(l)}</label><input id="${id}" type="${ty}" ${extra} autocomplete="off">`;
function view(n){const a=acct();
if(n==='start')return a?view('login'):`<div class="card"><h1>Moqawel Pro</h1><p>KMA</p><button id="b1">${t('newAcct')}</button><button class="s" disabled>${t('restore')} (${t('soon')})</button></div>`;
if(n==='reg')return`<div class="card"><h2>${t('newAcct')}</h2>${field('u','user')}${field('p','pass','password')}${field('pin','pin','password','inputmode="numeric" maxlength="4"')}<div class="err" id="e"></div><button id="b1">${t('create')}</button></div>`;
if(n==='rec')return`<div class="card"><h2>${t('recTitle')}</h2><div class="warn">${t('recWarn')}</div><p></p><div class="code">${tmp}</div><button class="s" id="b1">${t('copy')}</button><button class="s" id="b2">${t('wa')}</button><button id="b3">${t('saved')}</button></div>`;
if(n==='login')return`<div class="card"><h2>${esc(a.user)}</h2>${field('p','passPin','password')}<div class="err" id="e"></div><button id="b1">${t('login')}</button><button class="s" id="b2">${t('forgot')}</button></div>`;
if(n==='forgot')return`<div class="card"><h2>${t('forgot')}</h2>${field('c','code')}${field('p','newPass','password')}<div class="err" id="e"></div><button id="b1">${t('reset')}</button><button class="s" id="b2">${t('back')}</button></div>`;
const n2=JSON.parse(localStorage.getItem('errlog')||'[]').length;
return`<div class="card"><h1>${t('welcome')} ${esc(a.user)}</h1><p>${t('next')}</p><p>${t('errs')}: ${n2}</p><button class="s" id="b1">${t('logout')}</button></div>`}
function go(n){cur=n;const a=acct();if(n==='start'&&a&&sessionStorage.getItem('in'))cur=n='home';
A.innerHTML=bar()+view(n);$('lg').value=L;
$('lg').onchange=e=>setLang(e.target.value);$('th').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
const on=(i,f)=>{const x=$(i);if(x)x.onclick=()=>f().catch(e=>{log(e);})},err=m=>{$('e').textContent=t(m)};
if(n==='start'){on('b1',async()=>go('reg'))}
if(n==='reg')on('b1',async()=>{const u=$('u').value.trim(),p=$('p').value,pin=$('pin').value;
if(u.length<3)return err('eUser');if(p.length<6)return err('ePass');if(pin&&!/^\d{4}$/.test(pin))return err('ePin');
const s=rnd(16),r=rnd(16),code=recCode();
save({user:u,s,ph:await H(p,s),pinh:pin?await H(pin,s):null,rs:r,rh:await H(norm(code),r),at:Date.now()});tmp=code;go('rec')});
if(n==='rec'){on('b1',async()=>{try{await navigator.clipboard.writeText(tmp);$('b1').textContent=t('copied')}catch(e){log(e)}});
on('b2',async()=>{location.href='https://wa.me/?text='+encodeURIComponent(tmp)});
on('b3',async()=>{tmp=null;sessionStorage.setItem('in','1');go('home')})}
if(n==='login'){on('b1',async()=>{const h=await H($('p').value,a.s);if(h===a.ph||(a.pinh&&h===a.pinh)){sessionStorage.setItem('in','1');go('home')}else err('eBad')});on('b2',async()=>go('forgot'))}
if(n==='forgot'){on('b1',async()=>{if($('p').value.length<6)return err('ePass');if(await H(norm($('c').value),a.rs)!==a.rh)return err('eCode');a.ph=await H($('p').value,a.s);save(a);sessionStorage.setItem('in','1');go('home')});on('b2',async()=>go('start'))}
if(n==='home')on('b1',async()=>{sessionStorage.removeItem('in');go('start')})}
setTheme(localStorage.getItem('theme')||'light');setLang(L).catch(log);
