let STX=null;
const prevOf=pid=>{const v=sum(D.l.filter(x=>x.type==='in'&&x.pid===pid),x=>x.amount);return v?String(v/1000):''};
const newStm=pid=>{const p=D.p.find(x=>x.id===pid),u=p&&ACTS.find(a=>a.id===p.act);return{id:uid(),no:(CFG.stSeq||0)+1,date:today(),pid:pid||'',lang:L,items:[{d:'',u:u?u.u:'m2',q:'',p:''}],disc:'',tax:'',prev:prevOf(pid),notes:'',issued:false,created_at:Date.now(),isNew:true}};
const calcS=s=>{const it=s.items.map(i=>Math.round(num(i.q)*num(i.p)/1000)),sub=it.reduce((a,b)=>a+b,0),disc=num(s.disc),base=Math.max(sub-disc,0),pct=parseFloat(String(s.tax).replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632))||0,tax=Math.round(base*pct/100),total=base+tax,prev=num(s.prev);return{it,sub,disc,tax,pct,total,prev,rem:total-prev}};
V.stl=()=>`<h2>📄 ${t('mStm')}</h2><button class="fab" id="b1">＋</button>${D.s.slice().sort((a,b)=>b.no-a.no).map(s=>{const p=D.p.find(x=>x.id===s.pid),c=calcS(s);return`<div class="card wc" data-sx="${s.id}"><div class="rw"><b>#${s.no} · ${p?esc(p.name):'—'}</b><small class="chip2 ${s.issued?'ok2':''}">${s.issued?t('sdIssued'):t('sdDraft')}</small></div><div class="mini" style="grid-template-columns:repeat(3,1fr)"><span>${t('date')}<b>${s.date}</b></span><span>${t('sdTotal')}<b>${fm(c.total)}</b></span><span>${t('sdRem')}<b class="${c.rem>0?'neg':'pos'}">${fm(c.rem)}</b></span></div></div>`}).join('')||`<div class="card"><p>${t('stEmpty')}</p></div>`}`;
HD.stl=(a,on)=>{on('b1',async()=>{if(!D.p.length){alert(t('stNeedP'));return}STX=newStm(D.p[0].id);go('stx')});A.querySelectorAll('[data-sx]').forEach(b=>b.onclick=()=>{STX=JSON.parse(JSON.stringify(D.s.find(x=>x.id===b.dataset.sx)));go('stx')})};
V.stx=()=>{const c=calcS(STX);return`<div class="card"><h2>📄 #${STX.no}</h2>${sel('x_pid',t('proj'),D.p.map(p=>[p.id,esc(p.name)]),STX.pid)}<label>${t('date')}</label><input id="x_date" type="date" value="${STX.date}">${sel('x_lang',t('sdLang'),[['ar','العربية'],['en','English'],['ur','اردو']],STX.lang)}</div>
<div class="card"><h2>${t('sdItems')}</h2>${STX.items.map((i,k)=>`<div class="itm"><input data-k="${k}" data-f="d" placeholder="${t('sdDesc')}" value="${esc(i.d)}"><div class="r3"><select data-k="${k}" data-f="u">${UNITS.map(u=>`<option value="${u}" ${u===i.u?'selected':''}>${t('u_'+u)}</option>`).join('')}</select><input data-k="${k}" data-f="q" inputmode="decimal" placeholder="${t('sdQty')}" value="${esc(i.q)}"><input data-k="${k}" data-f="p" inputmode="decimal" placeholder="${t('sdPrice')}" value="${esc(i.p)}"></div><div class="rw"><b class="amt" id="am${k}">${fm(c.it[k])}</b><button class="x" data-xd="${k}">✕</button></div></div>`).join('')}<button class="s" id="b4">＋ ${t('sdAddItem')}</button></div>
<div class="card"><label>${t('sdDisc')}</label><input id="x_disc" inputmode="decimal" value="${esc(STX.disc)}"><label>${t('sdTax')} %</label><input id="x_tax" inputmode="decimal" value="${esc(STX.tax)}"><label>${t('sdPrev')}</label><input id="x_prev" inputmode="decimal" value="${esc(STX.prev)}"><label>${t('sdNotes')}</label><input id="x_notes" value="${esc(STX.notes)}"><label class="ck" style="margin-top:12px"><input type="checkbox" id="x_iss" ${STX.issued?'checked':''}><span>${t('sdIssue')}</span></label></div>
<div class="card tot"><div class="rw"><span>${t('sdSub')}</span><b id="t_sub">${fm(c.sub)}</b></div><div class="rw"><span>${t('sdDisc')}</span><b id="t_dsc">${fm(c.disc)}</b></div><div class="rw"><span>${t('sdTax')}</span><b id="t_tax">${fm(c.tax)}</b></div><div class="rw big"><span>${t('sdTotal')}</span><b id="t_tot">${fm(c.total)}</b></div><div class="rw"><span>${t('sdPrev')}</span><b>${fm(c.prev)}</b></div><div class="rw big"><span>${t('sdRem')}</span><b id="t_rem">${fm(c.rem)}</b></div></div>
<div class="err" id="e"></div><button id="b5">📄 ${t('sdPdf')}</button><button class="s" id="b1">${t('sSave')}</button>${STX.isNew?'':`<button class="x wide" id="b6">${t('sdDel')}</button>`}<button class="s" id="b2">${t('back')}</button>`};
const snapStx=()=>{STX.pid=$('x_pid').value;STX.date=$('x_date').value||today();STX.lang=$('x_lang').value;STX.disc=$('x_disc').value;STX.tax=$('x_tax').value;STX.prev=$('x_prev').value;STX.notes=$('x_notes').value;STX.issued=$('x_iss').checked;A.querySelectorAll('[data-k]').forEach(e=>{STX.items[+e.dataset.k][e.dataset.f]=e.value})};
const liveStx=()=>{snapStx();const c=calcS(STX);c.it.forEach((v,k)=>{const e=$('am'+k);if(e)e.textContent=fm(v)});$('t_sub').textContent=fm(c.sub);$('t_dsc').textContent=fm(c.disc);$('t_tax').textContent=fm(c.tax);$('t_tot').textContent=fm(c.total);$('t_rem').textContent=fm(c.rem)};
async function syncStm(s,c){const id='stm_'+s.id,ex=(await dbAll('led',1)).find(x=>x.id===id),p=D.p.find(x=>x.id===s.pid);
if(s.issued&&c.total>0)await dbPut('led',mk('stm',{id,amount:c.total,pid:s.pid,cid:p?p.cid:null,date:s.date,sno:s.no,ttl:t('sdTitle')+' #'+s.no,created_at:ex?ex.created_at:Date.now(),fx:{}}));else if(ex)await dbPut('led',{...ex,deleted:1,updated_at:Date.now()})}
async function saveStm(){snapStx();if(!STX.pid)return'stNeedP';if(!STX.items.some(i=>i.d.trim()||num(i.q)))return'stNeedI';const s={...STX};delete s.isNew;
if(STX.isNew){CFG.stSeq=Math.max(CFG.stSeq||0,STX.no);await kvSet('cfg',CFG)}
s.items=s.items.filter(i=>i.d.trim()||num(i.q)||num(i.p));s.updated_at=Date.now();s.device_id=DEV;s.deleted=0;await dbPut('stm',s);await syncStm(s,calcS(s));STX.isNew=false;return null}
HD.stx=(a,on,err)=>{on('b2',async()=>go('stl'));A.querySelectorAll('input,select').forEach(e=>{e.oninput=liveStx;e.onchange=liveStx});
$('x_pid').onchange=()=>{snapStx();if(STX.isNew)STX.prev=prevOf(STX.pid);go('stx')};
on('b4',async()=>{snapStx();STX.items.push({d:'',u:STX.items[STX.items.length-1].u,q:'',p:''});go('stx')});
A.querySelectorAll('[data-xd]').forEach(b=>b.onclick=()=>{snapStx();if(STX.items.length>1)STX.items.splice(+b.dataset.xd,1);go('stx')});
on('b1',async()=>{const r=await saveStm();if(r)return err(r);go('stl')});
on('b5',async()=>{const r=await saveStm();if(r)return err(r);previewPdf(await drawStm(STX),STX)});
on('b6',async()=>{if(!await ask(t('delC'),t('del'),1))return;await dbPut('stm',{...STX,deleted:1});await syncStm({...STX,issued:false},calcS(STX));go('stl')})};
const loadImg=src=>new Promise(r=>{if(!src)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
async function drawStm(s){const TL=await(await fetch('i18n/'+s.lang+'.json')).json(),tt=k=>TL[k]||k,rtl=s.lang!=='en',c=calcS(s),p=D.p.find(x=>x.id===s.pid)||{},cl=D.c.find(x=>x.id===p.cid)||{};
const W=1240,HH=1754,M=70,CW=W-2*M,NAVY='#0b2a5b',GOLD='#f2a900',INK='#1d2b27',MUT='#6b7a75',F=s.lang==='en'?'"Segoe UI",Roboto,Arial,sans-serif':'"Noto Naskh Arabic","Noto Sans Arabic","Segoe UI",Tahoma,sans-serif';
const logo=await loadImg(CFG.logo),pages=[];let cv,g,y;
const SX=rtl?W-M:M,AL=rtl?'right':'left',BL=rtl?'left':'right',ex=rtl?M:W-M;
const font=(z,b)=>{g.font=`${b?'bold ':''}${z}px ${F}`},txt=(v,x,yy,al,col,z,b)=>{font(z,b);g.fillStyle=col||INK;g.textAlign=al;g.textBaseline='middle';g.fillText(String(v),x,yy)};
const wrap=(v,mw,z,b)=>{font(z,b);const ws=String(v).split(/\s+/),ls=[];let cu='';ws.forEach(w=>{const tr=cu?cu+' '+w:w;if(g.measureText(tr).width>mw&&cu){ls.push(cu);cu=w}else cu=tr});if(cu)ls.push(cu);return ls.length?ls:['']};
const box=(x,yy,w,h,col,r)=>{g.fillStyle=col;g.beginPath();g.roundRect?g.roundRect(x,yy,w,h,r||0):g.rect(x,yy,w,h);g.fill()};
const nq=v=>Number((num(v)/1000).toFixed(3)).toString();
const newPage=()=>{cv=document.createElement('canvas');cv.width=W;cv.height=HH;g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,HH);g.direction=rtl?'rtl':'ltr';pages.push(cv);y=0};
newPage();
const gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,NAVY);gr.addColorStop(1,'#1d4fa3');g.fillStyle=gr;g.fillRect(0,0,W,190);g.fillStyle=GOLD;g.fillRect(0,190,W,8);
let tx=SX;if(logo){box(rtl?SX-130:SX,30,130,130,'#fff',22);const k=Math.min(110/logo.width,110/logo.height);g.drawImage(logo,(rtl?SX-130:SX)+65-logo.width*k/2,95-logo.height*k/2,logo.width*k,logo.height*k);tx=rtl?SX-150:SX+150}
txt(CFG.name||tt('appName'),tx,72,AL,'#fff',44,1);txt([CFG.ph,CFG.ad].filter(Boolean).join('  ·  '),tx,122,AL,'#cdd9f2',26);
txt(tt('sdTitle'),ex,70,BL,GOLD,50,1);txt('# '+s.no+'   ·   '+s.date,ex,128,BL,'#fff',30);
y=228;const bw=(CW-24)/2,bx=i=>rtl?W-M-(i+1)*bw-i*24:M+i*(bw+24);
[[tt('client'),cl.name||'—',cl.ph||''],[tt('proj'),p.name||'—',p.loc||'']].forEach((b,i)=>{box(bx(i),y,bw,120,'#eef3fa',16);const x0=rtl?bx(i)+bw-24:bx(i)+24;txt(b[0],x0,y+28,AL,MUT,24);txt(b[1],x0,y+66,AL,INK,32,1);txt(b[2],x0,y+99,AL,MUT,24)});
y+=150;
const cw=[60,430,130,140,170,170],cx=i=>{const o=cw.slice(0,i).reduce((a,b)=>a+b,0);return rtl?[W-M-o-cw[i],W-M-o]:[M+o,M+o+cw[i]]};
const heads=['#',tt('sdDesc'),tt('sdUnit'),tt('sdQty'),tt('sdPrice'),tt('sdAmt')];
const head=()=>{box(M,y,CW,58,NAVY,10);heads.forEach((h,i)=>{const[a,b]=cx(i);if(i===1)txt(h,rtl?b-14:a+14,y+29,AL,'#fff',26,1);else txt(h,(a+b)/2,y+29,'center','#fff',26,1)});y+=58};
const footer=n=>{g.fillStyle='#e3e9ef';g.fillRect(M,HH-96,CW,2);txt(tt('sdFoot')+'  ·  '+tt('appName')+' – KMA',W/2,HH-62,'center',MUT,22);txt(n+' / '+pages.length,W/2,HH-32,'center',MUT,20)};
head();
s.items.forEach((it,k)=>{const ls=wrap(it.d||'—',cw[1]-28,28),h=Math.max(64,ls.length*40+24);if(y+h>HH-420&&k<s.items.length){footer(pages.length);newPage();y=70;head()}
box(M,y,CW,h,k%2?'#f4f7fb':'#fff');g.fillStyle='#e3e9ef';g.fillRect(M,y+h-1,CW,1);
const vals=[k+1,null,t_u(it.u),nq(it.q),fm(num(it.p)),fm(c.it[k])];
vals.forEach((v,i)=>{const[a,b]=cx(i);if(i===1)ls.forEach((l,j)=>txt(l,rtl?b-14:a+14,y+h/2-(ls.length-1)*20+j*40,AL,INK,28));else txt(v,(a+b)/2,y+h/2,'center',i===5?NAVY:INK,i===5?30:27,i===5)});y+=h});
function t_u(u){return tt('u_'+u)}
if(y+400>HH-100){footer(pages.length);newPage();y=70}
y+=30;const tw=520,tx0=rtl?M:W-M-tw,rows=[[tt('sdSub'),fm(c.sub)]];if(c.disc)rows.push([tt('sdDisc'),'- '+fm(c.disc)]);if(c.tax)rows.push([tt('sdTax')+' '+c.pct+'%',fm(c.tax)]);
rows.forEach(r=>{txt(r[0],rtl?tx0+tw-10:tx0+10,y+22,AL,MUT,28);txt(r[1],rtl?tx0+10:tx0+tw-10,y+22,BL,INK,30,1);y+=48});
box(tx0,y,tw,66,GOLD,12);txt(tt('sdTotal'),rtl?tx0+tw-20:tx0+20,y+33,AL,'#1b1400',30,1);txt(fm(c.total)+' '+(CFG.cu||''),rtl?tx0+20:tx0+tw-20,y+33,BL,'#1b1400',34,1);y+=82;
txt(tt('sdPrev'),rtl?tx0+tw-10:tx0+10,y+20,AL,MUT,28);txt(fm(c.prev),rtl?tx0+10:tx0+tw-10,y+20,BL,INK,30,1);y+=56;
box(tx0,y,tw,70,NAVY,12);txt(tt('sdRem'),rtl?tx0+tw-20:tx0+20,y+35,AL,'#fff',32,1);txt(fm(c.rem)+' '+(CFG.cu||''),rtl?tx0+20:tx0+tw-20,y+35,BL,GOLD,38,1);
if(s.notes){const nx=rtl?W-M:M,top=y-250+0;txt(tt('sdNotes'),nx,y-190,AL,MUT,26,1);wrap(s.notes,CW-tw-60,28).slice(0,6).forEach((l,j)=>txt(l,nx,y-146+j*40,AL,INK,28))}
const sy=HH-230;[[tt('sdSignK'),0],[tt('sdSignC'),1]].forEach(([l,i])=>{const x0=bx(i)+40,x1=bx(i)+bw-40;g.fillStyle=MUT;g.fillRect(x0,sy,x1-x0,2);txt(l,(x0+x1)/2,sy+34,'center',MUT,26)});
footer(pages.length);pages.forEach(()=>0);return pages.map(c2=>c2.toDataURL('image/jpeg',.92))}
function mkPdf(jp){const e=new TextEncoder(),parts=[],offs=[];let len=0;const push=u=>{parts.push(u);len+=u.length},ps=s=>push(e.encode(s)),obj=(n,b)=>{offs[n]=len;ps(n+' 0 obj\n'+b+'\nendobj\n')};
ps('%PDF-1.4\n');const N=jp.length;obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Kids['+jp.map((_,i)=>(3+i*3)+' 0 R').join(' ')+']/Count '+N+'>>');
jp.forEach((j,i)=>{const pg=3+i*3,ct=pg+1,im=pg+2,cs='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';obj(pg,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</Im0 ${im} 0 R>>>>/Contents ${ct} 0 R>>`);obj(ct,`<</Length ${cs.length}>>\nstream\n${cs}\nendstream`);
offs[im]=len;ps(`${im} 0 obj\n<</Type/XObject/Subtype/Image/Width ${j.w}/Height ${j.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.b.length}>>\nstream\n`);push(j.b);ps('\nendstream\nendobj\n')});
const xo=len,tot=3+N*3;ps(`xref\n0 ${tot}\n0000000000 65535 f \n`);for(let i=1;i<tot;i++)ps(String(offs[i]).padStart(10,'0')+' 00000 n \n');ps(`trailer\n<</Size ${tot}/Root 1 0 R>>\nstartxref\n${xo}\n%%EOF`);
const out=new Uint8Array(len);let o=0;parts.forEach(p=>{out.set(p,o);o+=p.length});return out}
async function sharePdf(bytes,name){const f=FS(),P=window.Capacitor&&Capacitor.Plugins,b64=toB64(bytes);
if(f&&P&&P.Share){if(CFG.docsOk)try{await f.writeFile({path:ROOT+'/Reports/'+name,data:b64,directory:'DOCUMENTS',recursive:true})}catch(e){log(e)}
try{await f.writeFile({path:ROOT+'/pdf/'+name,data:b64,directory:'DATA',recursive:true})}catch(e){log(e)}
const r=await f.writeFile({path:name,data:b64,directory:'CACHE'});await P.Share.share({title:name,files:[r.uri]})}
else{const u=document.createElement('a');u.href=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));u.download=name;u.click()}}
function previewPdf(pages,s){const o=document.createElement('div');o.className='ov pv';o.innerHTML=`<div class="pvb"><button id="pv1">📤 ${t('sdShare')}</button><button class="s" id="pv2">✕</button></div><div class="pvs">${pages.map(u=>`<img src="${u}">`).join('')}</div>`;document.body.appendChild(o);
o.querySelector('#pv2').onclick=()=>o.remove();o.querySelector('#pv1').onclick=async()=>{try{await sharePdf(mkPdf(pages.map(u=>({b:fromB64(u.split(',')[1]),w:1240,h:1754}))),'statement-'+s.no+'.pdf')}catch(e){log(e);alert(String(e))}}}
