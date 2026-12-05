(function () {
  'use strict';
  const entries = [
    ['ai-ocr-scanner','AI OCR Document Scanner','Image/PDF se Hindi aur English text extract karein.','Smart AI','🤖'],
    ['pdf-page-number','PDF Page Number','Har PDF page par page number lagayein.','PDF Tools','🔢'],
    ['pdf-rotate','PDF Rotate Pages','PDF pages ko 90, 180 ya 270 degree rotate karein.','PDF Tools','🔄'],
    ['pdf-extract-text','PDF Text Extractor','Searchable PDF se text nikaal kar TXT download karein.','PDF Tools','📝'],
    ['pdf-header-footer','PDF Header & Footer','PDF ke har page par header aur footer add karein.','PDF Tools','📄'],
    ['smart-photo-enhancer','Smart Photo Enhancer','Brightness, contrast aur saturation adjust karein.','Image','✨'],
    ['background-color-remover','Background Color Remover','Ek selected background color ko transparent karein (basic chroma-key).','Image','🪄'],
    ['photo-dpi-calculator','Photo DPI Calculator','Pixel aur print size se effective DPI calculate karein.','Image','📐'],
    ['image-to-base64','Image to Base64','Image ko Base64 text mein convert karein.','Utilities','🔤'],
    ['base64-to-image','Base64 to Image','Base64 data ko image file mein badlein.','Utilities','🖼️'],
    ['csv-cleaner','CSV Cleaner','CSV rows trim karein aur blank rows remove karein.','Utilities','🧹'],
    ['json-formatter','JSON Formatter & Validator','JSON validate, format aur minify karein.','Utilities','{ }'],
    ['text-to-pdf','Text to PDF','Hindi ya English text ko printable PDF banayein.','Document Tools','📑'],
    ['hindi-typing-pad','Hindi Unicode Typing Pad','Hindi text likhein, copy karein aur TXT download karein.','Text','क'],
    ['document-checklist','Document Checklist Maker','Application ke liye apni document checklist banayein.','CSC Tools','☑️'],
    ['application-checklist','Application Preparation Assistant','Common application categories ki preparation checklist banayein.','CSC Tools','📋'],
    ['form-data-builder','Form Data Organizer','Key-value details ko clean JSON aur text file mein arrange karein.','CSC Tools','🗃️'],
    ['file-size-analyzer','File Size Analyzer','Multiple files ka size aur total storage dekhein.','Utilities','💾'],
    ['image-color-picker','Image Color Picker','Image se average color aur HEX code nikalein.','Image','🎨'],
    ['text-to-csv','Text to CSV','Line-based text ko downloadable CSV list mein badlein.','Utilities','📊']
  ];
  const ids = new Set(entries.map(x => x[0]));
  entries.forEach(x => {
    if (!tools.some(t => t.id === x[0])) tools.push({id:x[0],name:x[1],desc:x[2],category:x[3],emoji:x[4],icon:icons.text,color:'blue',available:true});
    if (!moreTools.some(t => t.id === x[0])) moreTools.push({id:x[0],name:x[1],desc:x[2],category:x[3],emoji:x[4],icon:icons.text,color:'blue',available:true});
  });
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const load = (src) => new Promise((resolve,reject) => {
    const old = document.querySelector('script[data-csc-lib="'+src+'"]');
    if (old) { if (old.dataset.loaded === 'yes') resolve(); else { old.addEventListener('load',resolve,{once:true}); old.addEventListener('error',reject,{once:true}); } return; }
    const s=document.createElement('script'); s.src=src; s.async=true; s.crossOrigin='anonymous'; s.dataset.cscLib=src;
    s.onload=()=>{s.dataset.loaded='yes';resolve();}; s.onerror=()=>{s.remove();reject(new Error('Required library load nahi hui. Internet check karke dobara try karein.'));}; document.head.appendChild(s);
  });
  const pdfLib = async()=>{if(!window.PDFLib)await load('https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js');return window.PDFLib;};
  const pdfJs = async()=>{if(!window.pdfjsLib){await load('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';}return window.pdfjsLib;};
  const download = (blob,name)=>{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);};
  const show = (title,html)=>{modalResult.innerHTML='<div class="suite-result"><h3>'+esc(title)+'</h3>'+html+'</div>';modalResult.hidden=false;};
  const field = (label,name,type='text',extra='')=>'<div class="field"><label>'+label+'</label><input name="'+name+'" type="'+type+'" '+extra+'></div>';
  const fileField = (label,name,accept,multiple=false)=>'<div class="field"><label>'+label+'</label><input name="'+name+'" type="file" accept="'+accept+'" '+(multiple?'multiple':'')+' required></div>';
  const form = (id,body,button)=>'<form class="tool-form" data-suite="'+id+'"><p class="privacy-note">Files aapke browser/device par process hoti hain. Sensitive documents public/shared computer par process karne ke baad delete kar dein.</p>'+body+'<button class="primary-action" type="submit">'+(button||'Process')+'</button></form>';
  const oldForm=getToolForm;
  getToolForm=function(id){
    if(!ids.has(id))return oldForm(id);
    if(id==='ai-ocr-scanner')return form(id,fileField('Image ya PDF upload karein','file','image/*,application/pdf')+'<div class="field"><label>OCR language</label><select name="lang"><option value="eng">English</option><option value="hin">Hindi</option><option value="eng+hin">Hindi + English</option></select></div>','Extract text');
    if(id==='pdf-page-number')return form(id,fileField('PDF file','file','application/pdf')+field('Starting number','start','number','value="1" min="0"')+'<div class="field"><label>Position</label><select name="position"><option value="bottom-center">Bottom center</option><option value="bottom-right">Bottom right</option><option value="top-right">Top right</option></select></div>','Add page numbers');
    if(id==='pdf-rotate')return form(id,fileField('PDF file','file','application/pdf')+'<div class="field"><label>Rotation</label><select name="angle"><option>90</option><option>180</option><option>270</option></select></div>','Rotate PDF');
    if(id==='pdf-extract-text')return form(id,fileField('Searchable PDF file','file','application/pdf'),'Extract text');
    if(id==='pdf-header-footer')return form(id,fileField('PDF file','file','application/pdf')+field('Header text','header')+field('Footer text','footer'),'Add header / footer');
    if(['smart-photo-enhancer','background-color-remover','image-to-base64','image-color-picker'].includes(id))return form(id,fileField('Image file','file','image/jpeg,image/png,image/webp')+(id==='smart-photo-enhancer'?'<div class="field"><label>Brightness <output id="suiteBrightOut">100%</output></label><input name="brightness" type="range" min="50" max="160" value="100"></div><div class="field"><label>Contrast <output id="suiteContrastOut">100%</output></label><input name="contrast" type="range" min="50" max="180" value="100"></div><div class="field"><label>Saturation <output id="suiteSatOut">100%</output></label><input name="saturation" type="range" min="0" max="200" value="100"></div>':'')+(id==='background-color-remover'?'<div class="form-row"><div class="field"><label>Background color</label><input name="color" type="color" value="#ffffff"></div><div class="field"><label>Tolerance</label><input name="tolerance" type="range" min="0" max="150" value="45"></div></div>':'') );
    if(id==='photo-dpi-calculator')return form(id,field('Image width (pixels)','pxw','number','min="1" required')+field('Image height (pixels)','pxh','number','min="1" required')+field('Print width (inch)','inchw','number','min="0.1" step="0.01" required')+field('Print height (inch)','inchh','number','min="0.1" step="0.01" required'),'Calculate DPI');
    if(id==='base64-to-image')return form(id,'<div class="field"><label>Base64 image data (data URL or raw Base64)</label><textarea name="base64" rows="6" required placeholder="data:image/png;base64,..."></textarea></div>','Create image');
    if(id==='csv-cleaner'||id==='text-to-csv')return form(id,'<div class="field"><label>'+(id==='csv-cleaner'?'CSV content':'One item per line')+'</label><textarea name="text" rows="8" required></textarea></div>',id==='csv-cleaner'?'Clean CSV':'Create CSV');
    if(id==='json-formatter')return form(id,'<div class="field"><label>JSON input</label><textarea name="text" rows="9" required placeholder=\'{"name":"Example"}\'></textarea></div><div class="field"><label>Output</label><select name="mode"><option value="pretty">Pretty print</option><option value="minify">Minify</option></select></div>','Validate & format');
    if(id==='text-to-pdf'||id==='hindi-typing-pad')return form(id,'<div class="field"><label>'+(id==='text-to-pdf'?'Document text':'अपना हिन्दी / English text लिखें')+'</label><textarea name="text" rows="9" required></textarea></div>'+(id==='text-to-pdf'?field('Document title','title'):'<p class="tool-hint">यह Unicode typing pad है; phonetic keyboard transliteration इसमें शामिल नहीं है।</p>'),id==='text-to-pdf'?'Create PDF':'Download text');
    if(id==='document-checklist')return form(id,field('Checklist title','title','text','required')+'<div class="field"><label>Documents (one per line)</label><textarea name="items" rows="8" required placeholder="Photo\\nIdentity proof\\nAddress proof"></textarea></div>','Create checklist');
    if(id==='application-checklist')return form(id,'<div class="field"><label>Application type</label><select name="kind"><option>General application</option><option>Job application</option><option>School / college admission</option><option>Bank service request</option><option>Scholarship preparation</option><option>Passport preparation</option></select></div>','Show checklist');
    if(id==='form-data-builder')return form(id,'<div class="field"><label>Details (one per line: Field name = Value)</label><textarea name="text" rows="9" required placeholder="Full name = Your name\\nMobile = 9999999999"></textarea></div>','Organize data');
    if(id==='file-size-analyzer')return form(id,fileField('Select files','files','*/*',true),'Analyze files');
    return oldForm(id);
  };
  document.addEventListener('input',e=>{const f=e.target.closest('[data-suite="smart-photo-enhancer"]');if(!f)return;const map={brightness:'suiteBrightOut',contrast:'suiteContrastOut',saturation:'suiteSatOut'};if(map[e.target.name])f.querySelector('#'+map[e.target.name]).textContent=e.target.value+'%';});
  document.addEventListener('submit',async e=>{
    const f=e.target.closest('.tool-form[data-suite]');if(!f)return;e.preventDefault();e.stopImmediatePropagation();
    const id=f.dataset.suite,d=new FormData(f),v=k=>String(d.get(k)||'').trim();
    try{
      if(id==='ai-ocr-scanner'){
        const file=f.elements.file.files[0];if(!file)throw Error('File select karein.');
        if(file.type==='application/pdf'){
          const pdf=await pdfJs(),buf=await file.arrayBuffer(),doc=await pdf.getDocument({data:buf}).promise;let text='';
          for(let i=1;i<=Math.min(doc.numPages,20);i++){const page=await doc.getPage(i),c=await page.getTextContent();text+='\\n\\n--- Page '+i+' ---\\n'+c.items.map(x=>x.str).join(' ');}
          if(!text.replace(/[-\\s]/g,''))throw Error('PDF mein selectable text nahi mila. Scanned PDF ke liye image upload karein.');
          show('PDF text extracted','<p>'+doc.numPages+' pages scanned (first 20 pages).</p><textarea rows="12" readonly>'+esc(text.trim())+'</textarea><button class="primary-action" type="button" data-suite-copy>Copy text</button>');modalResult.dataset.suiteText=text.trim();return;
        }
        await load('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
        show('OCR running','<p>Image OCR process ho raha hai. Large image mein kuch samay lag sakta hai.</p>');
        const result=await Tesseract.recognize(file,v('lang')||'eng');const text=result.data.text||'';
        show('OCR complete','<p>Confidence: '+Math.round(result.data.confidence||0)+'%</p><textarea rows="12" readonly>'+esc(text)+'</textarea><button class="primary-action" type="button" data-suite-copy>Copy text</button>');modalResult.dataset.suiteText=text;return;
      }
      if(id.startsWith('pdf-')){
        const file=f.elements.file.files[0];if(!file)throw Error('PDF select karein.');
        if(id==='pdf-extract-text'){const pdf=await pdfJs(),doc=await pdf.getDocument({data:await file.arrayBuffer()}).promise;let txt='';for(let i=1;i<=Math.min(doc.numPages,30);i++){const p=await doc.getPage(i),c=await p.getTextContent();txt+='\\n\\n--- Page '+i+' ---\\n'+c.items.map(x=>x.str).join(' ');}if(!txt.trim())throw Error('Selectable text nahi mila; scanned PDF par OCR use karein.');download(new Blob([txt],{type:'text/plain;charset=utf-8'}),'extracted-text.txt');show('Text extracted','<p>'+doc.numPages+' pages checked. TXT download started (first 30 pages).</p>');return;}
        const PDF=await pdfLib(),src=await PDF.PDFDocument.load(await file.arrayBuffer()),pages=src.getPages();
        if(id==='pdf-rotate'){const angle=Number(v('angle'));pages.forEach(p=>p.setRotation(PDF.degrees((p.getRotation().angle+angle)%360)));}
        if(id==='pdf-page-number'){const font=await src.embedFont(PDF.StandardFonts.Helvetica),start=Number(v('start')||1);pages.forEach((p,i)=>{const s=p.getSize(),label=String(start+i),x=v('position')==='bottom-right'?s.width-45:v('position')==='top-right'?s.width-45:(s.width-font.widthOfTextAtSize(label,10))/2,y=v('position')==='top-right'?s.height-24:18;p.drawText(label,{x,y,size:10,font,color:PDF.rgb(.25,.28,.34)});});}
        if(id==='pdf-header-footer'){const font=await src.embedFont(PDF.StandardFonts.Helvetica);pages.forEach(p=>{const s=p.getSize();if(v('header'))p.drawText(v('header').slice(0,100),{x:28,y:s.height-22,size:9,font,color:PDF.rgb(.25,.28,.34)});if(v('footer'))p.drawText(v('footer').slice(0,100),{x:28,y:14,size:9,font,color:PDF.rgb(.25,.28,.34)});});}
        const bytes=await src.save();download(new Blob([bytes],{type:'application/pdf'}),id+'.pdf');show('PDF ready','<p>'+pages.length+' pages processed. Download started.</p>');return;
      }
      if(['smart-photo-enhancer','background-color-remover','image-to-base64','image-color-picker'].includes(id)){
        const file=f.elements.file.files[0];if(!file)throw Error('Image select karein.');const url=URL.createObjectURL(file),img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(Error('Image open nahi hui.'));img.src=url;});
        if(id==='image-to-base64'){const reader=new FileReader();const data=await new Promise((ok,no)=>{reader.onload=()=>ok(reader.result);reader.onerror=no;reader.readAsDataURL(file);});download(new Blob([data],{type:'text/plain'}),'image-base64.txt');show('Base64 ready','<p>Base64 data TXT file mein download ho gaya.</p>');URL.revokeObjectURL(url);return;}
        const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);
        if(id==='image-color-picker'){const data=ctx.getImageData(0,0,c.width,c.height).data;let r=0,g=0,b=0,n=0;const step=Math.max(1,Math.floor(data.length/4/5000));for(let i=0;i<data.length;i+=4*step){r+=data[i];g+=data[i+1];b+=data[i+2];n++;}const hex='#'+[r/n,g/n,b/n].map(x=>Math.round(x).toString(16).padStart(2,'0')).join('');show('Average image color','<h3>'+hex+'</h3><p>RGB: '+Math.round(r/n)+', '+Math.round(g/n)+', '+Math.round(b/n)+'</p><div style="height:55px;border-radius:10px;background:'+hex+'"></div><button class="primary-action" type="button" data-suite-copy data-copy="'+hex+'">Copy HEX</button>');URL.revokeObjectURL(url);return;}
        if(id==='smart-photo-enhancer')ctx.filter='brightness('+v('brightness')+'%) contrast('+v('contrast')+'%) saturate('+v('saturation')+'%)',ctx.drawImage(img,0,0);
        if(id==='background-color-remover'){const color=v('color')||'#ffffff',tol=Number(v('tolerance')||45),target=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)),im=ctx.getImageData(0,0,c.width,c.height),px=im.data;for(let i=0;i<px.length;i+=4){const dist=Math.sqrt((px[i]-target[0])**2+(px[i+1]-target[1])**2+(px[i+2]-target[2])**2);if(dist<tol*1.732)px[i+3]=0;}ctx.putImageData(im,0,0);}
        const blob=await new Promise(ok=>c.toBlob(ok,'image/png'));download(blob,id+'.png');show('Image ready','<p>'+c.width+' × '+c.height+' px. PNG download started.</p>'+(id==='background-color-remover'?'<small>Basic color-key removal hai; hair/complex backgrounds ke liye AI segmentation nahi.</small>':''));URL.revokeObjectURL(url);return;
      }
      if(id==='photo-dpi-calculator'){const dx=Number(v('pxw'))/Number(v('inchw')),dy=Number(v('pxh'))/Number(v('inchh'));if(!Number.isFinite(dx)||!Number.isFinite(dy))throw Error('Valid values enter karein.');show('Effective print resolution','<h3>'+Math.round(dx)+' × '+Math.round(dy)+' DPI</h3><p>'+(Math.min(dx,dy)>=300?'High-quality print target':'Print se pehle image quality check karein')+'</p>');return;}
      if(id==='base64-to-image'){let raw=v('base64'),mime='image/png';const m=raw.match(/^data:(image\\/[a-zA-Z0-9.+-]+);base64,(.*)$/s);if(m){mime=m[1];raw=m[2];}raw=raw.replace(/\\s/g,'');const binary=atob(raw),arr=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)arr[i]=binary.charCodeAt(i);const blob=new Blob([arr],{type:mime});if(!mime.startsWith('image/'))throw Error('Base64 image format nahi hai.');download(blob,'decoded-image');show('Image decoded','<p>Image download started. File extension manually check karein if needed.</p>');return;}
      if(id==='csv-cleaner'){const lines=v('text').split(/\\r?\\n/).map(x=>x.trim()).filter(Boolean),clean=lines.map(x=>x.split(',').map(y=>y.trim()).join(','));download(new Blob([clean.join('\\r\\n')],{type:'text/csv;charset=utf-8'}),'cleaned.csv');show('CSV cleaned','<p>'+lines.length+' non-empty rows saved. This basic cleaner does not parse quoted commas.</p>');return;}
      if(id==='text-to-csv'){const csv=v('text').split(/\\r?\\n/).map(x=>'"'+x.replace(/"/g,'""')+'"').join('\\r\\n');download(new Blob(['\\ufeff'+csv],{type:'text/csv;charset=utf-8'}),'text-list.csv');show('CSV created','<p>CSV download started.</p>');return;}
      if(id==='json-formatter'){const obj=JSON.parse(v('text')),out=v('mode')==='minify'?JSON.stringify(obj):JSON.stringify(obj,null,2);download(new Blob([out],{type:'application/json'}),'formatted.json');show('Valid JSON','<pre style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(out.slice(0,8000))+'</pre><p>JSON file download started.</p>');return;}
      if(id==='text-to-pdf'){const PDF=await pdfLib(),doc=await PDF.PDFDocument.create(),font=await doc.embedFont(PDF.StandardFonts.Helvetica),text=v('text').replace(/[^\\x00-\\x7F]/g,'?'),lines=text.split(/\\r?\\n/),pageSize=[595.28,841.89];let page=doc.addPage(pageSize),y=790;for(const line of lines){const chunks=line.match(/.{1,90}/g)||[''];for(const chunk of chunks){if(y<45){page=doc.addPage(pageSize);y=790;}page.drawText(chunk,{x:42,y,size:10,font});y-=15;}}const bytes=await doc.save();download(new Blob([bytes],{type:'application/pdf'}),'text-document.pdf');show('PDF created','<p>PDF ready. Note: built-in standard font supports basic Latin text only; Hindi text export requires a Unicode font.</p>');return;}
      if(id==='hindi-typing-pad'){download(new Blob([v('text')],{type:'text/plain;charset=utf-8'}),'hindi-text.txt');show('Text saved','<p>Unicode TXT download started.</p><button class="primary-action" type="button" data-suite-copy>Copy text</button>');modalResult.dataset.suiteText=v('text');return;}
      if(id==='document-checklist'||id==='application-checklist'){const list=id==='document-checklist'?v('items').split(/\\r?\\n/).filter(Boolean):({'General application':['Application letter','Applicant identity proof','Address proof','Relevant supporting documents','Recent photograph'],'Job application':['Updated resume','Education certificates','Experience proof (if applicable)','Identity proof','Photograph'],'School / college admission':['Application form','Previous class marksheet','Transfer certificate (if required)','Photograph','Identity proof'],'Bank service request':['Signed request letter','Bank passbook / account proof','Identity verification as requested by bank'],'Scholarship preparation':['Application details','Student identity proof','Income certificate (if required)','Caste certificate (if applicable)','Previous marksheet','Bank account details'],'Passport preparation':['Online application details','Appointment confirmation','Original documents as instructed by Passport Seva','Address / date-of-birth proofs as applicable']})[v('kind')];const title=id==='document-checklist'?v('title'):'Preparation checklist: '+v('kind');const html='<h3>'+esc(title)+'</h3><ul>'+list.map(x=>'<li style="margin:10px 0"><label><input type="checkbox"> '+esc(x)+'</label></li>').join('')+'</ul><p>Checklist is a preparation aid only. Official portal requirements may differ.</p>';show(title,html+'<button class="primary-action" type="button" data-suite-print>Print checklist</button>');modalResult.dataset.suitePrint=html;return;}
      if(id==='form-data-builder'){const lines=v('text').split(/\\r?\\n/).filter(Boolean),obj={};lines.forEach(line=>{const i=line.indexOf('=');if(i<1)throw Error('Har line Field name = Value format mein honi chahiye.');obj[line.slice(0,i).trim()]=line.slice(i+1).trim();});const json=JSON.stringify(obj,null,2);download(new Blob([json],{type:'application/json'}),'form-data.json');show('Data organized','<pre>'+esc(json)+'</pre>');return;}
      if(id==='file-size-analyzer'){const files=Array.from(f.elements.files.files);if(!files.length)throw Error('Files select karein.');const total=files.reduce((n,x)=>n+x.size,0),rows=files.map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+ (x.size/1024/1024).toFixed(2)+' MB</td><td>'+esc(x.type||'Unknown')+'</td></tr>').join('');show('File analysis','<h3>'+files.length+' files · '+(total/1024/1024).toFixed(2)+' MB total</h3><table><tr><th>Name</th><th>Size</th><th>Type</th></tr>'+rows+'</table>');return;}
    }catch(err){show('Tool could not complete','<p>'+esc(err.message||'Please try again.')+'</p>');}
  },true);
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-suite-copy],[data-suite-print]');if(!b)return;
    if(b.hasAttribute('data-suite-copy')){const text=b.dataset.copy||modalResult.dataset.suiteText||'';if(navigator.clipboard)navigator.clipboard.writeText(text).then(()=>{b.textContent='Copied';}).catch(()=>show('Copy not available','<p>Select the text and copy it manually.</p>'));}
    if(b.hasAttribute('data-suite-print')){const w=window.open('','_blank');if(!w){show('Print blocked','<p>Browser pop-up allow karein.</p>');return;}w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Checklist</title><style>body{font:16px Arial;padding:25px}li{margin:14px 0}@page{size:A4;margin:15mm}</style></head><body>'+modalResult.dataset.suitePrint+'<script>window.onload=function(){window.print()}<\\/script></body></html>');w.document.close();}
  });
  renderTools();renderConverters();renderMoreTools();
})();