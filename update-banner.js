(function(){
  'use strict';
  const badge=document.getElementById('siteUpdateBadge');
  const panel=document.getElementById('siteUpdatePanel');
  if(!badge||!panel)return;
  const seenKey='ae-csc-last-seen-update';
  const title=document.getElementById('siteUpdateTitle');
  const message=document.getElementById('siteUpdateMessage');
  const date=document.getElementById('siteUpdateDate');
  const closeButton=document.getElementById('siteUpdateClose');
  const readButton=document.getElementById('siteUpdateRead');
  function closePanel(){panel.hidden=true;badge.setAttribute('aria-expanded','false')}
  function markRead(version){try{localStorage.setItem(seenKey,version)}catch(_){}badge.hidden=true;closePanel()}
  badge.addEventListener('click',function(){panel.hidden=!panel.hidden;badge.setAttribute('aria-expanded',String(!panel.hidden))});
  closeButton.addEventListener('click',closePanel);
  readButton.addEventListener('click',function(){markRead(badge.dataset.version||'')});
  document.addEventListener('click',function(event){if(!panel.hidden&&!panel.contains(event.target)&&!badge.contains(event.target))closePanel()});
  document.addEventListener('keydown',function(event){if(event.key==='Escape')closePanel()});
  fetch('./updates.json?check='+Date.now(),{cache:'no-store'})
    .then(function(response){if(!response.ok)throw new Error('Update info unavailable');return response.json()})
    .then(function(update){
      if(!update||!update.version)return;
      let seen='';try{seen=localStorage.getItem(seenKey)||''}catch(_){}
      if(seen===String(update.version))return;
      badge.dataset.version=String(update.version);
      title.textContent=update.title||'Website updated';
      message.textContent=update.message||'New features and improvements are ready.';
      date.textContent=update.date?('Updated: '+update.date):'';
      badge.hidden=false;
    })
    .catch(function(error){console.info('CSC Toolkit update banner:',error.message)});
})();