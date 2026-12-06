(() => {
'use strict';
const K={bill:'ae-bill-v1',ledger:'ae-ledger-v1',crm:'ae-crm-v1',profile:'ae-profile-v1',queue:'ae-printq-v1',tasks:'ae-offline-tasks-v1'};
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(k,d=[])=>{try{return JSON.parse(localStorage.getItem(k)||'null')??d}catch{return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}},rs=n=>'₹'+(Number(n)||0).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
const items=[
['vault','🔐','Document Vault','Passphrase se encrypted files isi device par save karein.','new'],
['autofill','📝','Smart Form Autofill','Common details save karke copy/paste karein.','new'],
['checklist','☑️','Application Checklist','Existing document checklist tool.','linked'],
['ocr','🔎','Smart OCR Scanner','Existing Hindi/English OCR tool.','linked'],
['qr','▦','QR Code Studio','Existing UPI/Wi-Fi QR tools.','linked'],
['billing','🧾','Smart Billing System','Receipt create, print aur history save karein.','new'],
['ledger','📊','Income & Expense Tracker','Daily income, expense aur balance track karein.','new'],
['stock','📦','Stock Manager','Existing stock/profit and low-stock tools.','linked'],
['crm','👥','Customer CRM','Customer contacts aur service records rakhein.','new'],
['profit','🧮','Profit Calculator','Existing stock profit calculator.','linked'],
['news','📰','CSC News Center','Official CSC / government news sources.','new'],
['jobs','💼','Job & Vacancy Alert','Official recruitment portals.','new'],
['scholarship','🎓','Scholarship Finder','National and UP scholarship portals.','new'],
['schemes','🏛️','Government Scheme Finder','Official scheme discovery portals.','new'],
['help','📚','Smart Help Center','Existing detailed tool guides.','linked'],
['batch','🗂️','Multi-File Processing','Existing batch/converter workspace.','linked'],
['print','🖨️','Print Queue Manager','Website ke andar local print-job queue.','new'],
['offline','📴','Offline Workspace','Offline tasks aur PWA cache guidance.','new'],
['feedback','💬','User Feedback & Rating','Existing feedback form.','linked'],
['analytics','📈','Admin Analytics','Local usage dashboard; not global visitor analytics.','new']
];
const dirs={
news:[['CSC official','https://csc.gov.in/'],['PIB','https://pib.gov.in/'],['PIB Hindi','https://pib.gov.in/AllRel.aspx?lang=2'],['MyScheme','https://www.myscheme.gov.in/']],
jobs:[['National Career Service','https://www.ncs.gov.in/'],['UPSC','https://upsc.gov.in/'],['SSC','https://ssc.gov.in/'],['UPPSC','https://uppsc.up.nic.in/'],['UPSSSC','https://upsssc.gov.in/']],
scholarship:[['National Scholarship Portal','https://scholarships.gov.in/'],['UP Scholarship','https://scholarship.up.gov.in/'],['AICTE','https://www.aicte-india.org/']],
schemes:[['MyScheme','https://www.myscheme.gov.in/'],['UMANG','https://web.umang.gov.in/'],['PM-KISAN','https://pmkisan.gov.in/'],['Ayushman Bharat','https://beneficiary.nha.gov.in/'],['e-Shram','https://eshram.gov.in/']]
};
function init(){
 const anchor=$('#csc-services');if(!anchor||$('#csc-workspace'))return;
 const sec=document.createElement('section');sec.id='csc-workspace';sec.className='cws-section';
 sec.innerHTML='<div class="section-heading"><div><div class="section-kicker">ADARSH ENTERPRISES · CSC WORKSPACE</div><h2>CSC Business &amp; Productivity <span>Workspace.</span></h2><p class="cws-intro">20 connected modules. Existing features are linked, not duplicated.</p></div><span class="cws-count">20 MODULES</span></div><div class="cws-toolbar"><input id="cwsSearch" type="search" placeholder="Feature search karein..." aria-label="Search workspace"><span id="cwsCount">20 features</span></div><div class="cws-grid" id="cwsGrid">'+items.map((x,i)=>'<article class="cws-card"><div class="cws-icon">'+x[1]+'</div><div class="cws-copy"><h3>'+x[2]+'</h3><p>'+x[3]+'</p><small class="'+(x[4]==='linked'?'linked':'')+'">'+(x[4]==='linked'?'Existing tool · linked':'New workspace module')+'</small></div><button data-cws="'+x[0]+'">Open ↗</button></article>').join('')+'</div><p class="cws-privacy"><b>Privacy:</b> Local modules save data only in this browser/device. Vault files are encrypted before storage. Do not use personal-data features on shared computers. Official portal links are provided; verify latest notices and eligibility on those sites.</p>';
 anchor.insertAdjacentElement('afterend',sec);
 const modal=document.createElement('div');modal.id='cwsModal';modal.className='cws-modal';modal.hidden=true;modal.innerHTML='<section class="cws-dialog" role="dialog" aria-modal="true"><button class="cws-close" aria-label="Close">×</button><div class="section-kicker">CSC WORKSPACE</div><h2 id="cwsTitle"></h2><div id="cwsBody"></div><p id="cwsStatus" role="status"></p></section>';document.body.append(modal);
 $('#cwsSearch').oninput=()=>{let q=$('#cwsSearch').value.toLowerCase(),n=0;[...$('#cwsGrid').children].forEach((e,i)=>{e.hidden=!items[i].join(' ').toLowerCase().includes(q);if(!e.hidden)n++});$('#cwsCount').textContent=n+' features'};
 $('#cwsGrid').onclick=e=>{let b=e.target.closest('[data-cws]');if(b)open(b.dataset.cws)};
 modal.onclick=e=>{if(e.target===modal||e.target.closest('.cws-close'))close()};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)close()});
}
function show(title,html){$('#cwsTitle').textContent=title;$('#cwsBody').innerHTML=html;$('#cwsStatus').textContent='';$('#cwsModal').hidden=false;document.body.classList.add('cws-lock')}
function close(){$('#cwsModal').hidden=true;document.body.classList.remove('cws-lock')}
function msg(t,bad=false){$('#cwsStatus').textContent=t;$('#cwsStatus').classList.toggle('bad',bad)}
function form(id){const b=document.querySelector('[data-open="'+id+'"]');if(b){close();b.click()}else{close();document.querySelector('#tools')?.scrollIntoView({behavior:'smooth'})}}
function open(id){
 const links={checklist:'document-checklist',ocr:'ai-ocr-scanner',qr:'upi-qr-maker',stock:'stock-profit-calculator',profit:'stock-profit-calculator'};
 if(links[id])return form(links[id]);
 if(id==='help'){location.href='./tool-guides.html';return}
 if(id==='feedback'||id==='batch'){close();document.querySelector(id==='feedback'?'#feedback':'#converter')?.scrollIntoView({behavior:'smooth'});return}
 if(id==='analytics')return analytics();
 if(dirs[id]){show(({news:'CSC News Center',jobs:'Job & Vacancy Alert',scholarship:'Scholarship Finder',schemes:'Government Scheme Finder'})[id],'<p class="cws-note">Official source directory; live news scraping nahi. Last date, eligibility and notices official portal par verify karein.</p><div class="cws-links">'+dirs[id].map(x=>'<a target="_blank" rel="noopener noreferrer" href="'+x[1]+'">'+x[0]+' ↗</a>').join('')+'</div>');return}
 if(id==='vault')return vault();
 if(id==='autofill')return autofill();
 if(id==='billing')return billing();
 if(id==='ledger')return ledger();
 if(id==='crm')return crm();
 if(id==='print')return printQueue();
 if(id==='offline')return offline();
}
function autofill(){
 let p=get(K.profile,{}),fields=[['name','Full name'],['father','Father / guardian'],['dob','Date of birth'],['phone','Mobile'],['email','Email'],['address','Address'],['district','District'],['pin','PIN code']];
 show('Smart Form Autofill','<p class="cws-note">Details local browser mein save hongi. Cross-site forms ko automatically access nahi karta; copy karke official form mein paste karein.</p><form id="cwsProfile" class="cws-form"><div class="cws-fields">'+fields.map(x=>'<label>'+x[1]+'<input name="'+x[0]+'" value="'+esc(p[x[0]]||'')+'"></label>').join('')+'</div><button class="cws-primary">Save profile</button><button type="button" class="cws-secondary" id="cwsCopyAll">Copy all</button><button type="button" class="cws-secondary" id="cwsClear">Delete profile</button></form><div class="cws-copy">'+fields.map(x=>'<button type="button" data-copy="'+x[0]+'">Copy '+x[1]+'</button>').join('')+'</div>');
 $('#cwsProfile').onsubmit=e=>{e.preventDefault();put(K.profile,Object.fromEntries(new FormData(e.target)));msg('Profile is device par save ho gaya.')};
 $('#cwsCopyAll').onclick=()=>copy(Object.entries(get(K.profile,{})).map(x=>x.join(': ')).join('\n'));
 $('#cwsClear').onclick=()=>{localStorage.removeItem(K.profile);autofill();msg('Profile deleted.')};
 $('#cwsBody').onclick=e=>{let b=e.target.closest('[data-copy]');if(b)copy(get(K.profile,{})[b.dataset.copy]||'')};
}
async function copy(t){try{await navigator.clipboard.writeText(t);msg('Copied to clipboard.')}catch{msg('Clipboard permission nahi mili.',true)}}
function billing(){
 show('Smart Billing System','<p class="cws-note">Self-prepared shop receipt only; this is not an official CSC receipt or GST-compliant tax invoice.</p><form id="cwsBill" class="cws-form"><div class="cws-fields"><label>Shop<input name="shop" value="Adarsh Enterprises" required></label><label>Customer<input name="customer" required></label><label>Mobile<input name="phone"></label><label>Receipt no.<input name="no" value="AE-'+Date.now().toString().slice(-6)+'" required></label><label>Service / item<input name="item" required></label><label>Quantity<input name="qty" type="number" min="1" value="1" required></label><label>Rate ₹<input name="rate" type="number" min="0" step=".01" required></label><label>Discount ₹<input name="discount" type="number" min="0" step=".01" value="0"></label></div><button class="cws-primary">Create receipt</button></form><div id="cwsReceipt"></div><h3>Recent receipts</h3><div class="cws-list">'+get(K.bill,[]).slice(0,8).map(x=>'<div>'+esc(x.no)+' · '+esc(x.customer)+' <b>'+rs(x.total)+'</b></div>').join('')+'</div>');
 $('#cwsBill').onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target)),q=+d.qty,r=+d.rate,disc=+d.discount;if(q<1||r<0||disc<0||disc>q*r)return msg('Amount check karein.',true);let b={...d,total:q*r-disc,date:new Date().toLocaleString('en-IN')},a=get(K.bill,[]);a.unshift(b);if(!put(K.bill,a.slice(0,100)))return msg('Storage full.',true);$('#cwsReceipt').innerHTML='<div class="cws-receipt" id="cwsPrintable"><h3>'+esc(d.shop)+'</h3><p>Receipt '+esc(d.no)+' · '+esc(b.date)+'</p><p>Customer: '+esc(d.customer)+'</p><hr>'+esc(d.item)+' × '+q+'<p>Subtotal: '+rs(q*r)+'</p><p>Discount: '+rs(disc)+'</p><h2>Total: '+rs(b.total)+'</h2><small>Self-prepared receipt; not official CSC/GST invoice.</small></div><button class="cws-primary" id="cwsPrintBill" type="button">Print receipt</button>';$('#cwsPrintBill').onclick=()=>printHtml($('#cwsPrintable').outerHTML);msg('Receipt saved locally.')};
}
function ledger(){
 let a=get(K.ledger,[]),inc=a.filter(x=>x.type==='Income').reduce((s,x)=>s+x.amount,0),out=a.filter(x=>x.type==='Expense').reduce((s,x)=>s+x.amount,0);
 show('Income & Expense Tracker','<div class="cws-stats"><div>Income <b>'+rs(inc)+'</b></div><div>Expense <b>'+rs(out)+'</b></div><div>Balance <b>'+rs(inc-out)+'</b></div></div><form id="cwsLedger" class="cws-form"><div class="cws-fields"><label>Type<select name="type"><option>Income</option><option>Expense</option></select></label><label>Amount ₹<input name="amount" type="number" min=".01" step=".01" required></label><label>Description<input name="note" required maxlength="100"></label><label>Date<input name="date" type="date" value="'+new Date().toISOString().slice(0,10)+'"></label></div><button class="cws-primary">Add entry</button><button type="button" class="cws-secondary" id="cwsLedgerExport">Export CSV</button></form><div class="cws-list">'+a.slice(0,30).map(x=>'<div>'+esc(x.date)+' · '+esc(x.note)+' <b>'+rs(x.amount)+'</b></div>').join('')+'</div>');
 $('#cwsLedger').onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target)),n=+d.amount;if(n<=0)return msg('Valid amount enter karein.',true);a=get(K.ledger,[]);a.unshift({...d,amount:n});if(!put(K.ledger,a.slice(0,1000)))return msg('Storage full.',true);ledger();msg('Entry saved.')};
 $('#cwsLedgerExport').onclick=()=>csv('date,type,note,amount\n'+get(K.ledger,[]).map(x=>[x.date,x.type,'"'+x.note.replace(/"/g,'""')+'"',x.amount].join(',')).join('\n'),'income-expenses.csv');
}
function crm(){
 let a=get(K.crm,[]);
 show('Customer CRM','<p class="cws-note">Contacts are stored only on this device. Obtain customer consent before contacting them.</p><form id="cwsCrm" class="cws-form"><div class="cws-fields"><label>Name<input name="name" required maxlength="80"></label><label>Mobile<input name="phone" required maxlength="15"></label><label>Service<input name="service"></label><label>Follow-up<input name="date" type="date"></label></div><label>Notes<textarea name="notes" maxlength="300"></textarea></label><button class="cws-primary">Save customer</button><button type="button" class="cws-secondary" id="cwsCrmExport">Export CSV</button></form><div class="cws-list">'+a.map((x,i)=>'<div><span>'+esc(x.name)+' · '+esc(x.phone)+'<small>'+esc(x.service||'')+'</small></span><button data-del-crm="'+i+'" type="button">Delete</button></div>').join('')+'</div>');
 $('#cwsCrm').onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target));a=get(K.crm,[]);a.unshift(d);put(K.crm,a.slice(0,500));crm();msg('Customer saved locally.')};
 $('#cwsBody').onclick=e=>{let b=e.target.closest('[data-del-crm]');if(b){a=get(K.crm,[]);a.splice(+b.dataset.delCrm,1);put(K.crm,a);crm()}};
 $('#cwsCrmExport').onclick=()=>csv('name,phone,service,date,notes\n'+get(K.crm,[]).map(x=>[x.name,x.phone,x.service,x.date,x.notes].map(v=>'"'+String(v||'').replace(/"/g,'""')+'"').join(',')).join('\n'),'customers.csv');
}
function printQueue(){
 let a=get(K.queue,[]);
 show('Print Queue Manager','<p class="cws-note">This is a website-local queue. It cannot inspect or control the Windows printer queue.</p><form id="cwsQueue" class="cws-form"><label>Job title<input name="title" required></label><label>Text content<textarea name="body" rows="4" required></textarea></label><button class="cws-primary">Add to queue</button></form><div class="cws-list">'+a.map((x,i)=>'<div><span>'+esc(x.title)+'</span><span><button data-print="'+i+'">Print</button> <button data-qdel="'+i+'">Remove</button></span></div>').join('')+'</div>');
 $('#cwsQueue').onsubmit=e=>{e.preventDefault();a=get(K.queue,[]);a.push({...Object.fromEntries(new FormData(e.target)),date:new Date().toLocaleString()});put(K.queue,a.slice(-50));printQueue();msg('Print job queued.')};
 $('#cwsBody').onclick=e=>{let p=e.target.closest('[data-print]'),d=e.target.closest('[data-qdel]');if(p){let x=get(K.queue,[])[+p.dataset.print];printHtml('<h2>'+esc(x.title)+'</h2><pre>'+esc(x.body)+'</pre>')}if(d){a=get(K.queue,[]);a.splice(+d.dataset.qdel,1);put(K.queue,a);printQueue()}};
}
function offline(){
 let a=get(K.tasks,[]);
 show('Offline Workspace','<p class="cws-note">PWA shell cache is enabled on this website. Open the website online once, then test with airplane mode. Local tasks remain on this device.</p><b>'+(navigator.onLine?'Online':'Offline')+'</b><form id="cwsTask" class="cws-form"><label>Task / reminder<input name="task" required maxlength="180"></label><button class="cws-primary">Save offline task</button></form><div class="cws-list">'+a.map((x,i)=>'<div>'+esc(x.task)+' <button data-taskdone="'+i+'">Done</button></div>').join('')+'</div>');
 $('#cwsTask').onsubmit=e=>{e.preventDefault();a=get(K.tasks,[]);a.unshift({task:new FormData(e.target).get('task'),date:Date.now()});put(K.tasks,a.slice(0,100));offline();msg('Task saved locally.')};
 $('#cwsBody').onclick=e=>{let b=e.target.closest('[data-taskdone]');if(b){a=get(K.tasks,[]);a.splice(+b.dataset.taskdone,1);put(K.tasks,a);offline()}};
}
function vaultDB(){return new Promise((ok,no)=>{let r=indexedDB.open('ae-csc-encrypted-vault',1);r.onupgradeneeded=()=>r.result.createObjectStore('files',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function derive(pass,salt){let base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:250000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
function vault(){
 show('Encrypted Document Vault','<p class="cws-note"><b>Local-only encryption:</b> AES-GCM + PBKDF2. Passphrase is not stored; forgotten passphrase cannot be recovered. Not a cloud backup. Maximum 8 MB per file.</p><form id="cwsVault" class="cws-form"><label>Choose document<input name="file" type="file" required></label><label>Vault passphrase (10+ characters)<input name="pass" type="password" minlength="10" required></label><button class="cws-primary">Encrypt &amp; save</button></form><div id="cwsVaultList">Loading…</div>');
 const list=async()=>{let db=await vaultDB(),tx=db.transaction('files'),r=tx.objectStore('files').getAll();r.onsuccess=()=>{let fs=r.result;$('#cwsVaultList').innerHTML=fs.map(f=>'<div class="cws-row"><span>'+esc(f.name)+' <small>'+Math.round(f.size/1024)+' KB</small></span><button data-vdown="'+f.id+'">Decrypt</button><button data-vdel="'+f.id+'">Delete</button></div>').join('')||'No files saved.';$('#cwsVaultList').onclick=async e=>{let d=e.target.closest('[data-vdel]'),b=e.target.closest('[data-vdown]');if(d&&confirm('Delete encrypted file?')){let dbase=await vaultDB(),tx2=dbase.transaction('files','readwrite');tx2.objectStore('files').delete(d.dataset.vdel);tx2.oncomplete=()=>{dbase.close();list()}}if(b){let pass=prompt('Enter vault passphrase');if(pass===null)return;try{let f=fs.find(x=>x.id===b.dataset.vdown),key=await derive(pass,new Uint8Array(f.salt)),data=await crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(f.iv)},key,f.data);download(new Blob([data],{type:f.type}),f.name);msg('Decrypted file downloaded.')}catch{msg('Incorrect passphrase or damaged file.',true)}}};db.close()};};
 list();
 $('#cwsVault').onsubmit=async e=>{e.preventDefault();let f=e.target.file.files[0],p=e.target.pass.value;if(!f||p.length<10)return msg('File and 10+ character passphrase required.',true);if(f.size>8*1024*1024)return msg('File size limit 8 MB.',true);try{let salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),key=await derive(p,salt),data=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,await f.arrayBuffer()),db=await vaultDB(),tx=db.transaction('files','readwrite');tx.objectStore('files').put({id:crypto.randomUUID(),name:f.name,type:f.type,size:f.size,salt:[...salt],iv:[...iv],data});tx.oncomplete=()=>{db.close();e.target.reset();msg('Encrypted file saved in this browser.');list()};}catch(err){msg('Vault error: '+err.message,true)}};
}
function analytics(){
 let bill=get(K.bill,[]),ledger=get(K.ledger,[]),crm=get(K.crm,[]),tasks=get(K.tasks,[]);
 show('Admin Analytics · This device','<p class="cws-note">Privacy-first local report: yeh sirf is browser/device par saved CSC Workspace records count karta hai. Yeh website-wide visitor analytics ya doosre users ka data nahi hai.</p><div class="cws-stats"><div>Receipts <b>'+bill.length+'</b></div><div>Ledger entries <b>'+ledger.length+'</b></div><div>Customer records <b>'+crm.length+'</b></div><div>Pending tasks <b>'+tasks.length+'</b></div></div><button class="cws-secondary" id="cwsBackup">Download local data summary</button>');
 $('#cwsBackup').onclick=()=>download(new Blob([JSON.stringify({exportedAt:new Date().toISOString(),receipts:bill,ledger,customers:crm,tasks},null,2)],{type:'application/json'}),'csc-workspace-summary.json');
}
function printHtml(html){let w=window.open('','_blank');if(!w)return msg('Popup blocked. Allow popups to print.',true);w.document.write('<!doctype html><meta charset="utf-8"><title>Print</title><style>body{font:16px Arial;padding:25px;color:#111}pre{white-space:pre-wrap}@page{margin:15mm}</style>'+html);w.document.close();w.focus();w.print()}
function download(blob,name){let u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),2500)}
function csv(t,n){download(new Blob([t],{type:'text/csv;charset=utf-8'}),n)}
init();
})();