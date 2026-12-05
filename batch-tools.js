(function(){
'use strict';
const additions=[
 {id:'batch-image-converter',name:'Batch Image Converter',desc:'Ek saath kai JPG, PNG aur WebP images convert karein; live preview aur ZIP download.',category:'Converter',icon:icons.image,color:'blue',converter:true},
 {id:'percentage-calculator',name:'Percentage Calculator',desc:'Kisi amount ka percentage, discount aur final amount turant calculate karein.',category:'Finance',icon:icons.calc,color:'green'},
 {id:'text-compare',name:'Text Compare',desc:'Do text drafts compare karke added aur removed lines dekhein.',category:'Text',icon:icons.text,color:'purple'}
];
additions.forEach(item=>{if(!tools.some(tool=>tool.id===item.id))tools.push(item);});\ncalculatorToolIds.add('percentage-calculator');\nutilityToolIds.add('text-compare');
const oldGetToolForm=getToolForm;
getToolForm=function(id){
 if(id==='batch-image-converter')return '<form class="tool-form" data-batch-tool="images"><p class="privacy-note">Files isi browser mein process hoti hain. 1–15 images, har file 15 MB tak. JPG, PNG, WebP supported.</p><div class="field"><label>Select images</label><input name="images" type="file" accept="image/jpeg,image/png,image/webp" multiple required></div><div class="field"><label>Output format</label><select name="format"><option value="image/jpeg">JPG</option><option value="image/png">PNG</option><option value="image/webp">WebP</option></select></div><div class="field"><label>Quality (JPG / WebP)</label><input name="quality" type="range" min="40" max="100" value="90"></div><div id="batchImagePreview" class="batch-image-preview" aria-live="polite"><span>Choose images to see preview</span></div><button class="primary-action" type="submit">Convert & download ZIP</button></form>';
 if(id==='percentage-calculator')return '<form class="tool-form" data-batch-tool="percentage"><div class="form-row"><div class="field"><label>Amount (₹)</label><input name="amount" type="number" min="0" step="0.01" value="1000" required></div><div class="field"><label>Percentage (%)</label><input name="percent" type="number" min="0" max="1000" step="0.01" value="10" required></div></div><div class="field"><label>Calculation</label><select name="mode"><option value="add">Add percentage</option><option value="subtract">Discount / subtract</option><option value="of">Find percentage of amount</option></select></div><div class="batch-live-result" id="percentageLiveResult" aria-live="polite">₹1,100.00</div><button class="primary-action" type="submit">Calculate</button></form>';
 if(id==='text-compare')return '<form class="tool-form" data-batch-tool="compare"><div class="field"><label>Original text</label><textarea name="left" rows="6" maxlength="12000" required placeholder="Pehla text paste karein"></textarea></div><div class="field"><label>New text</label><textarea name="right" rows="6" maxlength="12000" required placeholder="Doosra text paste karein"></textarea></div><button class="primary-action" type="submit">Compare text</button></form>';
 return oldGetToolForm(id);
};
let previewUrls=[];
function clearPreviews(){previewUrls.forEach(URL.revokeObjectURL);previewUrls=[];}
document.addEventListener('change',event=>{
 const input=event.target.closest('input[name="images"]');if(!input)return;
 const wrap=document.getElementById('batchImagePreview');if(!wrap)return;clearPreviews();
 const files=Array.from(input.files||[]).slice(0,15);
 wrap.replaceChildren();
 files.forEach(file=>{const url=URL.createObjectURL(file);previewUrls.push(url);const item=document.createElement('figure');const img=document.createElement('img');img.src=url;img.alt=file.name;const cap=document.createElement('figcaption');cap.textContent=file.name;item.append(img,cap);wrap.append(item);});
 if(!files.length)wrap.textContent='Choose images to see preview';
});
document.addEventListener('input',event=>{
 const form=event.target.closest('form[data-batch-tool="percentage"]');if(!form)return;
 const d=new FormData(form),amount=Number(d.get('amount')),p=Number(d.get('percent')),mode=d.get('mode');
 if(!Number.isFinite(amount)||!Number.isFinite(p))return;
 const part=amount*p/100,result=mode==='add'?amount+part:mode==='subtract'?amount-part:part;
 const out=document.getElementById('percentageLiveResult');if(out)out.textContent='₹'+result.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
});
document.addEventListener('submit',async event=>{
 const form=event.target.closest('form[data-batch-tool]');if(!form)return;
 event.preventDefault();event.stopImmediatePropagation();
 const button=form.querySelector('button[type="submit"]');button.disabled=true;
 const show=(html)=>{const result=document.getElementById('modalResult');result.innerHTML=html;result.hidden=false;};
 try{
  const d=new FormData(form);
  if(form.dataset.batchTool==='percentage'){
   const amount=Number(d.get('amount')),p=Number(d.get('percent')),mode=d.get('mode');
   if(!Number.isFinite(amount)||amount<0||!Number.isFinite(p)||p<0||p>1000)throw Error('Amount aur percentage sahi enter karein.');
   const part=amount*p/100,result=mode==='add'?amount+part:mode==='subtract'?amount-part:part;
   show('<strong>Calculation result</strong><p>Percentage value: ₹'+part.toLocaleString('en-IN',{maximumFractionDigits:2})+'</p><h2>₹'+result.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})+'</h2>'); 
  }else if(form.dataset.batchTool==='compare'){
   const left=String(d.get('left')||''),right=String(d.get('right')||'');
   const a=left.split(/\r?\n/),b=right.split(/\r?\n/),setA=new Set(a),setB=new Set(b);
   const removed=a.filter(x=>!setB.has(x)),added=b.filter(x=>!setA.has(x));
   const box=document.createElement('div');box.className='text-compare-result';
   const heading=document.createElement('p');heading.textContent='Added lines: '+added.length+' · Removed lines: '+removed.length;box.append(heading);
   [['Added',added],['Removed',removed]].forEach(([label,items])=>{const h=document.createElement('h3');h.textContent=label;const pre=document.createElement('pre');pre.textContent=items.join('\n')||'No changes';box.append(h,pre);});
   const result=document.getElementById('modalResult');result.replaceChildren(box);result.hidden=false;
  }else{
   const files=Array.from(form.elements.images.files||[]),format=String(d.get('format')),quality=Number(d.get('quality'))/100;
   if(!files.length||files.length>15)throw Error('1 se 15 images select karein.');
   if(files.some(f=>!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>15*1024*1024))throw Error('Sirf JPG, PNG, WebP aur 15 MB tak ki files allowed hain.');
   if(!window.JSZip){await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';s.onload=resolve;s.onerror=()=>reject(Error('ZIP library load nahi hui. Internet check karein.'));document.head.append(s);});}
   const zip=new JSZip();let completed=0;
   for(const file of files){
    const url=URL.createObjectURL(file);
    try{const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(Error('Image open nahi hui: '+file.name));img.src=url;});
     const canvas=document.createElement('canvas');canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;const ctx=canvas.getContext('2d');
     if(format==='image/jpeg'){ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);}ctx.drawImage(img,0,0);
     const blob=await new Promise(resolve=>canvas.toBlob(resolve,format,quality));if(!blob)throw Error('Output create nahi hua: '+file.name);
     const ext=format==='image/jpeg'?'jpg':format==='image/png'?'png':'webp';
     zip.file(file.name.replace(/\.[^.]+$/,'')+'.'+ext,blob);completed++;
    }finally{URL.revokeObjectURL(url);}
   }
   const blob=await zip.generateAsync({type:'blob'});const out=URL.createObjectURL(blob);
   show('<strong>Batch conversion complete</strong><p>'+completed+' images converted. Total ZIP size: '+(blob.size/1024/1024).toFixed(2)+' MB</p><a class="primary-action" href="'+out+'" download="csc-toolkit-batch-images.zip">Download ZIP</a>');
  }
 }catch(error){show('<p class="error">'+String(error.message||'Tool process nahi hua.').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))+'</p>');}
 finally{button.disabled=false;}
},true);
renderTools();renderConverters();renderMoreTools();
})();
