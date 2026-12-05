(function(){
'use strict';
const groups=[
{category:'Shop & Inventory',emoji:'🏪',tools:[
['stock-profit-calculator','Stock & Profit Calculator','Purchase cost, selling price aur stock se profit calculate karein.'],
['low-stock-planner','Low Stock Planner','Minimum stock level aur reorder quantity calculate karein.']]},
{category:'Web Developer',emoji:'💻',tools:[
['html-entity-encoder','HTML Entity Encoder','HTML special characters ko safe entities mein encode/decode karein.'],
['css-gradient-builder','CSS Gradient Builder','Linear gradient create karke CSS code copy karein.']]},
{category:'Data Management',emoji:'🗃️',tools:[
['duplicate-line-finder','Duplicate Line Finder','Text ya list mein duplicate entries find karein.'],
['csv-delimiter-converter','CSV Delimiter Converter','CSV separator comma, semicolon ya tab mein convert karein.']]},
{category:'QR & Barcode Studio',emoji:'▦',tools:[
['upi-qr-maker','UPI Payment QR Maker','UPI ID aur payment details se QR code banayein.'],
['wifi-qr-maker','Wi-Fi QR Maker','Wi-Fi network ke liye connectable QR code banayein.']]},
{category:'Business Communication',emoji:'💬',tools:[
['whatsapp-chat-link','WhatsApp Chat Link Maker','Number aur prefilled message se chat link banayein.'],
['email-signature-maker','Email Signature Maker','Professional email signature taiyar karein.']]},
{category:'Document Security',emoji:'🔐',tools:[
['sha256-checksum','SHA-256 Checksum','Text ya selected file ka SHA-256 hash banayein.'],
['image-metadata-cleaner','Image Metadata Cleaner','Image ko re-export karke common metadata strip karein.']]},
{category:'Accessibility',emoji:'♿',tools:[
['text-to-speech','Text to Speech','Browser voice se text sunen.'],
['reading-time-estimator','Reading Time Estimator','Text ki estimated reading duration calculate karein.']]},
{category:'Internet & Network',emoji:'🌐',tools:[
['public-ip-checker','Public IP Checker','Internet connection ka public IP address check karein.'],
['password-strength-checker','Password Strength Checker','Password ki length aur character diversity locally check karein.']]}
];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const definitions=[];
groups.forEach(g=>g.tools.forEach((x,i)=>{
 const id=x[0];if(!tools.some(t=>t.id===id))tools.push({id,name:x[1],desc:x[2],category:g.category,icon:icons.text,color:['blue','purple','green','teal'][i%4],popular:false});
 definitions.push({id,name:x[1],desc:x[2],category:g.category});
}));
const nav=document.getElementById('categories');
const categoryIcon={'Shop & Inventory':'🏪','Web Developer':'💻','Data Management':'🗃️','QR & Barcode Studio':'▦','Business Communication':'💬','Document Security':'🔐','Accessibility':'♿','Internet & Network':'🌐'};
groups.forEach((g,i)=>{
 if(nav.querySelector('[data-category="'+g.category+'"]'))return;
 const b=document.createElement('button');b.type='button';b.className='category-chip extra-category-chip';b.dataset.category=g.category;b.setAttribute('aria-pressed','false');
 b.innerHTML='<span class="category-emoji" aria-hidden="true">'+categoryIcon[g.category]+'</span><span>'+esc(g.category)+'</span><span class="chip-count">'+g.tools.length+'</span>';
 nav.appendChild(b);
});
const originalForm=getToolForm;
getToolForm=function(id){
 const has=definitions.find(x=>x.id===id);if(!has)return originalForm(id);
 const wrap=(fields,button='Generate')=>'<form class="tool-form" data-extra-tool="'+id+'"><p class="privacy-note">Is tool mein data aapke browser mein process hota hai; sensitive information public computer par save na karein.</p>'+fields+'<button class="primary-action" type="submit">'+button+'</button></form>';
 const field=(label,name,type='text',extra='')=>'<div class="field"><label>'+label+'</label><input name="'+name+'" type="'+type+'" '+extra+'></div>';
 const area=(label,name)=>'<div class="field"><label>'+label+'</label><textarea name="'+name+'" rows="6" required></textarea></div>';
 switch(id){
 case 'stock-profit-calculator':return wrap(field('Product / Item','item')+field('Purchase price per unit (₹)','cost','number','min="0" step="0.01" required')+field('Selling price per unit (₹)','sell','number','min="0" step="0.01" required')+field('Quantity sold','qty','number','min="1" step="1" required'));
 case 'low-stock-planner':return wrap(field('Product name','item')+field('Current stock','current','number','min="0" required')+field('Minimum stock level','minimum','number','min="0" required')+field('Supplier lead-time demand / buffer','buffer','number','min="0" value="0" required'));
 case 'html-entity-encoder':return wrap(area('Text / HTML input','text')+'<div class="field"><label>Action</label><select name="mode"><option value="encode">Encode special characters</option><option value="decode">Decode HTML entities</option></select></div>','Convert');
 case 'css-gradient-builder':return wrap(field('Start color','start','color','value="#b1163e"')+field('End color','end','color','value="#725ce8"')+field('Angle (degrees)','angle','number','min="0" max="360" value="135"'),'Build gradient');
 case 'duplicate-line-finder':return wrap(area('Paste list (one entry per line)','text')+'<div class="field"><label><input type="checkbox" name="ignorecase" checked> Ignore letter case</label></div>','Find duplicates');
 case 'csv-delimiter-converter':return wrap(area('CSV text','text')+'<div class="form-row"><div class="field"><label>Current separator</label><select name="from"><option value=",">Comma</option><option value=";">Semicolon</option><option value="\\t">Tab</option></select></div><div class="field"><label>New separator</label><select name="to"><option value=";">Semicolon</option><option value=",">Comma</option><option value="\\t">Tab</option></select></div></div>','Convert CSV');
 case 'upi-qr-maker':return wrap(field('UPI ID','upi','text','placeholder="name@bank" required')+field('Payee name','name','text','required')+field('Amount (optional ₹)','amount','number','min="1" step="0.01"')+field('Payment note (optional)','note'),'Generate UPI QR');
 case 'wifi-qr-maker':return wrap(field('Wi-Fi network name (SSID)','ssid','text','required')+field('Password','password','text')+'<div class="field"><label>Security</label><select name="security"><option value="WPA">WPA/WPA2</option><option value="WEP">WEP</option><option value="nopass">No password</option></select></div>','Generate Wi-Fi QR');
 case 'whatsapp-chat-link':return wrap(field('Mobile number with country code','phone','tel','placeholder="919876543210" required')+area('Message (optional)','message'),'Create chat link');
 case 'email-signature-maker':return wrap(field('Full name','name','text','required')+field('Role / designation','role')+field('Business / company','company')+field('Email','email','email')+field('Phone','phone','tel')+field('Website','website','url'),'Create signature');
 case 'sha256-checksum':return wrap(area('Text to hash (or choose a file below)','text')+'<div class="field"><label>Or select a file</label><input name="file" type="file"></div>','Generate SHA-256');
 case 'image-metadata-cleaner':return wrap('<div class="field"><label>Image (JPG, PNG, WebP)</label><input name="file" type="file" accept="image/jpeg,image/png,image/webp" required></div>','Clean & download image');
 case 'text-to-speech':return wrap(area('Text to read aloud','text')+'<div class="field"><label>Voice</label><select name="voice" id="extraSpeechVoice"><option value="">Default voice</option></select></div><div class="field"><label>Speed</label><input name="rate" type="range" min="0.7" max="1.4" step="0.1" value="1"></div>','Speak text');
 case 'reading-time-estimator':return wrap(area('Paste your text','text')+field('Reading speed (words per minute)','wpm','number','min="50" max="1000" value="200" required'),'Estimate reading time');
 case 'public-ip-checker':return wrap('<p>Public IP lookup ke liye ipify service se request bheji jayegi.</p>','Check public IP');
 case 'password-strength-checker':return wrap(field('Password to evaluate','password','password','autocomplete="new-password" required')+'<p class="tool-hint">Password server par upload nahi hoga. Is page par type karne ke baad use kisi ke saath share na karein.</p>','Check strength');
 default:return originalForm(id);
 }
};
const show=(title,html)=>{modalResult.innerHTML='<div class="extra-tool-result"><h3>'+esc(title)+'</h3>'+html+'</div>';modalResult.hidden=false;};
const download=(blob,name)=>{const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);};
document.addEventListener('submit',async ev=>{
 const f=ev.target.closest('.tool-form[data-extra-tool]');if(!f)return;
 ev.preventDefault();ev.stopImmediatePropagation();const id=f.dataset.extraTool,d=new FormData(f),v=k=>String(d.get(k)||'').trim();
 try{
 if(id==='stock-profit-calculator'){const cost=+v('cost'),sell=+v('sell'),qty=+v('qty'),profit=(sell-cost)*qty;if(![cost,sell,qty].every(Number.isFinite)||qty<=0)throw Error('Valid amounts enter karein.');show('Stock & Profit Result','<p>Item: '+esc(v('item'))+'</p><p>Total purchase cost: ₹'+(cost*qty).toFixed(2)+'</p><p>Total sales: ₹'+(sell*qty).toFixed(2)+'</p><h3>Gross '+(profit>=0?'profit':'loss')+': ₹'+Math.abs(profit).toFixed(2)+'</h3><small>Rent, tax aur other overheads included nahi hain.</small>');return;}
 if(id==='low-stock-planner'){const c=+v('current'),m=+v('minimum'),b=+v('buffer');if(![c,m,b].every(Number.isFinite))throw Error('Valid stock values enter karein.');const reorder=Math.max(0,m+b-c);show('Reorder recommendation','<p>'+esc(v('item'))+'</p><h3>'+(reorder>0?'Order at least '+reorder+' units':'Stock is above your reorder threshold')+'</h3>');return;}
 if(id==='html-entity-encoder'){let t=v('text');if(v('mode')==='encode')t=t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');else{const el=document.createElement('textarea');el.innerHTML=t;t=el.value;}show('Converted text','<textarea rows="8" readonly>'+esc(t)+'</textarea><button class="primary-action" type="button" data-extra-copy>Copy result</button>');modalResult.dataset.copyText=t;return;}
 if(id==='css-gradient-builder'){const css='background: linear-gradient('+v('angle')+'deg, '+v('start')+', '+v('end')+');';show('CSS Gradient','<div style="height:110px;border-radius:12px;background:linear-gradient('+Number(v('angle'))+'deg,'+v('start')+','+v('end')+')"></div><pre>'+esc(css)+'</pre><button class="primary-action" type="button" data-extra-copy>Copy CSS</button>');modalResult.dataset.copyText=css;return;}
 if(id==='duplicate-line-finder'){const lines=v('text').split(/\r?\n/).map(x=>x.trim()).filter(Boolean),seen=new Set(),dups=[];lines.forEach(x=>{const k=d.has('ignorecase')?x.toLocaleLowerCase():x;if(seen.has(k)&&!dups.includes(x))dups.push(x);seen.add(k);});show('Duplicate entries',dups.length?'<p>'+dups.length+' duplicate values found:</p><pre>'+esc(dups.join('\n'))+'</pre>':'<p>No duplicates found.</p>');return;}
 if(id==='csv-delimiter-converter'){const from=v('from'),to=v('to');const out=v('text').split(/\r?\n/).map(line=>line.split(from).join(to)).join('\r\n');download(new Blob(['\ufeff'+out],{type:'text/csv;charset=utf-8'}),'converted.csv');show('CSV converted','<p>Download started. This simple separator converter does not parse quoted delimiters inside cells.</p>');return;}
 if(id==='upi-qr-maker'||id==='wifi-qr-maker'){if(typeof window.QRCode!=='function')throw Error('QR library available nahi hai. Internet connection check karein.');let data;if(id==='upi-qr-maker'){if(!/^[\w.\-]{2,256}@[A-Za-z]{2,64}$/.test(v('upi')))throw Error('Valid UPI ID enter karein.');const p=new URLSearchParams({pa:v('upi'),pn:v('name')});if(v('amount'))p.set('am',v('amount'));if(v('note'))p.set('tn',v('note'));p.set('cu','INR');data='upi://pay?'+p.toString();}else{const security=v('security'),escWifi=s=>s.replace(/([\\;,:"])/g,'\\$1');data='WIFI:T:'+security+';S:'+escWifi(v('ssid'))+';P:'+escWifi(v('password'))+';H:false;;';}show('QR Code','<div id="extraQrCanvas" style="display:grid;place-items:center;background:#fff;padding:18px;border-radius:12px;min-height:230px"></div><p>'+esc(id==='upi-qr-maker'?'Scan using a UPI app. Verify payee before payment.':'Scan using a compatible Wi-Fi camera / device.')+'</p><button class="primary-action" type="button" data-extra-qr-download>Download QR</button>');const holder=document.getElementById('extraQrCanvas');new QRCode(holder,{text:data,width:220,height:220,colorDark:'#111827',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});modalResult.dataset.qrText=data;return;}
 if(id==='whatsapp-chat-link'){const phone=v('phone').replace(/\D/g,'');if(phone.length<10||phone.length>15)throw Error('Country code ke saath 10–15 digit number enter karein.');const url='https://wa.me/'+phone+(v('message')?'?text='+encodeURIComponent(v('message')):'');show('WhatsApp chat link','<p><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(url)+'</a></p><button class="primary-action" type="button" data-extra-copy>Copy link</button>');modalResult.dataset.copyText=url;return;}
 if(id==='email-signature-maker'){const sig=[v('name'),v('role'),v('company'),v('email'),v('phone'),v('website')].filter(Boolean).join('\n');show('Email signature','<pre>'+esc(sig)+'</pre><button class="primary-action" type="button" data-extra-copy>Copy signature</button>');modalResult.dataset.copyText=sig;return;}
 if(id==='sha256-checksum'){let buf;if(f.elements.file.files[0])buf=await f.elements.file.files[0].arrayBuffer();else buf=new TextEncoder().encode(v('text'));if(!f.elements.file.files[0]&&!v('text'))throw Error('Text ya file select karein.');const hash=await crypto.subtle.digest('SHA-256',buf);const hex=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');show('SHA-256 checksum','<pre style="overflow-wrap:anywhere">'+hex+'</pre><button class="primary-action" type="button" data-extra-copy>Copy hash</button>');modalResult.dataset.copyText=hex;return;}
 if(id==='image-metadata-cleaner'){const file=f.elements.file.files[0],url=URL.createObjectURL(file),im=new Image();await new Promise((ok,no)=>{im.onload=ok;im.onerror=no;im.src=url;});const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);const mime=file.type==='image/jpeg'?'image/jpeg':'image/png';const blob=await new Promise(ok=>c.toBlob(ok,mime,.94));download(blob,'metadata-cleaned.'+(mime==='image/jpeg'?'jpg':'png'));URL.revokeObjectURL(url);show('Image re-exported','<p>Image ko browser canvas se re-export kiya. Common EXIF metadata is output mein preserve nahi hota; original file unchanged hai.</p>');return;}
 if(id==='text-to-speech'){if(!('speechSynthesis'in window))throw Error('Browser speech synthesis support nahi karta.');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(v('text'));const voices=speechSynthesis.getVoices(),voice=voices.find(x=>x.name===v('voice'));if(voice)u.voice=voice;u.rate=+v('rate')||1;speechSynthesis.speak(u);show('Text to Speech','<p>Browser voice playback shuru ho gaya. Speech controls browser/device ke through hain.</p><button class="primary-action" type="button" data-extra-speech-stop>Stop speech</button>');return;}
 if(id==='reading-time-estimator'){const words=v('text').trim().split(/\s+/).filter(Boolean).length,wpm=Math.max(50,+v('wpm')||200),mins=words/wpm;show('Reading time','<h3>'+words.toLocaleString()+' words</h3><p>Estimated reading time: <b>'+Math.max(1,Math.ceil(mins))+' minute(s)</b></p>');return;}
 if(id==='public-ip-checker'){show('Checking public IP','<p>ipify se request ki ja rahi hai...</p>');const r=await fetch('https://api.ipify.org?format=json');if(!r.ok)throw Error('IP lookup service response nahi mila.');const j=await r.json();show('Public IP address','<h3>'+esc(j.ip)+'</h3><p>IP lookup provider: api.ipify.org</p>');return;}
 if(id==='password-strength-checker'){const p=v('password');let score=0;if(p.length>=8)score++;if(p.length>=12)score++;if(/[a-z]/.test(p)&&/[A-Z]/.test(p))score++;if(/\d/.test(p))score++;if(/[^A-Za-z0-9]/.test(p))score++;const label=['Very weak','Weak','Fair','Good','Strong','Very strong'][score];show('Password strength','<h3>'+label+'</h3><p>Length: '+p.length+' characters · '+score+'/5 checks passed</p><small>Local heuristic only; does not check known breached passwords or guarantee security. Do not reuse a password entered on a shared computer.</small>');f.reset();return;}
 }catch(err){show('Tool could not complete','<p>'+esc(err.message||'Please try again.')+'</p>');}
},true);
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-extra-copy],[data-extra-qr-download],[data-extra-speech-stop]');if(!b)return;
 if(b.hasAttribute('data-extra-copy'))navigator.clipboard?.writeText(modalResult.dataset.copyText||'').then(()=>b.textContent='Copied').catch(()=>{});
 if(b.hasAttribute('data-extra-qr-download')){const img=document.querySelector('#extraQrCanvas img');const canvas=document.querySelector('#extraQrCanvas canvas');const src=img?.src||(canvas?.toDataURL());if(src){const a=document.createElement('a');a.href=src;a.download='csc-toolkit-qr.png';a.click();}}
 if(b.hasAttribute('data-extra-speech-stop'))speechSynthesis.cancel();
});
function populateVoices(){const s=document.getElementById('extraSpeechVoice');if(!s)return;const current=s.value;s.innerHTML='<option value="">Default voice</option>'+speechSynthesis.getVoices().map(v=>'<option value="'+esc(v.name)+'">'+esc(v.name+' ('+v.lang+')')+'</option>').join('');s.value=current;}
if('speechSynthesis'in window){speechSynthesis.onvoiceschanged=populateVoices;document.addEventListener('click',e=>{if(e.target.closest('[data-open="text-to-speech"]'))setTimeout(populateVoices,0);});}
const count=document.getElementById('toolCount');if(count)count.textContent=String(tools.length).padStart(2,'0');
renderTools();
})();