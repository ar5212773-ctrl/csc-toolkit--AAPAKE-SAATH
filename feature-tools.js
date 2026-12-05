(function(){
var add=[
{id:'resume-maker',name:'Professional Resume / CV Maker',desc:'ATS-friendly Indian resume banayein aur A4 PDF print karein.',category:'Document makers',icon:icons.word,color:'blue'},
{id:'png-to-jpg',name:'PNG to JPG',desc:'PNG image ko JPG mein convert karein.',category:'Converter',icon:icons.image,color:'blue',converter:true},
{id:'jpg-to-png',name:'JPG to PNG',desc:'JPG image ko PNG mein badlein.',category:'Converter',icon:icons.image,color:'purple',converter:true},
{id:'webp-to-jpg',name:'WebP to JPG',desc:'WebP image ko JPG mein badlein.',category:'Converter',icon:icons.image,color:'orange',converter:true},
{id:'png-to-webp',name:'PNG to WebP',desc:'PNG image ko WebP mein badlein.',category:'Converter',icon:icons.image,color:'teal',converter:true}
];add.forEach(function(t){if(!tools.some(function(x){return x.id===t.id;}))tools.push(t);});
var bio=moreTools.find(function(t){return t.id==='biodata-maker';});if(bio){bio.name='Professional Marriage Biodata Maker';bio.desc='Personal, education aur family details ke saath marriage biodata banayein.';bio.emoji='💍';}
var old=getToolForm;getToolForm=function(id){
if(id==='resume-maker')return '<form class="tool-form" data-extra="resume"><p class="privacy-note">Details isi browser mein process hoti hain. Print / Save PDF se A4 PDF save karein.</p><div class="field"><label>Full name</label><input name="name" maxlength="100" required></div><div class="field"><label>Professional title / objective</label><input name="headline" maxlength="140"></div><div class="form-row"><div class="field"><label>Email</label><input name="email" type="email"></div><div class="field"><label>Mobile</label><input name="phone" type="tel" required></div></div><div class="field"><label>City / State</label><input name="location"></div><div class="field"><label>Professional summary</label><textarea name="summary" rows="3"></textarea></div><div class="field"><label>Skills (comma or line separated)</label><textarea name="skills" rows="3" required></textarea></div><div class="field"><label>Education (qualification, institute, year, marks)</label><textarea name="education" rows="4" required></textarea></div><div class="field"><label>Work experience / internship</label><textarea name="experience" rows="4"></textarea></div><div class="field"><label>Languages</label><input name="languages"></div><button class="primary-action" type="submit">Create professional resume</button></form>';
if(id==='biodata-maker')return '<form class="tool-form" data-extra="biodata"><p class="privacy-note">Personal details browser mein process hoti hain. Share only with trusted recipients.</p><div class="field"><label>Full name</label><input name="name" required></div><div class="form-row"><div class="field"><label>Date of birth</label><input name="birth" type="date"></div><div class="field"><label>Height</label><input name="height"></div></div><div class="form-row"><div class="field"><label>Religion / community (optional)</label><input name="religion"></div><div class="field"><label>City / State</label><input name="location"></div></div><div class="form-row"><div class="field"><label>Education</label><input name="education"></div><div class="field"><label>Occupation</label><input name="occupation"></div></div><div class="field"><label>Family details / about</label><textarea name="family" rows="4"></textarea></div><div class="field"><label>Contact details</label><input name="contact" required></div><button class="primary-action" type="submit">Create marriage biodata</button></form>';
var f={'png-to-jpg':['image/png','PNG','image/jpeg','JPG'],'jpg-to-png':['image/jpeg','JPG/JPEG','image/png','PNG'],'webp-to-jpg':['image/webp','WebP','image/jpeg','JPG'],'png-to-webp':['image/png','PNG','image/webp','WebP']}[id];
if(f)return '<form class="tool-form" data-extra="convert" data-target="'+f[2]+'"><p class="privacy-note">Image browser mein convert hoti hai; server par upload nahi hoti.</p><div class="upload-area"><p>'+f[1]+' image choose karein (25 MB tak).</p><input name="image" type="file" accept="'+f[0]+'" required></div><div class="field"><label>Output quality</label><input name="quality" type="range" min="40" max="100" value="92"></div><button class="primary-action" type="submit">Convert to '+f[3]+'</button></form>';
return old(id);};
function esc(v){return String(v||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function output(title,inner,plain,bioStyle){var html='<!doctype html><html><head><meta charset="utf-8"><title>'+esc(title)+'</title><style>body{font:14px/1.6 Arial;color:#1d2940;padding:22px}main{max-width:760px;margin:auto}h1{color:#173b63;font-size:28px}h2{font-size:13px;color:#234a78;border-bottom:1px solid #ccd5e2;padding-bottom:5px;margin-top:20px}p{white-space:pre-wrap}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:8px;border-bottom:1px solid #eee}th{width:38%}.head{border-bottom:3px solid #234a78;padding-bottom:14px}.bio{background:#fffaf3;border:1px solid #e6d6bd;padding:25px}.bio .head{text-align:center;border-color:#b68b52}@page{size:A4;margin:16mm}@media print{body{padding:0}}</style></head><body>'+inner+'</body></html>';modalResult.innerHTML='<strong>'+esc(title)+'</strong><div style="background:white;padding:16px;border:1px solid #ddd;margin:12px 0">'+inner+'</div><div class="action-row"><button class="secondary-action" data-xdownload type="button">Download HTML</button><button class="primary-action" data-xprint type="button">Print / Save PDF</button><button class="secondary-action" data-xcopy type="button">Copy text</button></div>';modalResult.hidden=false;modalResult.dataset.xdoc=html;modalResult.dataset.xtext=plain;}
document.addEventListener('submit',async function(e){var form=e.target.closest('.tool-form[data-extra]');if(!form)return;e.preventDefault();e.stopImmediatePropagation();var d=new FormData(form),v=function(k){return String(d.get(k)||'').trim();};try{
if(form.dataset.extra==='resume'){var name=v('name'),email=v('email'),phone=v('phone'),loc=v('location'),headline=v('headline'),summary=v('summary'),skills=v('skills'),edu=v('education'),exp=v('experience'),langs=v('languages');var list=skills.split(/[,\n]/).map(function(x){return x.trim();}).filter(Boolean).map(function(x){return '<li>'+esc(x)+'</li>';}).join('');var sec=function(t,b){return b?'<section><h2>'+t+'</h2>'+b+'</section>':'';};var inner='<main><header class="head"><h1>'+esc(name)+'</h1><b>'+esc(headline)+'</b><p>'+[email,phone,loc].filter(Boolean).map(esc).join(' · ')+'</p></header>'+sec('PROFILE',summary?'<p>'+esc(summary)+'</p>':'')+sec('KEY SKILLS',list?'<ul>'+list+'</ul>':'')+sec('EDUCATION',edu?'<p>'+esc(edu)+'</p>':'')+sec('EXPERIENCE',exp?'<p>'+esc(exp)+'</p>':'')+sec('LANGUAGES',langs?'<p>'+esc(langs)+'</p>':'')+'<p style="font-size:10px">Prepared with CSC Toolkit. Verify details before applying.</p></main>';output('Professional Resume',inner,name+'\n'+headline+'\n'+email+' | '+phone+' | '+loc+'\n\nPROFILE\n'+summary+'\n\nSKILLS\n'+skills+'\n\nEDUCATION\n'+edu+'\n\nEXPERIENCE\n'+exp+'\n\nLANGUAGES\n'+langs);
}else if(form.dataset.extra==='biodata'){var nm=v('name'),fields=[['Date of Birth',v('birth')],['Height',v('height')],['Religion / Community',v('religion')],['Education',v('education')],['Occupation',v('occupation')],['Location',v('location')],['Contact',v('contact')]];var rows=fields.filter(function(x){return x[1];}).map(function(x){return '<tr><th>'+esc(x[0])+'</th><td>'+esc(x[1])+'</td></tr>';}).join('');var fam=v('family'),inner2='<main class="bio"><header class="head"><small>PERSONAL PROFILE</small><h1>'+esc(nm)+'</h1><p>Marriage Biodata</p></header><section><h2>Personal & Professional Details</h2><table>'+rows+'</table></section>'+(fam?'<section><h2>Family Details</h2><p>'+esc(fam)+'</p></section>':'')+'</main>';output('Marriage Biodata',inner2,'MARRIAGE BIODATA\nName: '+nm+'\n'+fields.filter(function(x){return x[1];}).map(function(x){return x[0]+': '+x[1];}).join('\n')+'\n\nFamily details:\n'+fam);
}else{var file=form.elements.image.files[0],target=form.dataset.target;if(!file||file.size>25*1024*1024)throw Error('Valid image (25 MB tak) select karein.');var allowed={'image/jpeg':['image/png','image/webp'],'image/png':['image/jpeg'],'image/webp':['image/png']};if(!allowed[target]||!allowed[target].includes(file.type))throw Error('Source format sahi nahi hai.');var url=URL.createObjectURL(file),img=new Image();await new Promise(function(ok,no){img.onload=ok;img.onerror=function(){no(Error('Image open nahi hui.'));};img.src=url;});var c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;var ctx=c.getContext('2d');if(target==='image/jpeg'){ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);}ctx.drawImage(img,0,0);var blob=await new Promise(function(ok){c.toBlob(ok,target,Number(v('quality')||92)/100);});URL.revokeObjectURL(url);if(!blob||blob.type!==target)throw Error('Browser output format support nahi karta.');var ext=target==='image/jpeg'?'jpg':target==='image/png'?'png':'webp',out=URL.createObjectURL(blob);modalResult.innerHTML='<strong>Conversion complete</strong><p>'+c.width+' × '+c.height+' px · '+Math.round(blob.size/1024)+' KB</p><a class="primary-action" download="'+esc(file.name.replace(/\.[^.]+$/,''))+'.'+ext+'" href="'+out+'">Download '+ext.toUpperCase()+'</a>';modalResult.hidden=false;}
}catch(err){modalResult.textContent=err.message||'Tool process nahi ho saka.';modalResult.hidden=false;}},true);
document.addEventListener('click',function(e){var b=e.target.closest('[data-xdownload],[data-xprint],[data-xcopy]');if(!b)return;var doc=modalResult.dataset.xdoc||'',txt=modalResult.dataset.xtext||'';if(b.hasAttribute('data-xdownload')){var blob=new Blob([doc],{type:'text/html'}),u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='csc-toolkit-document.html';a.click();setTimeout(function(){URL.revokeObjectURL(u);},1000);}else if(b.hasAttribute('data-xprint')){var w=window.open('','_blank');if(!w){alert('Pop-up allow karke dobara try karein.');return;}w.document.open();w.document.write(doc.replace('</body>','<script>window.onload=function(){window.print()}<\/script></body>'));w.document.close();}else if(navigator.clipboard)navigator.clipboard.writeText(txt);});
renderTools();renderConverters();renderMoreTools();
})();

(function(){
'use strict';
var entries=[
['pdf-compress','PDF Compressor','PDF size reduce karne ka browser-based tool','PDF Tools','📦'],
['pdf-split','PDF Splitter','PDF pages select karke alag PDF banayein','PDF Tools','✂️'],
['pdf-watermark','PDF Watermark','PDF par text watermark add karein','PDF Tools','💧'],
['word-to-pdf','Word to PDF','DOC/DOCX content ko print-ready PDF mein badlein','PDF Tools','📄'],
['passport-resizer','Passport Photo Resizer','Passport photo ko standard size mein crop karein','Photo Tools','🖼️'],
['pan-photo-resizer','PAN Photo Resizer','PAN application ke liye photo resize karein','Photo Tools','🪪'],
['signature-resizer','Signature Resizer','Signature image ko resize karein','Photo Tools','✍️'],
['thumb-resizer','Thumb Impression Resizer','Thumb impression image resize karein','Photo Tools','👍'],
['student-id','Student ID Card Maker','Student identity card design karein','ID Card Tools','🎓'],
['govt-id-print','Government ID Print Layout','ID images ko print sheet par arrange karein','ID Card Tools','🪪'],
['multiple-id-print','Multiple ID Print','Multiple ID cards ko A4 sheet par print karein','ID Card Tools','🗂️'],
['pvc-id','PVC ID Card Layout','PVC card print ke liye front/back layout banayein','ID Card Tools','💳'],
['salary-slip','Salary Slip Maker','Editable salary slip aur PDF print banayein','Document Makers','💵'],
['cover-letter','Cover Letter Maker','Professional job cover letter draft karein','Document Makers','✉️'],
['stamp-maker','Stamp Maker','Business stamp preview aur print layout banayein','CSC Tools','🔖'],
['rate-list','CSC Rate List Maker','Shop services ki printable rate list banayein','CSC Tools','📋'],
['bank-application','Bank Application Maker','Bank ke liye application draft karein','CSC Tools','🏦'],
['invitation-card','Invitation Card Maker','Personal invitation design karein','Design Tools','💌'],
['poster-maker','Poster Maker','Shop poster ka printable text layout banayein','Design Tools','🪧'],
['visiting-card','Visiting Card Maker','Business visiting card layout banayein','Design Tools','🪪'],
['notebook-sticker','Notebook Sticker Maker','Notebook name labels print karein','Design Tools','🏷️'],
['gold-silver-calc','Gold & Silver Calculator','Weight aur rate se metal value calculate karein','Utilities','⚖️'],
['typing-test','Typing Speed Test','60-second typing speed test karein','Education','⌨️'],
['question-paper','Question Paper Maker','Questions se printable question paper banayein','Education','📝'],
['cgpa-calc','CGPA Calculator','CGPA aur percentage calculate karein','Education','🎯']
];
var added=entries.map(function(e){return {id:e[0],name:e[1],desc:e[2],category:e[3],emoji:e[4],icon:icons.word,color:'blue',available:true};});
added.forEach(function(t){if(!tools.some(function(x){return x.id===t.id;}))tools.push(t);if(!moreTools.some(function(x){return x.id===t.id;}))moreTools.push(t);});
var oldForm=getToolForm;
getToolForm=function(id){
var e=entries.find(function(x){return x[0]===id;});if(!e)return oldForm(id);
var head='<form class="tool-form" data-phase2="'+id+'"><p class="privacy-note">Browser-based tool: aapki details is device par process hoti hain.</p>';
if(id.indexOf('pdf-')===0)return head+'<div class="field"><label>PDF file</label><input name="pdf" type="file" accept="application/pdf" required></div>'+(id==='pdf-split'?'<div class="field"><label>Pages (e.g. 1,3-5)</label><input name="pages" placeholder="1,3-5" required></div>':'')+(id==='pdf-watermark'?'<div class="field"><label>Watermark text</label><input name="watermark" maxlength="60" value="COPY"></div>':'')+'<button class="primary-action" type="submit">Process PDF</button></form>';
if(['passport-resizer','pan-photo-resizer','signature-resizer','thumb-resizer'].includes(id))return head+'<div class="field"><label>Choose image</label><input name="photo" type="file" accept="image/*" required></div><div class="form-row"><div class="field"><label>Width (mm)</label><input name="width" type="number" min="5" max="100" value="'+(id==='passport-resizer'?35:id==='pan-photo-resizer'?25:40)+'" required></div><div class="field"><label>Height (mm)</label><input name="height" type="number" min="5" max="100" value="'+(id==='passport-resizer'?45:id==='pan-photo-resizer'?35:20)+'" required></div></div><button class="primary-action" type="submit">Create print image</button></form>';
if(id==='gold-silver-calc')return head+'<div class="field"><label>Metal</label><select name="metal"><option>Gold</option><option>Silver</option></select></div><div class="field"><label>Weight (grams)</label><input name="weight" type="number" min="0" step="0.001" required></div><div class="field"><label>Rate per gram (₹)</label><input name="rate" type="number" min="0" step="0.01" required></div><div class="field"><label>Purity / additional charges (optional)</label><input name="purity" placeholder="e.g. 22K / making charge"></div><button class="primary-action" type="submit">Calculate value</button></form>';
if(id==='cgpa-calc')return head+'<div class="field"><label>CGPA (0–10)</label><input name="cgpa" type="number" min="0" max="10" step="0.01" required></div><div class="field"><label>Percentage conversion factor</label><input name="factor" type="number" min="1" max="10" step="0.01" value="9.5" required></div><button class="primary-action" type="submit">Calculate percentage</button></form>';
if(id==='typing-test')return head+'<p id="typingPrompt" class="privacy-note">The quick brown fox jumps over the lazy dog. Practice makes perfect.</p><div class="field"><label>Type the text above</label><textarea name="typed" rows="5" required></textarea></div><button class="primary-action" type="submit">Check typing speed</button></form>';
var fields={
'student-id':['Student name','Class / Course','School / Institute','Roll number','Contact / Address'],
'govt-id-print':['Document holder name','Document type','Print copies'],
'multiple-id-print':['Card holder names (one per line)','Copies per page'],
'pvc-id':['Card holder name','ID number (optional)','Front side details','Back side details'],
'salary-slip':['Employee name','Company name','Designation','Month / Year','Basic salary (₹)','Allowances (₹)','Deductions (₹)'],
'cover-letter':['Applicant name','Company / Employer','Job title','Key skills / experience','Letter message'],
'stamp-maker':['Business / Person name','Designation','City / Contact'],
'rate-list':['Business name','Services and prices (one per line)'],
'bank-application':['Applicant name','Bank / Branch','Account last 4 digits (optional)','Application subject','Application details'],
'invitation-card':['Event / Occasion','Host name','Date and time','Venue','Invitation message'],
'poster-maker':['Business / Event name','Headline','Details / Services','Contact / Address'],
'visiting-card':['Person name','Business name','Phone','Email / Website','Address / Services'],
'notebook-sticker':['Student name','Class / Section','School name','Subject']
};
var labels=fields[id]||[];return head+labels.map(function(label,i){var nm='f'+i;return '<div class="field"><label>'+label+'</label>'+(label.toLowerCase().includes('details')||label.toLowerCase().includes('message')||label.toLowerCase().includes('prices')||label.toLowerCase().includes('services')?'<textarea name="'+nm+'" rows="3" maxlength="1600"></textarea>':'<input name="'+nm+'" maxlength="180" '+(i===0?'required':'')+'>')+'</div>';}).join('')+'<button class="primary-action" type="submit">Create '+e[1]+'</button></form>';
};
function esc(v){return String(v||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function show(title,body){modalResult.innerHTML='<div class="phase2-result"><h3>'+esc(title)+'</h3>'+body+'</div>';modalResult.hidden=false;}
function printDoc(title,content){var w=window.open('','_blank');if(!w){show(title,'<p>Pop-up allow karke dobara try karein.</p>');return;}w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>'+esc(title)+'</title><style>body{font:14px/1.5 Arial;color:#17233c;margin:24px}main{max-width:760px;margin:auto}h1{font-size:25px}h2{font-size:15px;border-bottom:1px solid #bbb;padding-bottom:6px}table{width:100%;border-collapse:collapse}td,th{padding:8px;border:1px solid #ddd;text-align:left}@page{size:A4;margin:15mm}</style></head><body>'+content+'<script>window.onload=function(){window.print()}<\/script></body></html>');w.document.close();}
function download(blob,name){var u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(u);},1500);}
document.addEventListener('submit',async function(ev){
var form=ev.target.closest('.tool-form[data-phase2]');if(!form)return;ev.preventDefault();ev.stopImmediatePropagation();var id=form.dataset.phase2,d=new FormData(form),v=function(k){return String(d.get(k)||'').trim();};
try{
if(id==='cgpa-calc'){var cg=Number(v('cgpa')),factor=Number(v('factor'));show('CGPA Result','<p><b>'+cg.toFixed(2)+'</b> CGPA</p><p>Estimated percentage: <b>'+(cg*factor).toFixed(2)+'%</b></p><small>Use your university’s official conversion formula if it differs.</small>');return;}
if(id==='gold-silver-calc'){var total=Number(v('weight'))*Number(v('rate'));show('Metal Value','<p>'+esc(v('metal'))+' estimated value: <b>₹'+total.toLocaleString('en-IN',{maximumFractionDigits:2})+'</b></p><small>Before taxes, making charges and purity adjustment. Verify current market rate.</small>');return;}
if(id==='typing-test'){var target=document.getElementById('typingPrompt').textContent,typed=v('typed'),words=typed.trim().split(/\s+/).filter(Boolean).length,correct=0;for(var z=0;z<Math.min(target.length,typed.length);z++)if(target[z]===typed[z])correct++;show('Typing Test Result','<p>Words entered: <b>'+words+'</b></p><p>Character accuracy: <b>'+(typed.length?Math.round(correct/typed.length*100):0)+'%</b></p><small>WPM estimate is unavailable because this first version does not record elapsed typing time.</small>');return;}
if(['passport-resizer','pan-photo-resizer','signature-resizer','thumb-resizer'].includes(id)){var file=form.elements.photo.files[0],url=URL.createObjectURL(file),img=new Image();await new Promise(function(ok,no){img.onload=ok;img.onerror=no;img.src=url;});var w=Math.round(Number(v('width'))/25.4*300),h=Math.round(Number(v('height'))/25.4*300),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);var blob=await new Promise(function(ok){c.toBlob(ok,'image/jpeg',.94);});URL.revokeObjectURL(url);download(blob,id+'.jpg');show('Photo ready','<p>'+w+' × '+h+' px at 300 DPI target. JPEG downloaded.</p>');return;}
if(id.indexOf('pdf-')===0){if(!window.PDFLib){await new Promise(function(ok,no){var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s);});}var PDF=window.PDFLib,pdfFile=form.elements.pdf.files[0],bytes=await pdfFile.arrayBuffer(),src=await PDF.PDFDocument.load(bytes),out=await PDF.PDFDocument.create();
if(id==='pdf-split'){var indexes=[],max=src.getPageCount();v('pages').split(',').forEach(function(part){var m=part.trim().match(/^(\d+)(?:-(\d+))?$/);if(!m)throw Error('Page format 1,3-5 jaisa rakhein.');var a=Number(m[1]),b=Number(m[2]||m[1]);if(a<1||b<a||b>max)throw Error('Page range PDF ke andar hona chahiye.');for(var q=a;q<=b;q++)indexes.push(q-1);});var copied=await out.copyPages(src,indexes);copied.forEach(function(p){out.addPage(p);});}
else{var pages=src.getPages();if(id==='pdf-watermark'){var font=await out.embedFont(PDF.StandardFonts.Helvetica),copied=await out.copyPages(src,pages.map(function(_,i){return i;}));copied.forEach(function(p){out.addPage(p);var size=p.getSize();p.drawText(v('watermark'),{x:size.width/4,y:size.height/2,size:34,font:font,color:PDF.rgb(.75,.75,.75),opacity:.35,rotate:PDF.degrees(-35)});});}else{var cp=await out.copyPages(src,pages.map(function(_,i){return i;}));cp.forEach(function(p){out.addPage(p);});}}
var outBytes=await out.save();download(new Blob([outBytes],{type:'application/pdf'}),id+'.pdf');show('PDF ready','<p>Processed '+src.getPageCount()+' source page(s). Download started.</p><small>PDF compressor is a safe re-save/optimization attempt; actual size reduction is not guaranteed.</small>');return;}
var values=Array.from(d.entries()).filter(function(x){return x[0].indexOf('f')===0;}).map(function(x){return x[1];});
var title=entries.find(function(x){return x[0]===id;})[1],html='<main><h1>'+esc(values[0]||title)+'</h1><h2>'+esc(title)+'</h2><table>'+values.slice(1).map(function(x,i){return '<tr><td>Details '+(i+1)+'</td><td>'+esc(x).replace(/\n/g,'<br>')+'</td></tr>';}).join('')+'</table><p>Prepared using CSC Toolkit. Please verify all details before use.</p></main>';
show(title,'<p>Document preview generated. Print / Save PDF to download.</p><button class="primary-action" type="button" data-phase2-print>Print / Save PDF</button>');modalResult.dataset.p2html=html;modalResult.dataset.p2title=title;
}catch(err){show('Unable to process','<p>'+esc(err.message||'Please check the selected file and try again.')+'</p>');}
},true);
document.addEventListener('click',function(e){if(e.target.closest('[data-phase2-print]'))printDoc(modalResult.dataset.p2title||'CSC Toolkit Document',modalResult.dataset.p2html||'');});
renderTools();renderConverters();renderMoreTools();
})();

(function(){
'use strict';
var items=[
['gst-invoice-calc','GST Invoice Calculator','Taxable amount aur GST rate se invoice total nikalein','Business Tools','🧾'],
['discount-calc','Discount Calculator','MRP, discount percent aur final price calculate karein','Utilities','🏷️'],
['simple-interest','Simple Interest Calculator','Principal, rate aur time se simple interest nikalein','Utilities','📈'],
['compound-interest','Compound Interest Calculator','Annual compounding ke saath maturity amount nikalein','Utilities','💹'],
['unit-converter','Length & Weight Converter','mm, cm, metre, km, gram aur kg convert karein','Utilities','📏'],
['electricity-estimator','Electricity Bill Estimator','Units aur per-unit rate se estimated bill nikalein','Utilities','💡'],
['rent-receipt','House Rent Receipt Maker','Monthly rent receipt print / PDF banayein','Document Makers','🏠'],
['experience-letter','Experience Letter Maker','Employee experience letter draft karein','Document Makers','📃'],
['noc-maker','NOC Letter Maker','No Objection Certificate draft karein','Document Makers','📝'],
['payment-receipt','Payment Receipt Maker','Customer payment receipt generate karein','Business Tools','💳'],
['quotation-maker','Quotation Maker','Customer ke liye printable quotation banayein','Business Tools','📑'],
['marksheet-maker','Student Marksheet Maker','Subject-wise marks aur percentage sheet banayein','Education','🎓']
];
items.forEach(function(x){var t={id:x[0],name:x[1],desc:x[2],category:x[3],emoji:x[4],icon:icons.word,color:'blue',available:true};if(!tools.some(function(z){return z.id===t.id;}))tools.push(t);if(!moreTools.some(function(z){return z.id===t.id;}))moreTools.push(t);});
var previous=getToolForm;
getToolForm=function(id){
var x=items.find(function(z){return z[0]===id;});if(!x)return previous(id);
var h='<form class="tool-form" data-phase3="'+id+'"><p class="privacy-note">Data isi browser mein process hota hai. Generated documents ko use karne se pehle details verify karein.</p>';
var fields={
'gst-invoice-calc':[['Business name','text'],['Customer name','text'],['Invoice number','text'],['Taxable amount (₹)','number'],['GST rate (%)','number']],
'discount-calc':[['Original price (₹)','number'],['Discount (%)','number']],
'simple-interest':[['Principal (₹)','number'],['Annual rate (%)','number'],['Time (years)','number']],
'compound-interest':[['Principal (₹)','number'],['Annual rate (%)','number'],['Time (years)','number']],
'unit-converter':[['Value','number'],['From unit','select-length'],['To unit','select-length']],
'electricity-estimator':[['Consumed units (kWh)','number'],['Rate per unit (₹)','number'],['Fixed charge (₹)','number']],
'rent-receipt':[['Tenant name','text'],['Owner name','text'],['Property address','text'],['Rent amount (₹)','number'],['Month / Year','text'],['Payment date','date'],['Payment mode','text']],
'experience-letter':[['Employee name','text'],['Company name','text'],['Designation','text'],['Start date','date'],['End date','date'],['Performance / remarks','textarea']],
'noc-maker':[['Applicant name','text'],['Issuing person / organisation','text'],['Purpose','text'],['Reference details','textarea'],['Date','date']],
'payment-receipt':[['Business name','text'],['Receipt number','text'],['Customer name','text'],['Amount received (₹)','number'],['Payment for','text'],['Payment mode','text'],['Date','date']],
'quotation-maker':[['Business name','text'],['Customer name','text'],['Quotation number','text'],['Items (one per line: name - amount)','textarea'],['Validity / terms','textarea']],
'marksheet-maker':[['Student name','text'],['School / Institute','text'],['Class / Exam','text'],['Roll number','text'],['Subject marks (one per line: Subject, obtained, max)','textarea']]
};
return h+fields[id].map(function(f,i){var n='v'+i;if(f[1]==='select-length')return '<div class="field"><label>'+f[0]+'</label><select name="'+n+'"><option>mm</option><option>cm</option><option>m</option><option>km</option><option>g</option><option>kg</option></select></div>';return '<div class="field"><label>'+f[0]+'</label>'+(f[1]==='textarea'?'<textarea name="'+n+'" rows="4" '+(i===0?'required':'')+'></textarea>':'<input name="'+n+'" type="'+f[1]+'" '+(i===0?'required':'')+' '+(f[1]==='number'?'min="0" step="0.01"':'')+' >')+'</div>';}).join('')+'<button class="primary-action" type="submit">Generate / Calculate</button></form>';
};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function result(title,html,printable){modalResult.innerHTML='<div class="phase3-result"><h3>'+esc(title)+'</h3>'+html+(printable?'<button class="primary-action" type="button" data-p3-print>Print / Save PDF</button>':'')+'</div>';modalResult.hidden=false;if(printable){modalResult.dataset.p3title=title;modalResult.dataset.p3html=printable;}}
function printIt(){var w=window.open('','_blank');if(!w){alert('Print ke liye pop-up allow karein.');return;}w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>'+esc(modalResult.dataset.p3title)+'</title><style>body{font:14px Arial;line-height:1.6;margin:25px;color:#18243a}main{max-width:760px;margin:auto}h1{color:#183d68}table{width:100%;border-collapse:collapse}td,th{border:1px solid #ccc;padding:8px;text-align:left}@page{size:A4;margin:15mm}</style></head><body>'+modalResult.dataset.p3html+'<script>window.onload=function(){window.print()}<\\/script></body></html>');w.document.close();}
document.addEventListener('submit',function(ev){
var f=ev.target.closest('.tool-form[data-phase3]');if(!f)return;ev.preventDefault();ev.stopImmediatePropagation();
var id=f.dataset.phase3,d=new FormData(f),a=[];for(var i=0;i<20;i++){if(d.has('v'+i))a.push(String(d.get('v'+i)||'').trim());}
var n=function(i){return Number(a[i]||0);},money=function(x){return '₹'+x.toLocaleString('en-IN',{maximumFractionDigits:2});};
if(id==='gst-invoice-calc'){var tax=n(3),rate=n(4),gst=tax*rate/100,total=tax+gst;result('GST Invoice Calculation','<p>Taxable amount: <b>'+money(tax)+'</b></p><p>GST ('+rate+'%): <b>'+money(gst)+'</b></p><h3>Total: '+money(total)+'</h3>');return;}
if(id==='discount-calc'){var save=n(0)*n(1)/100;result('Discount Result','<p>You save: <b>'+money(save)+'</b></p><h3>Final price: '+money(n(0)-save)+'</h3>');return;}
if(id==='simple-interest'||id==='compound-interest'){var p=n(0),r=n(1)/100,t=n(2),interest=id==='simple-interest'?p*r*t:p*Math.pow(1+r,t)-p;result('Interest Result','<p>Interest: <b>'+money(interest)+'</b></p><h3>Maturity amount: '+money(p+interest)+'</h3>');return;}
if(id==='unit-converter'){var units={mm:['length',.001],cm:['length',.01],m:['length',1],km:['length',1000],g:['weight',.001],kg:['weight',1]},from=a[1],to=a[2];if(units[from][0]!==units[to][0]){result('Conversion error','<p>Length aur weight units ko aapas mein convert nahi kar sakte.</p>');return;}var converted=n(0)*units[from][1]/units[to][1];result('Converted Value','<h3>'+n(0)+' '+from+' = '+Number(converted.toFixed(6))+' '+to+'</h3>');return;}
if(id==='electricity-estimator'){var bill=n(0)*n(1)+n(2);result('Estimated Electricity Bill','<p>Energy charge: '+money(n(0)*n(1))+'</p><h3>Estimated total: '+money(bill)+'</h3><small>Actual bill mein slab, fuel surcharge, duty aur other charges alag ho sakte hain.</small>');return;}
var labels=({
'rent-receipt':['Tenant','Owner','Property address','Rent amount','Month / Year','Payment date','Payment mode'],
'experience-letter':['Employee','Company','Designation','Start date','End date','Remarks'],
'noc-maker':['Applicant','Issuing organisation','Purpose','Reference details','Date'],
'payment-receipt':['Business','Receipt number','Customer','Amount received','Payment for','Payment mode','Date'],
'quotation-maker':['Business','Customer','Quotation number','Items','Validity / terms'],
'marksheet-maker':['Student','Institute','Class / Exam','Roll number','Subject marks']
})[id],title=items.find(function(x){return x[0]===id;})[1],rows=labels.map(function(l,i){return '<tr><th>'+esc(l)+'</th><td>'+esc(a[i]).replace(/\n/g,'<br>')+'</td></tr>';}).join(''),extra='';
if(id==='marksheet-maker'){var total=0,max=0,valid=a[4].split(/\n/).map(function(line){var z=line.split(',').map(function(q){return q.trim();});if(z.length!==3)return null;var got=Number(z[1]),m=Number(z[2]);if(!z[0]||!Number.isFinite(got)||!Number.isFinite(m)||m<=0||got<0||got>m)return null;total+=got;max+=m;return '<tr><td>'+esc(z[0])+'</td><td>'+got+'</td><td>'+m+'</td></tr>';}).filter(Boolean);if(!valid.length){result('Check marks','<p>Marks ko is format mein likhein: Subject, obtained, maximum. Har subject ki maximum marks sahi hon.</p>');return;}extra='<h2>Subject-wise Marks</h2><table><tr><th>Subject</th><th>Obtained</th><th>Maximum</th></tr>'+valid.join('')+'</table><h3>Total: '+total+' / '+max+' ('+(total/max*100).toFixed(2)+'%)</h3>';}
var doc='<main><h1>'+esc(title)+'</h1><table>'+rows+'</table>'+extra+'<p>Generated with CSC Toolkit. Verify details and applicable legal / institutional requirements.</p></main>';
result(title,'<p>Document ready. Print / Save PDF to download.</p>',doc);
},true);
document.addEventListener('click',function(ev){if(ev.target.closest('[data-p3-print]'))printIt();});
renderTools();renderConverters();renderMoreTools();
})();
