(function(){
'use strict';
const presets={india:{width:35,height:45},square:{width:50.8,height:50.8},canada:{width:50,height:70},china:{width:33,height:48}};
[
{id:'ai-passport-photo',name:'AI Passport Size Photo Maker',desc:'Smart framing ke saath passport photo banayein aur print preview dekhein.',category:'Smart AI',icon:icons.photo,color:'purple',popular:true,converter:true},
{id:'ai-multi-passport-photo',name:'AI Multiple Passport Size Photos',desc:'Multiple passport photos banayein; exact copies aur print sheets set karein.',category:'Smart AI',icon:icons.image,color:'blue',converter:true}
].forEach(t=>{if(!tools.some(x=>x.id===t.id))tools.push(t);});
const oldGetToolForm=getToolForm;
getToolForm=function(id){
 if(!['photo-maker','ai-passport-photo','ai-multi-passport-photo'].includes(id))return oldGetToolForm(id);
 const multi=id==='ai-multi-passport-photo';
 return [
 '<form class="tool-form passport-photo-form" data-action="photo-maker">',
 '<p class="privacy-note">Photo aapke device par hi process hogi. Supported browsers mein face detection ka status milega; final crop aap adjust kar sakte hain. Authority ki photo requirements zaroor check karein.</p>',
 '<div class="field"><label for="photoFile">Portrait photo upload karein</label><input id="photoFile" name="photo" type="file" accept="image/jpeg,image/png,image/webp" '+(multi?'multiple':'')+' required></div>',
 '<div class="passport-preview-wrap"><canvas class="photo-preview" id="photoPreview" hidden></canvas><div id="faceStatus" class="passport-hint">Photo select karne par preview dikhega.</div></div>',
 '<div class="field"><label for="photoPreset">Photo size</label><select id="photoPreset" name="preset"><option value="india">35 × 45 mm — India / UK / Australia</option><option value="square">2 × 2 inch — USA / Philippines</option><option value="canada">50 × 70 mm — Canada</option><option value="china">33 × 48 mm — China</option><option value="custom">Custom size</option></select></div>',
 '<div id="passportCustomSize" hidden><div class="form-row"><div class="field"><label>Width (mm)</label><input name="customWidth" type="number" min="10" max="100" value="35"></div><div class="field"><label>Height (mm)</label><input name="customHeight" type="number" min="10" max="120" value="45"></div></div></div>',
 '<div class="form-row"><div class="field"><label>Resolution (DPI)</label><input name="dpi" type="number" min="72" max="600" value="300" required></div><div class="field"><label>Print paper</label><select name="paper"><option value="4x6">4 × 6 inch</option><option value="5x7">5 × 7 inch</option><option value="a4">A4</option></select></div></div>',
 '<div class="field"><label>Kitni copies print karni hain?</label><input name="copies" type="number" min="1" max="200" value="'+(multi?'12':'6')+'" required><small class="passport-hint">Sheet capacity paper, photo size aur DPI ke hisaab se calculate hogi.</small></div>',
 '<div class="form-row"><div class="field"><label>Background</label><select name="background"><option value="#ffffff">White</option><option value="#eaf4ff">Light blue</option><option value="#f0f0f0">Light grey</option></select></div><div class="field"><label>Zoom: <span id="photoZoomValue">100%</span></label><input name="zoom" type="range" min="100" max="200" value="100"></div></div>',
 '<div class="form-row"><div class="field"><label>Horizontal framing: <span id="photoHorizontalPositionValue">50%</span></label><input name="horizontalPosition" type="range" min="0" max="100" value="50"></div><div class="field"><label>Vertical framing: <span id="photoPositionValue">50%</span></label><input name="position" type="range" min="0" max="100" value="50"></div></div>',
 '<div class="passport-capacity" id="passportCapacity">Photo upload karein, sheet capacity yahan dikhegi.</div>',
 '<button class="primary-action" type="submit">Create print-ready photo sheet</button>',
 '<p class="tool-hint">Print karte waqt paper size sahi chunein aur Scale / Page sizing ko Actual size (100%) rakhein.</p></form>'
 ].join('');
};
function getLayout(form){
 const key=form.elements.preset.value;
 const size=key==='custom'?{width:Number(form.elements.customWidth.value),height:Number(form.elements.customHeight.value)}:(presets[key]||presets.india);
 const dpi=Number(form.elements.dpi.value);
 const paperKey=form.elements.paper.value;
 const paper=paperKey==='a4'?{name:'A4',width:210/25.4*dpi,height:297/25.4*dpi}:paperKey==='5x7'?{name:'5 × 7 inch',width:5*dpi,height:7*dpi}:{name:'4 × 6 inch',width:4*dpi,height:6*dpi};
 const pw=Math.round(size.width/25.4*dpi),ph=Math.round(size.height/25.4*dpi),margin=Math.max(4,Math.round(dpi*.08)),gap=Math.max(2,Math.round(dpi*.06));
 const cols=Math.max(0,Math.floor((paper.width-2*margin+gap)/(pw+gap))),rows=Math.max(0,Math.floor((paper.height-2*margin+gap)/(ph+gap)));
 return {size,dpi,paper,pw,ph,margin,gap,cols,rows,capacity:cols*rows};
}
function refreshCapacity(form){
 const node=form.querySelector('#passportCapacity');if(!node)return;
 const l=getLayout(form),copies=Number(form.elements.copies.value)||1;
 if(!l.capacity||l.paper.width*l.paper.height>18000000||l.pw*l.ph>12000000){node.textContent='Is size / DPI par sheet fit nahi ho rahi. Photo size ya DPI kam karein.';return;}
 const pages=Math.ceil(copies/l.capacity);
 node.innerHTML='<strong>'+l.capacity+' photos per sheet</strong><span>'+copies+' copies ke liye '+pages+' '+(pages===1?'sheet':'sheets')+' chahiye · '+l.paper.name+' · '+l.dpi+' DPI</span><span>Photo: '+l.size.width+' × '+l.size.height+' mm ('+l.pw+' × '+l.ph+' px)</span>';
}
function draw(form,image,ctx,x,y,w,h){
 drawPortraitCrop(ctx,image,x,y,w,h,Number(form.elements.zoom.value)/100,Number(form.elements.horizontalPosition.value)/100,Number(form.elements.position.value)/100,form.elements.background.value);
}
async function makeSmartPhotoSheet(form){
 const files=Array.from(form.elements.photo.files||[]);
 if(!files.length||files.length>15)throw new Error('1 se 15 photos select karein.');
 if(files.some(f=>!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>25*1024*1024))throw new Error('JPG, PNG ya WebP photo 25 MB tak select karein.');
 const copies=Number(form.elements.copies.value),l=getLayout(form);
 if(!Number.isInteger(copies)||copies<1||copies>200)throw new Error('Copies 1 se 200 ke beech enter karein.');
 if(!l.capacity||l.paper.width*l.paper.height>18000000||l.pw*l.ph>12000000)throw new Error('Is layout ke liye DPI kam karein ya photo size badlein.');
 const loaded=[];
 try{
  for(const file of files)loaded.push(await loadImage(file));
  const downloads=[];let remaining=copies,page=0;
  while(remaining>0){
   const canvas=document.createElement('canvas');canvas.width=Math.round(l.paper.width);canvas.height=Math.round(l.paper.height);
   const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Print preview canvas available nahi hai.');
   ctx.fillStyle=form.elements.background.value;ctx.fillRect(0,0,canvas.width,canvas.height);
   const count=Math.min(remaining,l.capacity);
   for(let i=0;i<count;i++){
    const col=i%l.cols,row=Math.floor(i/l.cols),x=l.margin+col*(l.pw+l.gap),y=l.margin+row*(l.ph+l.gap);
    draw(form,loaded[files.length===1?0:(page*l.capacity+i)%loaded.length].image,ctx,x,y,l.pw,l.ph);
   }
   const blob=await addJpegResolution(await canvasToBlob(canvas,'image/jpeg',.95),l.dpi);
   downloads.push({blob,name:'passport-photo-sheet-'+(page+1)+'.jpg',label:'Download sheet '+(page+1)+' · '+formatBytes(blob.size)});
   if(page===0){const preview=form.querySelector('#photoPreview'),scale=Math.min(1,520/canvas.width);preview.width=Math.round(canvas.width*scale);preview.height=Math.round(canvas.height*scale);preview.getContext('2d').drawImage(canvas,0,0,preview.width,preview.height);preview.hidden=false;}
   remaining-=count;page++;
  }
  const single=document.createElement('canvas');single.width=l.pw;single.height=l.ph;draw(form,loaded[0].image,single.getContext('2d'),0,0,l.pw,l.ph);
  const one=await addJpegResolution(await canvasToBlob(single,'image/jpeg',.95),l.dpi);
  downloads.unshift({blob:one,name:'passport-photo-single.jpg',label:'Download single photo · '+formatBytes(one.size)});
  showDownloads('Passport photo sheet ready',copies+' copies · '+page+' sheets · '+l.capacity+' photos per sheet · '+l.paper.name+' · '+l.dpi+' DPI · each photo '+l.size.width+' × '+l.size.height+' mm. Print at Actual size / 100%.',downloads);
 }finally{loaded.forEach(item=>URL.revokeObjectURL(item.url));}
}
makePhotoSheet=makeSmartPhotoSheet;
document.addEventListener('change',async event=>{
 const form=event.target.closest('.passport-photo-form');if(!form)return;
 if(event.target.name==='preset')form.querySelector('#passportCustomSize').hidden=event.target.value!=='custom';
 if(event.target.name==='photo'&&event.target.files[0]){
  const status=form.querySelector('#faceStatus');
  try{
   const item=await loadImage(event.target.files[0]),l=getLayout(form),canvas=form.querySelector('#photoPreview'),width=Math.min(220,l.pw),height=Math.round(width*l.ph/l.pw);
   canvas.width=width;canvas.height=height;draw(form,item.image,canvas.getContext('2d'),0,0,width,height);canvas.hidden=false;URL.revokeObjectURL(item.url);
   if('FaceDetector' in window){try{const bitmap=await createImageBitmap(event.target.files[0]);const detector=new FaceDetector({fastMode:true,maxDetectedFaces:1});let faces=[];try{faces=await detector.detect(bitmap);}finally{bitmap.close();}status.textContent=faces.length?'Face detected. Crop check karein aur framing adjust karein.':'Face detect nahi hua; manual framing use karein.';}catch(_){status.textContent='Smart face detection available nahi; manual framing use karein.';}}
   else status.textContent='Manual framing available; face detection is browser mein supported nahi.';
  }catch(_){status.textContent='Photo preview load nahi hua. Doosri image try karein.';}
 }
 refreshCapacity(form);
});
document.addEventListener('input',event=>{
 const form=event.target.closest('.passport-photo-form');if(!form)return;
 const ids={zoom:'photoZoomValue',horizontalPosition:'photoHorizontalPositionValue',position:'photoPositionValue'};
 if(ids[event.target.name])form.querySelector('#'+ids[event.target.name]).textContent=event.target.value+'%';
 refreshCapacity(form);
});
document.addEventListener('submit',event=>{
 const form=event.target.closest('.passport-photo-form');if(!form)return;
 event.preventDefault();event.stopImmediatePropagation();runAsyncTool(form,()=>makeSmartPhotoSheet(form));
},true);
toolUsageGuides.set('photo-maker',['Photo upload karein aur size select karein: 35×45 mm, 2×2 inch, 50×70 mm, 33×48 mm ya custom.','DPI, paper size aur copies set karein; tool ek sheet par photo count aur required sheets batayega.','Preview check karein, sheet download karein aur printer mein Actual size / 100% select karein.']);
toolUsageGuides.set('ai-passport-photo',['Portrait photo upload karein; supported browser mein face detection status dekhein.','Photo size, DPI, paper, copies aur framing set karein.','Preview check karke single photo aur print sheet download karein.']);
toolUsageGuides.set('ai-multi-passport-photo',['Ek ya kai photos upload karein (15 tak).','Required copies, photo size, DPI aur paper set karein.','Capacity aur sheets count dekhein, phir print sheets download karein.']);
renderTools();renderConverters();
})();