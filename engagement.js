(function () {
  'use strict';
  const KEY = 'csc-toolkit-engagement-v1';
  const FAV_KEY = 'csc-toolkit-favorites';
  const defaults = { history: [], searches: [], days: [], achievements: [] };
  const read = () => { try { return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return { ...defaults }; } };
  let data = read();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (error) { console.warn('Engagement data could not be saved.', error); } };
  const escape = value => String(value || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const localDate = date => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  const today = () => localDate(new Date());
  const addAchievement = (id, label) => { if (!data.achievements.includes(id)) data.achievements.push(id); };
  function currentStreak() {
    const days = [...new Set(data.days)].sort().reverse();
    if (!days.length) return 0;
    const cursor = new Date(); cursor.setHours(12,0,0,0);
    if (days[0] !== today()) cursor.setDate(cursor.getDate() - 1);
    let streak = 0;
    for (const day of days) { const expected = localDate(cursor); if (day !== expected) break; streak++; cursor.setDate(cursor.getDate() - 1); }
    return streak;
  }
  function recordTool(id, name) {
    if (!id || !name) return;
    data.history = [{ id, name, at: Date.now() }, ...data.history.filter(x => x.id !== id)].slice(0, 20);
    if (!data.days.includes(today())) data.days.push(today());
    data.days = data.days.slice(-60);
    if (data.history.length >= 1) addAchievement('first-tool', 'First tool');
    if (data.history.length >= 5) addAchievement('five-tools', 'Explorer');
    if (data.history.length >= 10) addAchievement('ten-tools', 'Power user');
    const streak = currentStreak();
    if (streak >= 3) addAchievement('three-days', '3-day streak');
    if (streak >= 7) addAchievement('seven-days', '7-day streak');
    save(); renderDashboard();
  }
  function favorites() { try { const v=JSON.parse(localStorage.getItem(FAV_KEY)||'[]'); return Array.isArray(v)?v:[]; } catch { return []; } }
  function renderDashboard() {
    const history = document.getElementById('engagementHistory');
    const fav = document.getElementById('engagementFavorites');
    const achievements = document.getElementById('engagementAchievements');
    const count = document.getElementById('engagementUsageCount');
    const streak = document.getElementById('engagementActiveDays');
    if (!history) return;
    count.textContent = String(data.history.length);
    streak.textContent = String(data.days.length);
    history.innerHTML = data.history.length ? data.history.slice(0,6).map(x => `<button class="engagement-item" type="button" data-eng-open="${escape(x.id)}"><span>${escape(x.name)}</span><small>${new Date(x.at).toLocaleDateString()}</small></button>`).join('') : '<p class="engagement-muted">Abhi koi tool history nahi hai. Tool open karte hi yahan dikhega.</p>';
    const ids=favorites();
    fav.innerHTML = ids.length ? ids.slice(0,8).map(id => `<button class="engagement-chip" type="button" data-eng-open="${escape(id)}">${escape(id.replace(/-/g,' '))}</button>`).join('') : '<p class="engagement-muted">Favorite tools ko heart se save karein.</p>';
    const labels={'first-tool':'First tool opened','five-tools':'5 tools explored','ten-tools':'10 tools explored','three-days':'Active on 3 days','seven-days':'7-day streak'};
    achievements.innerHTML = Object.entries(labels).map(([id,label]) => `<span class="engagement-badge ${data.achievements.includes(id)?'earned':''}">${data.achievements.includes(id)?'✓':'☆'} ${label}</span>`).join('');
    const searchList=document.getElementById('engagementRecentSearches');
    if(searchList) searchList.innerHTML=data.searches.length?data.searches.slice(0,5).map(q=>`<button class="engagement-chip" type="button" data-eng-search="${escape(q)}">${escape(q)}</button>`).join(''):'<span class="engagement-muted">Search history yahan aayegi.</span>';
  }
  function insertSections() {
    const hero=document.querySelector('.hero');
    const tools=document.getElementById('tools');
    if (hero && tools && !document.getElementById('engagementDashboard')) {
      const section=document.createElement('section');
      section.id='engagementDashboard'; section.className='engagement-section';
      section.innerHTML=`
        <div class="section-heading"><div><div class="section-kicker">YOUR PERSONAL WORKSPACE</div><h2>Aapka dashboard, <span>aapka kaam.</span></h2></div><button class="engagement-refresh" id="engagementRefresh" type="button">Refresh</button></div>
        <div class="engagement-stats"><article><strong id="engagementUsageCount">0</strong><span>Recent tools</span></article><article><strong id="engagementActiveDays">0</strong><span>Active days on this device</span></article><article><strong id="engagementFavoriteCount">0</strong><span>Saved tools</span></article></div>
        <div class="engagement-columns"><article class="engagement-panel"><h3>Recently used</h3><div id="engagementHistory"></div></article><article class="engagement-panel"><h3>Favorites</h3><div id="engagementFavorites"></div></article><article class="engagement-panel"><h3>Achievements</h3><div id="engagementAchievements"></div></article></div>
        <article class="engagement-panel engagement-search-panel"><h3>Recent searches</h3><div id="engagementRecentSearches"></div></article>
      `;
      hero.insertAdjacentElement('afterend',section);
    }
    const feedback=document.getElementById('feedback');
    const subscription=document.getElementById('subscription');
    if(feedback && subscription && !document.getElementById('featureRequests')) {
      const section=document.createElement('section'); section.id='featureRequests'; section.className='engagement-section feature-request-section';
      section.innerHTML=`
        <div class="section-heading"><div><div class="section-kicker">HELP US BUILD</div><h2>Agla kaunsa tool? <span>Aap vote karein.</span></h2><p>Apna idea submit karein ya doosre users ke ideas ko vote dein.</p></div><button id="refreshFeatureRequests" class="engagement-refresh" type="button">Refresh ideas</button></div>
        <div class="request-layout"><form id="featureRequestForm" class="engagement-panel"><h3>Request a tool</h3><label>Tool ka naam<input name="title" minlength="5" maxlength="100" required placeholder="Jaise: PDF OCR Hindi"></label><label>Category<select name="category"><option value="pdf">PDF</option><option value="photo">Photo</option><option value="document">Document</option><option value="calculator">Calculator</option><option value="converter">Converter</option><option value="other">Other</option></select></label><label>Is tool se kya kaam hona chahiye?<textarea name="description" minlength="10" maxlength="1000" required rows="4" placeholder="Feature ka use aur expected result batayein"></textarea></label><button class="primary-action" type="submit">Submit request</button><p id="featureRequestStatus" class="engagement-muted" role="status"></p></form><div class="engagement-panel"><h3>Community ideas</h3><div id="featureRequestList"><p class="engagement-muted">Ideas load ho rahe hain...</p></div></div></div>
      `;
      feedback.insertAdjacentElement('afterend',section);
    }
    const service=document.getElementById('csc-services');
    if(service && !document.getElementById('templateLibrary')) {
      const section=document.createElement('section'); section.id='templateLibrary'; section.className='engagement-section';
      section.innerHTML=`
        <div class="section-heading"><div><div class="section-kicker">READY-TO-USE DOCUMENTS</div><h2>CSC Templates <span>Library.</span></h2><p>Common applications aur print-ready drafts ke liye existing tools ek jagah.</p></div></div>
        <div class="template-grid">
          <button type="button" data-template-tool="resume-maker"><b>Resume / CV</b><span>Professional resume banayein</span></button>
          <button type="button" data-template-tool="application-maker"><b>Application Letter</b><span>Office ke liye application draft</span></button>
          <button type="button" data-template-tool="bank-application"><b>Bank Application</b><span>Bank request letter draft</span></button>
          <button type="button" data-template-tool="affidavit-maker"><b>Affidavit Draft</b><span>Editable declaration draft</span></button>
          <button type="button" data-template-tool="biodata-maker"><b>Marriage Biodata</b><span>Personal biodata draft</span></button>
          <button type="button" data-template-tool="poster-maker"><b>Poster Maker</b><span>Poster text preview</span></button>
        </div><p class="engagement-muted">Legal, bank aur government drafts official approval nahi hote. Details verify karein aur official portal se hi submit karein.</p>
      `;
      service.insertAdjacentElement('afterend',section);
    }
  }
  function openTool(id) {
    const btn=document.querySelector(`[data-open="${CSS.escape(id)}"]`);
    if(btn) btn.click();
    else {
      const input=document.getElementById('searchInput');
      if(input){ input.value=id.replace(/-/g,' '); input.dispatchEvent(new Event('input',{bubbles:true})); document.getElementById('tools')?.scrollIntoView({behavior:'smooth'}); }
    }
  }
  function wire() {
    document.addEventListener('click',event=>{
      const open=event.target.closest('[data-open]');
      if(open) window.__cscPendingTool={id:open.dataset.open,name:open.closest('.tool-card')?.querySelector('h3')?.textContent || open.dataset.open};
      const quick=event.target.closest('[data-eng-open],[data-template-tool]');
      if(quick){ event.preventDefault(); openTool(quick.dataset.engOpen || quick.dataset.templateTool); }
      const search=event.target.closest('[data-eng-search]');
      if(search){const input=document.getElementById('searchInput');if(input){input.value=search.dataset.engSearch;input.dispatchEvent(new Event('input',{bubbles:true}));document.getElementById('tools')?.scrollIntoView({behavior:'smooth'});}}
    },true);
    const modal=document.getElementById('toolModal');
    if(modal){new MutationObserver(()=>{
      if(!modal.hidden && window.__cscPendingTool){const t=window.__cscPendingTool;window.__cscPendingTool=null;recordTool(t.id,document.getElementById('modalTitle')?.textContent || t.name);}
    }).observe(modal,{attributes:true,attributeFilter:['hidden']});}
    const search=document.getElementById('searchInput');
    if(search){let previous='';search.addEventListener('change',()=>{const q=search.value.trim();if(q && q!==previous){previous=q;data.searches=[q,...data.searches.filter(x=>x.toLowerCase()!==q.toLowerCase())].slice(0,10);save();renderDashboard();}});}
    document.addEventListener('keydown',event=>{if(event.key==='/' && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){event.preventDefault();search?.focus();}});
    document.getElementById('engagementRefresh')?.addEventListener('click',renderDashboard);
    document.getElementById('featureRequestForm')?.addEventListener('submit',async event=>{
      event.preventDefault();const form=event.currentTarget;const status=document.getElementById('featureRequestStatus');const button=form.querySelector('button[type="submit"]');button.disabled=true;status.textContent='Submitting...';
      try{const auth=window.CSCToolkitAuth;if(!auth)throw new Error('Account service available nahi hai.');const fd=new FormData(form);await auth.submitFeatureRequest({title:fd.get('title'),description:fd.get('description'),category:fd.get('category')});form.reset();status.textContent='Request submit ho gayi. Dhanyavaad!';await loadRequests();}
      catch(error){status.textContent=error.message||'Request submit nahi ho saki.';if(/login/i.test(status.textContent))window.CSCToolkitAuth?.openLogin?.();}
      finally{button.disabled=false;}
    });
    document.getElementById('refreshFeatureRequests')?.addEventListener('click',loadRequests);
    window.addEventListener('csc-auth-updated',loadRequests);
    loadRequests();
  }
  async function loadRequests(){
    const list=document.getElementById('featureRequestList');if(!list)return;
    try{const auth=window.CSCToolkitAuth;if(!auth?.listFeatureRequests)throw new Error('Feature request service load nahi hua.');const items=await auth.listFeatureRequests();
      list.innerHTML=items.length?items.map(item=>`<article class="feature-request-item"><div><b>${escape(item.title)}</b><p>${escape(item.description)}</p><small>${escape(item.category)} · ${escape(item.status.replace('_',' '))}</small></div><button type="button" class="vote-button ${item.user_has_voted?'voted':''}" data-vote-id="${escape(item.id)}" data-voted="${item.user_has_voted?'true':'false'}">▲ <span>${Number(item.vote_count)||0}</span></button></article>`).join(''):'<p class="engagement-muted">Abhi koi request nahi hai. Pehla idea aap submit karein!</p>';
    }catch(error){list.innerHTML=`<p class="engagement-muted">${escape(error.message)}. Login ke baad dobara refresh karein.</p>`;}
  }
  document.addEventListener('click',async event=>{
    const button=event.target.closest('[data-vote-id]');if(!button)return;button.disabled=true;
    try{const auth=window.CSCToolkitAuth;if(!auth?.toggleFeatureRequestVote)throw new Error('Voting service available nahi hai.');const count=await auth.toggleFeatureRequestVote(button.dataset.voteId,button.dataset.voted==='true');button.querySelector('span').textContent=String(count);button.dataset.voted=button.dataset.voted==='true'?'false':'true';button.classList.toggle('voted',button.dataset.voted==='true');}
    catch(error){if(/login/i.test(error.message))window.CSCToolkitAuth?.openLogin?.();else alert(error.message||'Vote save nahi hua.');}
    finally{button.disabled=false;}
  });
  insertSections();wire();renderDashboard();
  const favCount=document.getElementById('engagementFavoriteCount');if(favCount){const update=()=>favCount.textContent=String(favorites().length);update();document.getElementById('savedButton')?.addEventListener('click',()=>setTimeout(update,0));document.getElementById('favoritesFilter')?.addEventListener('click',()=>setTimeout(update,0));}
  window.addEventListener('storage',event=>{if(event.key===FAV_KEY||event.key===KEY)renderDashboard();});
})();
