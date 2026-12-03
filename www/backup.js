const te=new TextEncoder(),nrm=c=>String(c).toUpperCase().replace(/[^A-Z0-9]/g,'');
const toB64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)};
const fromB64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function bkey(code,salt){const k=await crypto.subtle.importKey('raw',te.encode(nrm(code)),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:150000},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function unpack(text,code){const f=JSON.parse(text);if(f.app!=='mokawel-pro')throw new Error('format');const k=await bkey(code,fromB64(f.s));const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:fromB64(f.i)},k,fromB64(f.d));return JSON.parse(new TextDecoder().decode(pt))}
async function pack(data,code){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),k=await bkey(code,salt);
const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,te.encode(JSON.stringify(data))));
const file=JSON.stringify({app:'mokawel-pro',v:1,s:toB64(salt),i:toB64(iv),d:toB64(ct)});
const back=await unpack(file,code);if(JSON.stringify(back)!==JSON.stringify(data))throw new Error('verify');return file}
