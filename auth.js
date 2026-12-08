(function () {
  const config = window.CSC_TOOLKIT_CONFIG || {};
  const modal = document.getElementById('authModal');
  const message = document.getElementById('authMessage');
  const accountButton = document.getElementById('accountButton');
  const subscriptionStatus = document.getElementById('subscriptionStatus');
  const trialExpiredStatus = document.getElementById('trialExpiredStatus');
  const trialExpiredScreen = document.getElementById('trialExpiredScreen');
  const authForm = document.getElementById('authForm');
  const authTitle = document.getElementById('authTitle');
  const authDescription = document.getElementById('authDescription');
  const authNameField = document.getElementById('authNameField');
  const authNameInput = document.getElementById('authName');
  const authEmailInput = document.getElementById('authEmail');
  const authEmailField = document.getElementById('authEmailField');
  const authPasswordInput = document.getElementById('authPassword');
  const authPasswordField = document.getElementById('authPasswordField');
  const authPasswordConfirmField = document.getElementById('authPasswordConfirmField');
  const authPasswordConfirmInput = document.getElementById('authPasswordConfirm');
  const authSubmitButton = document.getElementById('authSubmitButton');
  const resendConfirmationButton = document.getElementById('resendConfirmationButton');
  const forgotPasswordButton = document.getElementById('authForgotPasswordButton');
  const authTabs = document.getElementById('authTabs');
  const authSocialOptions = document.getElementById('authSocialOptions');
  const authLoginTab = document.getElementById('authLoginTab');
  const authSignupTab = document.getElementById('authSignupTab');
  const googleAuthButton = document.getElementById('googleAuthButton');
  const githubAuthButton = document.getElementById('githubAuthButton');
  const feedbackForm = document.getElementById('feedbackForm');
  const feedbackStatus = document.getElementById('feedbackStatus');
  const feedbackSubmit = document.getElementById('feedbackSubmit');
  const ownerFeedbackInbox = document.getElementById('ownerFeedbackInbox');
  const ownerFeedbackRefresh = document.getElementById('ownerFeedbackRefresh');
  const ownerFeedbackList = document.getElementById('ownerFeedbackList');
  const ownerFeedbackStatus = document.getElementById('ownerFeedbackStatus');
  const ownerUserManagement = document.getElementById('ownerUserManagement');
  const ownerUsersRefresh = document.getElementById('ownerUsersRefresh');
  const ownerUserList = document.getElementById('ownerUserList');
  const ownerUsersStatus = document.getElementById('ownerUsersStatus');
  const ownerInviteForm = document.getElementById('ownerInviteForm');
  const ownerInviteName = document.getElementById('ownerInviteName');
  const ownerInviteEmail = document.getElementById('ownerInviteEmail');
  const ownerInviteSubmit = document.getElementById('ownerInviteSubmit');
  const ownerInviteStatus = document.getElementById('ownerInviteStatus');
  const activityStatus = document.getElementById('activityStatus');
  const activityPublicOptIn = document.getElementById('activityPublicOptIn');
  const saveActivityConsentButton = document.getElementById('saveActivityConsent');
  let supabase = null;
  let currentUser = null;
  let authMode = 'login';
  let consentLoadGeneration = 0;
  let activityConsent = { public_display: false };

  const configured = Boolean(
    config.supabaseUrl
    && config.supabaseAnonKey
    && window.supabase
    && typeof window.supabase.createClient === 'function'
  );

  function showMessage(text, isError = false) {
    message.textContent = text;
    message.hidden = false;
    message.classList.toggle('error', isError);
  }

  function authErrorMessage(error) {
    const details = error instanceof Error ? error.message : '';
    if (details.includes('Invalid login credentials')) return 'Email ya password sahi nahi hai.';
    return details || 'Account request complete nahi ho saki. Dobara try karein.';
  }

  function setAuthMode(mode) {
    authMode = mode;
    const isSignup = mode === 'signup';
    const isForgot = mode === 'forgot';
    const isRecovery = mode === 'recovery';
    const isPasswordReset = isForgot || isRecovery;
    authNameField.hidden = !isSignup;
    authNameInput.required = isSignup;
    authEmailField.hidden = isRecovery;
    authEmailInput.required = !isRecovery;
    authPasswordField.hidden = isForgot;
    authPasswordInput.required = !isForgot;
    authPasswordInput.autocomplete = isSignup || isRecovery ? 'new-password' : 'current-password';
    authPasswordConfirmField.hidden = !isRecovery;
    authPasswordConfirmInput.required = isRecovery;
    authTabs.hidden = isPasswordReset;
    authSocialOptions.hidden = isPasswordReset;
    forgotPasswordButton.hidden = mode !== 'login';
    authTitle.textContent = isSignup ? 'Create your account'
      : isForgot ? 'Reset your password'
        : isRecovery ? 'Set a new password'
          : 'Welcome back';
    authDescription.textContent = isSignup
      ? 'Account banane ke baad email confirm karke login karein.'
      : isForgot
        ? 'Apne account ka email dalein. Password reset link aapko email par bheja jayega.'
        : isRecovery
          ? 'Apna naya password set karein.'
          : 'Apne account me login karein, ya naya account banayein.';
    authSubmitButton.textContent = isSignup ? 'Create account'
      : isForgot ? 'Reset link bhejein'
        : isRecovery ? 'Naya password save karein'
          : 'Login';
    authLoginTab.classList.toggle('active', !isSignup);
    authSignupTab.classList.toggle('active', isSignup);
    authLoginTab.setAttribute('aria-selected', String(mode === 'login'));
    authSignupTab.setAttribute('aria-selected', String(isSignup));
    message.hidden = true;
    resendConfirmationButton.hidden = true;
  }

  function openAuth() {
    setAuthMode('login');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    authEmailInput.focus();
  }

  function closeAuth() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function setStatus(element, text, isError = false) {
    element.textContent = text;
    element.hidden = false;
    element.classList.toggle('error', isError);
  }

  async function loadOwnerFeedback() {
    const isOwner = currentUser?.app_metadata?.role === 'owner';
    ownerFeedbackInbox.hidden = !isOwner;
    if (!isOwner || !supabase) {
      ownerFeedbackList.replaceChildren();
      return;
    }

    const ownerUserId = currentUser.id;
    ownerFeedbackRefresh.disabled = true;
    setStatus(ownerFeedbackStatus, 'Feedback load ho raha hai...');
    try {
      const { data, error } = await supabase.from('feedback_messages')
        .select('id, category, message, reply_email, created_at')
        .order('created_at', { ascending: false })
        .limit(50);
      if (error) throw error;
      if (currentUser?.id !== ownerUserId || currentUser?.app_metadata?.role !== 'owner') return;

      ownerFeedbackList.replaceChildren();
      if (!data.length) {
        setStatus(ownerFeedbackStatus, 'Abhi koi feedback nahi aaya hai.');
        return;
      }

      data.forEach(item => {
        const card = document.createElement('article');
        card.className = 'owner-feedback-card';
        const heading = document.createElement('strong');
        heading.textContent = item.category;
        const date = document.createElement('time');
        const timestamp = new Date(item.created_at);
        date.textContent = Number.isNaN(timestamp.getTime()) ? '' : timestamp.toLocaleString();
        const messageText = document.createElement('p');
        messageText.textContent = item.message;
        card.append(heading, date, messageText);
        if (item.reply_email) {
          const replyEmail = document.createElement('p');
          replyEmail.className = 'owner-feedback-email';
          replyEmail.textContent = `Reply email: ${item.reply_email}`;
          card.append(replyEmail);
        }
        ownerFeedbackList.append(card);
      });
      setStatus(ownerFeedbackStatus, `${data.length} recent feedback message${data.length === 1 ? '' : 's'} loaded.`);
    } catch (error) {
      console.error('Could not load owner feedback inbox.', error);
      setStatus(ownerFeedbackStatus, error.message || 'Feedback inbox load nahi ho saka.', true);
    } finally {
      ownerFeedbackRefresh.disabled = false;
    }
  }

  ownerFeedbackRefresh.addEventListener('click', loadOwnerFeedback);
  async function ownerUserAdminRequest(payload) {
    if (currentUser?.app_metadata?.role !== 'owner') throw new Error('Owner-only access. Permission denied.');
    const token = await getAccessToken();
    const response = await fetch(config.supabaseUrl + '/functions/v1/owner-user-admin', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify(payload)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'Request failed (' + response.status + ')');
    return result;
  }

  async function loadOwnerUsers() {
    if (currentUser?.app_metadata?.role !== 'owner' || !supabase) { ownerUserList.replaceChildren(); return; }
    const ownerId = currentUser.id;
    ownerUsersRefresh.disabled = true;
    setStatus(ownerUsersStatus, 'Registered users load ho rahe hain...');
    try {
      const result = await ownerUserAdminRequest({ action: 'list', page: 1 });
      if (currentUser?.id !== ownerId || currentUser?.app_metadata?.role !== 'owner') return;
      ownerUserList.replaceChildren();
      (result.users || []).forEach(user => {
        const card = document.createElement('article'); card.className = 'owner-user-card';
        const identity = document.createElement('div'); identity.className = 'owner-user-identity';
        const name = document.createElement('strong'); name.textContent = user.name || user.email || 'Unnamed user';
        const email = document.createElement('span'); email.textContent = user.email || 'Email unavailable'; identity.append(name, email);
        const meta = document.createElement('div'); meta.className = 'owner-user-meta';
        const status = document.createElement('span'); status.textContent = user.is_owner ? 'Owner' : (user.confirmed ? 'Active account' : 'Invitation pending');
        const joined = document.createElement('time'); const date = new Date(user.created_at);
        joined.textContent = Number.isNaN(date.getTime()) ? '' : 'Joined ' + date.toLocaleDateString();
        meta.append(status, joined); card.append(identity, meta); ownerUserList.append(card);
      });
      setStatus(ownerUsersStatus, (result.users || []).length + ' accounts loaded (first page, up to 100).');
    } catch (error) { console.error('Could not load owner user list.', error); setStatus(ownerUsersStatus, error.message || 'User list load nahi ho saki.', true); }
    finally { ownerUsersRefresh.disabled = false; }
  }

  ownerUsersRefresh.addEventListener('click', loadOwnerUsers);
  ownerInviteForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (currentUser?.app_metadata?.role !== 'owner') { setStatus(ownerInviteStatus, 'Owner-only access. Permission denied.', true); return; }
    ownerInviteSubmit.disabled = true; ownerInviteSubmit.textContent = 'Sending invitation...';
    try {
      const result = await ownerUserAdminRequest({ action: 'invite', name: ownerInviteName.value.trim(), email: ownerInviteEmail.value.trim() });
      ownerInviteForm.reset();
      setStatus(ownerInviteStatus, 'Invitation email request sent to ' + (result.user?.email || 'the user') + '. User ko email se account setup karna hoga.');
      await loadOwnerUsers();
    } catch (error) { console.error('Could not invite user.', error); setStatus(ownerInviteStatus, error.message || 'Invitation send nahi ho paya.', true); }
    finally { ownerInviteSubmit.disabled = false; ownerInviteSubmit.textContent = 'Send invitation'; }
  });

  if (config.siteActivityEnabled !== true) {
    activityPublicOptIn.disabled = true;
    saveActivityConsentButton.disabled = true;
    const activitySettings = document.querySelector('.activity-settings');
    if (activitySettings) activitySettings.hidden = true;
    activityStatus.hidden = true;
  }
  if (config.feedbackEnabled !== true) {
    feedbackSubmit.disabled = true;
    setStatus(feedbackStatus, 'Feedback service abhi unavailable hai. Kripya baad mein dobara try karein.', true);
  }

  function setSubscriptionStatus(text, isError = false) {
    setStatus(subscriptionStatus, text, isError);
    if (!trialExpiredScreen.hidden) setStatus(trialExpiredStatus, text, isError);
  }

  async function hasActiveSubscription() {
    if (!supabase) throw new Error('Subscription database is not configured.');
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) throw sessionError;
    const user = sessionData.session?.user;
    if (!user) return false;

    const { data, error } = await supabase.from('subscriptions')
      .select('status, current_period_end')
      .eq('user_id', user.id)
      .maybeSingle();
    if (error) throw error;
    const periodEnd = Date.parse(data?.current_period_end || '');
    return data?.status === 'active' && Number.isFinite(periodEnd) && periodEnd > Date.now();
  }

  async function loadActivityConsent() {
    if (!currentUser || !supabase) {
      activityConsent = { public_display: false };
      activityPublicOptIn.checked = false;
      return;
    }

    const userId = currentUser.id;
    const generation = ++consentLoadGeneration;
    const { data, error } = await supabase.from('user_activity_consents')
      .select('public_display, consent_version')
      .eq('user_id', userId)
      .maybeSingle();
    if (error) throw error;
    if (generation !== consentLoadGeneration || !currentUser || currentUser.id !== userId) return;
    activityConsent = data?.consent_version === 'v2'
      ? data
      : { public_display: false };
    activityPublicOptIn.checked = activityConsent.public_display;
  }

  async function getAccessToken() {
    if (!supabase) throw new Error('Supabase authentication is not configured.');
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    let session = data.session;
    if (!session) throw new Error('Pehle apne account me login karein.');
    if (!session.access_token || (session.expires_at && session.expires_at * 1000 <= Date.now() + 60000)) {
      const refreshed = await supabase.auth.refreshSession();
      if (refreshed.error) throw refreshed.error;
      session = refreshed.data.session;
    }
    if (!session?.access_token) throw new Error('Login session refresh nahi ho saka. Dobara login karein.');
    return session.access_token;
  }

  async function responseError(response) {
    const body = await response.text();
    if (!body) return `Request failed (${response.status}).`;
    try {
      const parsed = JSON.parse(body);
      return parsed.error || body;
    } catch {
      return body;
    }
  }

  async function trackToolUsage(toolId, toolName) {
    if (config.siteActivityEnabled !== true || !currentUser || !activityConsent.public_display) return;
    const token = await getAccessToken();
    const response = await fetch(`${config.supabaseUrl}/functions/v1/site-activity`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ event_type: 'tool_use', tool_id: toolId, tool_name: toolName })
    });
    if (!response.ok) throw new Error(await responseError(response));
  }

  window.CSCToolkitAuth = {
    openLogin: openAuth,
    trackToolUsage,
    hasActiveSubscription,
    getAccessToken,
    async saveAiMessage({ prompt, answer, language = 'auto' } = {}) {
      if (!supabase) throw new Error('Supabase authentication configure nahi hai.');
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      const userId = sessionData.session?.user?.id;
      if (!userId) throw new Error('Auto-save ke liye pehle account mein login karein.');
      const cleanPrompt = String(prompt || '').trim();
      const cleanAnswer = String(answer || '').trim();
      if (!cleanPrompt || cleanPrompt.length > 2000) throw new Error('Sawal 1 se 2000 characters ke beech hona chahiye.');
      if (!cleanAnswer || cleanAnswer.length > 8000) throw new Error('AI jawab save limit (8000 characters) se bada hai.');
      const { error } = await supabase.from('ai_saved_messages').insert({
        user_id: userId, prompt: cleanPrompt, answer: cleanAnswer,
        language: String(language || 'auto').slice(0, 20)
      });
      if (error) {
        if (error.code === '42P01' || /ai_saved_messages/i.test(error.message || '')) {
          throw new Error('Saved chats ki database table nahi mili. Supabase mein latest supabase.sql dobara run karein.');
        }
        throw error;
      }
      return true;
    },
    async getSavedAiMessages(limit = 30) {
      if (!supabase) throw new Error('Supabase authentication configure nahi hai.');
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      const userId = sessionData.session?.user?.id;
      if (!userId) throw new Error('Saved chats dekhne ke liye login karein.');
      const { data, error } = await supabase.from('ai_saved_messages')
        .select('id, prompt, answer, language, created_at')
        .eq('user_id', userId).order('created_at', { ascending: false })
        .limit(Math.min(100, Math.max(1, Number(limit) || 30)));
      if (error) throw error;
      return data || [];
    },
    async deleteSavedAiMessage(id) {
      if (!supabase) throw new Error('Supabase authentication configure nahi hai.');
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      const userId = sessionData.session?.user?.id;
      if (!userId) throw new Error('Saved chat delete karne ke liye login karein.');
      const { error } = await supabase.from('ai_saved_messages').delete().eq('id', id).eq('user_id', userId);
      if (error) throw error;
      return true;
    },
    async listFeatureRequests(limit = 30) {
      if (!supabase) throw new Error('Supabase database configure nahi hai.');
      const { data, error } = await supabase.from('feature_requests')
        .select('id, title, description, category, status, vote_count, created_at')
        .order('vote_count', { ascending: false }).order('created_at', { ascending: false })
        .limit(Math.min(50, Math.max(1, Number(limit) || 30)));
      if (error) throw error;
      const { data: sessionData } = await supabase.auth.getSession();
      const userId = sessionData.session?.user?.id;
      let votedIds = [];
      if (userId) {
        const { data: votes, error: voteError } = await supabase.from('feature_request_votes')
          .select('request_id');
        if (voteError) throw voteError;
        votedIds = (votes || []).map(item => item.request_id);
      }
      return (data || []).map(item => ({ ...item, user_has_voted: votedIds.includes(item.id) }));
    },
    async submitFeatureRequest({ title, description, category = 'other' } = {}) {
      if (!supabase) throw new Error('Supabase database configure nahi hai.');
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      const userId = sessionData.session?.user?.id;
      if (!userId) throw new Error('Feature request bhejne ke liye pehle login karein.');
      const cleanTitle = String(title || '').trim();
      const cleanDescription = String(description || '').trim();
      const categories = ['pdf','photo','document','calculator','converter','other'];
      if (cleanTitle.length < 5 || cleanTitle.length > 100) throw new Error('Title 5 se 100 characters ka hona chahiye.');
      if (cleanDescription.length < 10 || cleanDescription.length > 1000) throw new Error('Description 10 se 1000 characters ki honi chahiye.');
      const { error } = await supabase.from('feature_requests').insert({
        user_id: userId, title: cleanTitle, description: cleanDescription,
        category: categories.includes(category) ? category : 'other'
      });
      if (error) throw error;
      return true;
    },
    async toggleFeatureRequestVote(requestId, currentlyVoted) {
      if (!supabase) throw new Error('Supabase database configure nahi hai.');
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      if (!sessionData.session?.user?.id) throw new Error('Vote karne ke liye pehle login karein.');
      const { data, error } = await supabase.rpc(currentlyVoted ? 'unvote_feature_request' : 'vote_feature_request', {
        p_request_id: requestId
      });
      if (error) throw error;
      return Number(data) || 0;
    },
    async isAuthenticated() {
      if (!supabase) return false;
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      return Boolean(data.session?.user);
    },
    async getCurrentUserId() {
      if (!supabase) return null;
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      return data.session?.user?.id || null;
    },
    async getCurrentUserAccess() {
      if (!supabase) return { userId: null, isOwner: false };
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      const user = data.session?.user;
      return {
        userId: user?.id || null,
        isOwner: user?.app_metadata?.role === 'owner'
      };
    },
    async getWorkspaceCloudData() {
      if (!supabase) throw new Error('Supabase database configure nahi hai.');
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      const userId = sessionData.session?.user?.id;
      if (!userId) throw new Error('Cloud sync ke liye pehle login karein.');
      const { data, error } = await supabase.from('csc_workspace_data')
        .select('payload, updated_at').eq('user_id', userId).maybeSingle();
      if (error) throw error;
      return data || null;
    },
    async saveWorkspaceCloudData(payload) {
      if (!supabase) throw new Error('Supabase database configure nahi hai.');
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      const userId = sessionData.session?.user?.id;
      if (!userId) throw new Error('Cloud sync ke liye pehle login karein.');
      if (!payload || typeof payload !== 'object' || Array.isArray(payload)) throw new Error('Workspace backup format invalid hai.');
      if (new TextEncoder().encode(JSON.stringify(payload)).length > 900000) throw new Error('Cloud backup 900 KB se bada hai. Purane records export karke delete karein.');
      const { data, error } = await supabase.from('csc_workspace_data')
        .upsert({ user_id: userId, payload, updated_at: new Date().toISOString() }, { onConflict: 'user_id' })
        .select('updated_at').single();
      if (error) throw error;
      return data;
    },
    async getWorkspaceAdminMetrics() {
      if (!supabase) throw new Error('Supabase database configure nahi hai.');
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      const user = sessionData.session?.user;
      if (user?.app_metadata?.role !== 'owner') throw new Error('Owner-only dashboard. Access denied.');
      const { data, error: metricsError } = await supabase.from('csc_workspace_metrics')
        .select('synced_accounts, receipt_count, ledger_entry_count, crm_contact_count, updated_at')
        .eq('id', true).single();
      if (metricsError) throw metricsError;
      return data;
    },
    async getOrCreateTrialStart(localStartedAt) {
      if (!supabase) throw new Error('Supabase authentication is not configured.');
      const { data, error } = await supabase.rpc('get_or_create_trial_start', {
        p_started_at: Number.isFinite(localStartedAt) && localStartedAt > 0 && localStartedAt <= Date.now()
          ? new Date(localStartedAt).toISOString()
          : null
      });
      if (error) throw error;
      const startedAt = Date.parse(data);
      if (!Number.isFinite(startedAt) || startedAt <= 0) {
        throw new Error('Account trial start time is missing or invalid.');
      }
      return startedAt;
    }
  };

  function updateAccount(session) {
    currentUser = session ? session.user : null;
    const isOwner = currentUser?.app_metadata?.role === 'owner';
    ownerFeedbackInbox.hidden = !isOwner;
    ownerUserManagement.hidden = !isOwner;
    if (isOwner) { loadOwnerFeedback(); loadOwnerUsers(); }
    else { ownerFeedbackList.replaceChildren(); ownerUserList.replaceChildren(); }
    if (currentUser) {
      const metadata = currentUser.user_metadata || {};
      const label = metadata.name || metadata.full_name || currentUser.email || currentUser.phone || 'Account';
      const initials = label.slice(0, 1).toLocaleUpperCase();
      const googleIdentity = currentUser.identities?.find(identity => identity.provider === 'google');
      const identityMetadata = googleIdentity?.identity_data || {};
      const avatarUrl = metadata.avatar_url
        || metadata.picture
        || identityMetadata.avatar_url
        || identityMetadata.picture;
      const avatar = document.createElement('span');
      avatar.className = 'account-avatar';
      if (avatarUrl) {
        const image = document.createElement('img');
        image.src = avatarUrl;
        image.alt = '';
        image.referrerPolicy = 'no-referrer';
        image.addEventListener('error', () => { avatar.textContent = initials; }, { once: true });
        avatar.append(image);
      } else {
        avatar.textContent = initials;
      }
      const accountName = document.createElement('span');
      accountName.className = 'account-name';
      accountName.textContent = label.split('@')[0];
      accountButton.replaceChildren(avatar, accountName);
      accountButton.classList.add('logged-in');
      accountButton.setAttribute('aria-label', `Account menu for ${label}`);
      accountButton.title = currentUser.email || currentUser.phone || label;
    } else {
      accountButton.textContent = 'Login';
      accountButton.classList.remove('logged-in');
      accountButton.setAttribute('aria-label', 'Login or sign up');
      accountButton.removeAttribute('title');
    }
    loadActivityConsent().catch(error => {
      console.error('Could not load activity sharing preferences.', error);
      setStatus(activityStatus, 'Activity sharing settings load nahi hui. Baad me dobara try karein.', true);
    });
    window.dispatchEvent(new CustomEvent('csc-auth-updated', {
      detail: {
        userId: currentUser?.id || null,
        isOwner: currentUser?.app_metadata?.role === 'owner'
      }
    }));
    if (currentUser && new URLSearchParams(window.location.search).has('qr_login')) closeAuth();
    renderMobileQrApproval();
  }

  if (configured) {
    try {
      supabase = window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          storage: window.localStorage,
          storageKey: 'sb-sldgizsowwxvxwqomqpz-auth-token'
        }
      });
      // Subscribe first. Supabase emits INITIAL_SESSION after it has restored
      // persisted storage / processed the OAuth callback. Guard the fallback
      // getSession() result so a stale initial read cannot overwrite a newer
      // SIGNED_IN or INITIAL_SESSION event with null.
      let authEventVersion = 0;
      supabase.auth.onAuthStateChange((event, session) => {
        authEventVersion += 1;
        updateAccount(session);
        if (event === 'PASSWORD_RECOVERY') {
          setAuthMode('recovery');
          modal.hidden = false;
          document.body.style.overflow = 'hidden';
          showMessage('Email link verify ho gaya. Ab naya password set karein.');
          authPasswordInput.focus();
        }
      });
      const initialAuthEventVersion = authEventVersion;
      supabase.auth.getSession()
        .then(({ data, error }) => {
          if (error) throw error;
          if (authEventVersion === initialAuthEventVersion) updateAccount(data.session);
        })
        .catch(error => console.error('Could not restore the Supabase session.', error));
    } catch (error) {
      console.error('Could not initialize Supabase authentication.', error);
    }
  } else {
    accountButton.dataset.unconfigured = 'true';
  }


  // In-app camera QR scanner is intentionally shown only in the installed PWA.
  const appQrLinkTools = document.getElementById('appQrLinkTools');
  const appQrScanButton = document.getElementById('appQrScanButton');
  const appQrScannerWrap = document.getElementById('appQrScannerWrap');
  const appQrScannerStatus = document.getElementById('appQrScannerStatus');
  const appQrScannerClose = document.getElementById('appQrScannerClose');
  let appQrScannerInstance = null;
  let appQrScannerLoading = null;
  const isInstalledApp = window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (appQrLinkTools && isInstalledApp) appQrLinkTools.hidden = false;

  function stopAppQrCamera(keepVisible = false) {
    if (appQrScannerInstance) {
      const scanner = appQrScannerInstance;
      appQrScannerInstance = null;
      scanner.stop().catch(() => {}).finally(() => scanner.clear().catch(() => {}));
    }
    if (appQrScannerWrap && !keepVisible) appQrScannerWrap.hidden = true;
    if (appQrScanButton) appQrScanButton.disabled = false;
  }

  async function loadAppQrScanner() {
    if (window.Html5Qrcode) return;
    if (!appQrScannerLoading) {
      appQrScannerLoading = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/html5-qrcode@2.3.8/html5-qrcode.min.js';
        script.async = true;
        script.onload = () => window.Html5Qrcode ? resolve() : reject(new Error('Camera scanner load nahi hua.'));
        script.onerror = () => reject(new Error('QR scanner library load nahi hui. Internet check karein.'));
        document.head.append(script);
      });
    }
    return appQrScannerLoading;
  }

  let appQrScanHandled = false;
  appQrScanButton?.addEventListener('click', async () => {
    if (!isInstalledApp || appQrScannerInstance) return;
    appQrScanHandled = false;
    appQrScanButton.disabled = true;
    appQrScannerWrap.hidden = false;
    appQrScannerStatus.textContent = 'Camera permission ka wait ho raha hai...';
    try {
      await loadAppQrScanner();
      appQrScannerInstance = new window.Html5Qrcode('appQrScanner');
      await appQrScannerInstance.start(
        { facingMode: 'environment' },
        { fps: 12, qrbox: { width: 230, height: 230 }, aspectRatio: 1 },
        decodedText => {
          if (appQrScanHandled) return;
          let target;
          try { target = new URL(decodedText); } catch {
            appQrScannerStatus.textContent = 'QR padha gaya, lekin link valid nahi hai. Computer wala QR dobara scan karein.';
            return;
          }
          const token = target.searchParams.get('qr_login');
          // The computer QR is deliberately hosted on the canonical Worker URL.
          // The installed PWA may itself have been installed from another origin,
          // so comparing against window.location.origin incorrectly rejects it.
          const trustedOrigins = new Set([
            'https://csc-toolkit--aapake-saath.ar5212773.workers.dev',
            'https://ar5212773-ctrl.github.io'
          ]);
          const isToolkitPage = target.origin === 'https://ar5212773-ctrl.github.io'
            ? target.pathname.startsWith('/csc-toolkit--AAPAKE-SAATH/')
            : target.origin === 'https://csc-toolkit--aapake-saath.ar5212773.workers.dev';
          if (!token || !trustedOrigins.has(target.origin) || !isToolkitPage) {
            appQrScannerStatus.textContent = 'Yeh CSC Toolkit login QR nahi hai. Computer par naya QR generate karke scan karein.';
            return;
          }
          appQrScanHandled = true;
          target.hash = '';
          stopAppQrCamera(true);
          appQrScannerStatus.replaceChildren(document.createTextNode('QR scan ho gaya. Login page kholne ke liye neeche button dabayein.'));
          const openLoginButton = document.createElement('button');
          openLoginButton.type = 'button';
          openLoginButton.className = 'secondary-action';
          openLoginButton.textContent = 'Open Secure Login Page';
          openLoginButton.style.cssText = 'display:block;width:100%;margin-top:10px';
          openLoginButton.addEventListener('click', () => {
            openLoginButton.disabled = true;
            openLoginButton.textContent = 'Login page khul raha hai...';
            window.location.href = target.toString();
          }, { once: true });
          appQrScannerStatus.append(openLoginButton);
        },
        () => {}
      );
      appQrScannerStatus.textContent = 'Camera ready hai. Computer screen par dikh raha QR box ke andar laayein.';
    } catch (error) {
      appQrScannerStatus.textContent = error.message || 'Camera start nahi ho saka. Camera permission allow karein.';
      stopAppQrCamera();
    }
  });
  appQrScannerClose?.addEventListener('click', stopAppQrCamera);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAppQrCamera();
  });

  // QR login: computer displays a short-lived QR; an authenticated phone approves it.
  const qrLoginButton = document.getElementById('qrLoginButton');
  const qrLoginResult = document.getElementById('qrLoginResult');
  const qrLoginCanvas = document.getElementById('qrLoginCanvas');
  const qrLoginStatus = document.getElementById('qrLoginStatus');
  const qrLoginExpiry = document.getElementById('qrLoginExpiry');
  const qrLoginCancel = document.getElementById('qrLoginCancel');
  let qrPollTimer = null;
  let qrPollToken = null;
  let qrRequestToken = null;
  let qrPollBusy = false;
  let qrCountdownTimer = null;
  let qrExpiresAt = 0;

  let mobileQrPanel = null;
  let mobileQrHandled = false;
  async function renderMobileQrApproval() {
    const qrToken = new URLSearchParams(window.location.search).get('qr_login');
    if (!qrToken || mobileQrHandled) return;
    if (!mobileQrPanel) {
      mobileQrPanel = document.createElement('section');
      mobileQrPanel.id = 'mobileQrApproval';
      mobileQrPanel.style.cssText = 'position:fixed;inset:0;z-index:5;background:#f4f6fb;display:grid;place-items:center;padding:22px;font-family:Arial,sans-serif;color:#17233c';
      mobileQrPanel.innerHTML = '<main style="background:#fff;width:min(100%,420px);padding:28px;border-radius:20px;box-shadow:0 14px 50px #17233c20;text-align:center"><div style="font-size:38px;margin-bottom:12px">▦</div><h2 style="margin:0 0 10px">CSC Toolkit Login</h2><p id="mobileQrMessage" style="line-height:1.6">Secure login request verify ho rahi hai...</p><button id="mobileQrApprove" style="display:none;width:100%;padding:14px;border:0;border-radius:12px;background:#6853e8;color:white;font-weight:700;font-size:16px">Confirm Login</button><p id="mobileQrStatus" role="status" style="margin-top:16px"></p></main>';
      document.body.append(mobileQrPanel);
    }
    const msg=mobileQrPanel.querySelector('#mobileQrMessage'), btn=mobileQrPanel.querySelector('#mobileQrApprove'), status=mobileQrPanel.querySelector('#mobileQrStatus');
    if (!currentUser) {
      msg.textContent='Computer par login approve karne ke liye pehle apne CSC Toolkit account mein login karein.';
      btn.style.display='block'; btn.textContent='Login to Continue'; btn.onclick=()=>openAuth();
      status.textContent='Login ke baad yeh page confirm button dikhayega.'; return;
    }
    msg.textContent='Aap ' + (currentUser.email || 'apne account') + ' se computer par login karne ja rahe hain. Agar yeh request aapne hi shuru ki hai, tabhi confirm karein.';
    btn.style.display='block'; btn.textContent='Confirm Login'; btn.disabled=false;
    btn.onclick=async()=>{
      btn.disabled=true; status.textContent='Securely approving...';
      try {
        const accessToken=await getAccessToken();
        const response=await fetch(config.supabaseUrl+'/functions/v1/qr-login',{method:'POST',headers:{'Content-Type':'application/json',apikey:config.supabaseAnonKey,Authorization:'Bearer '+accessToken},body:JSON.stringify({action:'decision',decision:'approve',token:qrToken})});
        const result=await response.json().catch(()=>({}));
        if(!response.ok)throw new Error(result.error||'Login approve nahi ho saka.');
        mobileQrHandled=true; btn.remove(); status.textContent='✓ Login approved! Ab computer par CSC Toolkit apne-aap login ho jayega.';
      } catch(error) { status.textContent=error.message||'Request failed. Dobara try karein.'; btn.disabled=false; }
    };
  }
  function stopQrPolling() {
    if (qrPollTimer) window.clearInterval(qrPollTimer);
    if (qrCountdownTimer) window.clearInterval(qrCountdownTimer);
    qrPollTimer = null;
    qrCountdownTimer = null;
    qrExpiresAt = 0;
    qrPollToken = null;
    qrRequestToken = null;
    qrPollBusy = false;
  }

  function startQrCountdown(expiresAt) {
    qrExpiresAt = Date.parse(expiresAt);
    const render = () => {
      const remaining = Math.max(0, Math.ceil((qrExpiresAt - Date.now()) / 1000));
      const minutes = String(Math.floor(remaining / 60)).padStart(2, '0');
      const seconds = String(remaining % 60).padStart(2, '0');
      qrLoginExpiry.textContent = remaining > 0
        ? 'QR expires in ' + minutes + ':' + seconds
        : 'QR code expire ho gaya. Naya QR banayein.';
      if (remaining <= 0) {
        stopQrPolling();
        qrLoginTitle.textContent = 'QR Login expired';
        qrLoginStatus.textContent = '2 minute poore ho gaye. Dobara naya QR generate karein.';
        qrLoginCanvas.replaceChildren();
        qrLoginCancel.textContent = 'Close';
      }
    };
    if (qrCountdownTimer) window.clearInterval(qrCountdownTimer);
    render();
    qrCountdownTimer = window.setInterval(render, 1000);
  }

  async function pollQrLogin() {
    if (!qrPollToken || qrPollBusy || !supabase) return;
    qrPollBusy = true;
    try {
      const response = await fetch(config.supabaseUrl + '/functions/v1/qr-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: config.supabaseAnonKey },
        body: JSON.stringify({ action: 'status', poll_token: qrPollToken })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'QR login status check nahi ho saka.');
      if (result.status === 'approved' && result.token_hash) {
        stopQrPolling();
        qrLoginStatus.textContent = 'Approval mil gaya. Login complete ho raha hai...';
        const { data, error } = await supabase.auth.verifyOtp({ token_hash: result.token_hash, type: 'magiclink' });
        if (error) throw error;
        if (data.session) {
          updateAccount(data.session);
          qrLoginStatus.textContent = 'Login successful! Aapka account khul gaya hai.';
          qrLoginTitle.textContent = 'Login complete';
          qrLoginCanvas.replaceChildren();
          qrLoginCancel.textContent = 'Close';
        } else {
          throw new Error('Supabase ne login session return nahi ki.');
        }
      } else if (['rejected', 'expired', 'consumed'].includes(result.status)) {
        stopQrPolling();
        qrLoginStatus.textContent = result.status === 'rejected' ? 'Login request reject kar di gayi.' : 'QR Login expire ho gaya. Naya QR banayein.';
        qrLoginTitle.textContent = 'QR Login band';
        qrLoginCanvas.replaceChildren();
        qrLoginCancel.textContent = 'Close';
      }
    } catch (error) {
      console.error('QR login polling failed.', error);
      qrLoginStatus.textContent = error.message || 'QR login check nahi ho saka.';
      stopQrPolling();
    } finally {
      qrPollBusy = false;
    }
  }

  qrLoginButton?.addEventListener('click', async () => {
    if (!configured || !supabase) { showMessage('Supabase setup available nahi hai.', true); return; }
    qrLoginButton.disabled = true;
    qrLoginButton.textContent = 'QR ban raha hai...';
    qrLoginResult.hidden = false;
    qrLoginCanvas.replaceChildren();
    qrLoginStatus.textContent = 'Secure login request banayi ja rahi hai...';
    try {
      if (typeof window.QRCode !== 'function') throw new Error('QR library load nahi hui. Page refresh karke dobara try karein.');
      const response = await fetch(config.supabaseUrl + '/functions/v1/qr-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: config.supabaseAnonKey },
        body: JSON.stringify({ action: 'create' })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'QR login request nahi ban saki.');
      stopQrPolling();
      qrPollToken = result.poll_token;
      qrRequestToken = result.request_id;
      new window.QRCode(qrLoginCanvas, {
        text: result.qr_url,
        width: 220, height: 220,
        colorDark: '#17233c', colorLight: '#ffffff',
        correctLevel: window.QRCode.CorrectLevel.M
      });
      qrLoginTitle.textContent = 'Mobile se QR scan karein';
      qrLoginStatus.textContent = 'Mobile se QR scan karein. Phone par apne account mein login karke Confirm Login dabayein.';
      startQrCountdown(result.expires_at);
      qrPollTimer = window.setInterval(pollQrLogin, 2500);
      pollQrLogin();
    } catch (error) {
      console.error('Could not create QR login.', error);
      qrLoginStatus.textContent = error.message || 'QR login start nahi ho saka.';
    } finally {
      qrLoginButton.disabled = false;
      qrLoginButton.textContent = 'Login with QR Code';
    }
  });
  qrLoginCancel?.addEventListener('click', () => {
    stopQrPolling();
    qrLoginResult.hidden = true;
    qrLoginCanvas.replaceChildren();
    qrLoginCancel.textContent = 'Cancel QR Login';
  });

  accountButton.addEventListener('click', () => {
    if (currentUser) {
      if (!window.confirm('Kya aap CSC Toolkit se logout karna chahte hain?')) return;
      if (supabase) supabase.auth.signOut().then(() => closeAuth());
      return;
    }
    openAuth();
  });
  document.getElementById('authModalClose').addEventListener('click', closeAuth);
  modal.addEventListener('click', event => { if (event.target === modal) closeAuth(); });
  authLoginTab.addEventListener('click', () => setAuthMode('login'));
  authSignupTab.addEventListener('click', () => setAuthMode('signup'));
  forgotPasswordButton.addEventListener('click', () => {
    setAuthMode('forgot');
    authEmailInput.focus();
  });
  authForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!configured || !supabase) {
      showMessage('Login abhi configure nahi hai. config.js settings check karein.', true);
      return;
    }

    authSubmitButton.disabled = true;
    try {
      const email = authEmailInput.value.trim();
      const password = authPasswordInput.value;
      if (authMode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin + window.location.pathname
        });
        if (error) throw error;
        showMessage('Agar is email se account maujood hai, password reset link bhej diya gaya hai. Inbox aur spam folder check karein.');
      } else if (authMode === 'recovery') {
        if (password !== authPasswordConfirmInput.value) {
          throw new Error('Dono password match nahi karte.');
        }
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        authForm.reset();
        setAuthMode('login');
        showMessage('Password update ho gaya. Aap ab apne account ka use jaari rakh sakte hain.');
      } else if (authMode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { name: authNameInput.value.trim() },
            emailRedirectTo: 'https://csc-toolkit--aapake-saath.ar5212773.workers.dev/'
          }
        });
        if (error) throw error;
        if (data.session) {
          updateAccount(data.session);
          closeAuth();
          return;
        }
        resendConfirmationButton.hidden = false;
        showMessage(
          'Account request ban gayi. Inbox aur spam folder check karein. Email nahi mile to neeche resend karein.',
          false
        );
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        updateAccount(data.session);
        closeAuth();
      }
    } catch (error) {
      console.error('Email authentication failed.', error);
      showMessage(authErrorMessage(error), true);
    } finally {
      authSubmitButton.disabled = false;
    }
  });
  resendConfirmationButton.addEventListener('click', async () => {
    const email = authEmailInput.value.trim();
    if (!configured || !supabase) {
      showMessage('Email confirmation service abhi configure nahi hai.', true);
      return;
    }
    if (!email || !authEmailInput.checkValidity()) {
      showMessage('Confirmation email resend karne ke liye sahi email address dalein.', true);
      authEmailInput.focus();
      return;
    }

    resendConfirmationButton.disabled = true;
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
        options: {
          emailRedirectTo: 'https://csc-toolkit--aapake-saath.ar5212773.workers.dev/'
        }
      });
      if (error) throw error;
      showMessage(
        'Resend request accept ho gayi. Inbox aur spam folder check karein. Email phir bhi na aaye to website owner ko Supabase SMTP/email delivery settings configure karni hongi.',
        false
      );
    } catch (error) {
      console.error('Could not resend the signup confirmation email.', error);
      showMessage(authErrorMessage(error), true);
    } finally {
      resendConfirmationButton.disabled = false;
    }
  });
  googleAuthButton.addEventListener('click', async () => {
    if (!configured || !supabase) {
      showMessage('Supabase settings load nahi hui hain. config.js settings check karein.', true);
      return;
    }
    googleAuthButton.disabled = true;
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin + window.location.pathname
        }
      });
      if (error) throw error;
    } catch (error) {
      console.error('Google sign-in request failed.', error);
      showMessage(`Google login nahi ho paya: ${authErrorMessage(error)}`, true);
      googleAuthButton.disabled = false;
    }
  });

  githubAuthButton?.addEventListener('click', async () => {
    if (!configured || !supabase) {
      showMessage('Supabase settings load nahi hui hain. config.js settings check karein.', true);
      return;
    }
    githubAuthButton.disabled = true;
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'github',
        options: {
          redirectTo: window.location.origin + window.location.pathname
        }
      });
      if (error) throw error;
    } catch (error) {
      console.error('GitHub sign-in request failed.', error);
      showMessage(`GitHub login nahi ho paya: ${authErrorMessage(error)}`, true);
      githubAuthButton.disabled = false;
    }
  });

  const redirectErrorParams = new URLSearchParams(window.location.search || window.location.hash.slice(1));
  const redirectError = redirectErrorParams.get('error_description');
  if (redirectError) {
    openAuth();
    showMessage(authErrorMessage(new Error(redirectError)), true);
  }

  saveActivityConsentButton.addEventListener('click', async () => {
    if (config.siteActivityEnabled !== true) {
      setStatus(activityStatus, 'Public activity sharing service abhi unavailable hai.', true);
      return;
    }
    if (!currentUser || !supabase) {
      setStatus(activityStatus, 'Sharing settings save karne ke liye pehle login karein.', true);
      openAuth();
      return;
    }

    saveActivityConsentButton.disabled = true;
    consentLoadGeneration += 1;
    try {
      const values = {
        public_display: activityPublicOptIn.checked
      };
      const token = await getAccessToken();
      const response = await fetch(`${config.supabaseUrl}/functions/v1/site-activity`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          event_type: 'consent_update',
          public_display: values.public_display
        })
      });
      if (!response.ok) throw new Error(await responseError(response));
      activityConsent = values;
      setStatus(
        activityStatus,
        values.public_display
          ? 'Public popup preference save ho gayi. Aap ise kabhi bhi band kar sakte hain.'
          : 'Public activity popup band hai; aapke tools use ka public record nahi dikhaya jayega.'
      );
    } catch (error) {
      console.error('Could not save activity sharing preferences.', error);
      setStatus(activityStatus, error.message || 'Sharing preference save nahi hui.', true);
    } finally {
      saveActivityConsentButton.disabled = false;
    }
  });

  feedbackForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (config.feedbackEnabled !== true) {
      setStatus(feedbackStatus, 'Feedback service abhi unavailable hai. Kripya baad mein dobara try karein.', true);
      return;
    }
    if (!currentUser || !supabase) {
      setStatus(feedbackStatus, 'Feedback bhejne ke liye pehle login karein.', true);
      openAuth();
      return;
    }

    const category = document.getElementById('feedbackCategory').value;
    const message = document.getElementById('feedbackMessage').value.trim();
    if (!category || message.length < 5 || message.length > 1500) {
      setStatus(feedbackStatus, 'Feedback type chunein aur 5 se 1500 aksharon ka message likhein.', true);
      return;
    }

    feedbackStatus.hidden = true;
    feedbackSubmit.disabled = true;
    feedbackSubmit.textContent = 'Bheja ja raha hai...';
    try {
      const includeEmail = document.getElementById('feedbackIncludeEmail').checked;
      const { error: insertError } = await supabase.from('feedback_messages').insert({
        user_id: currentUser.id,
        category,
        message,
        reply_email: includeEmail ? currentUser.email || null : null
      });
      if (insertError) {
        console.error('Feedback database insert failed.', insertError);
        if (insertError.code === '42501' || /row-level security|permission denied/i.test(insertError.message || '')) {
          throw new Error('Supabase permission blocked feedback. Dashboard SQL Editor mein latest supabase.sql dobara run karein.');
        }
        if (insertError.code === '42P01') {
          throw new Error('feedback_messages table nahi mili. Supabase Dashboard mein latest supabase.sql run karein.');
        }
        throw new Error(insertError.message || 'Feedback save nahi ho paya.');
      }
      feedbackForm.reset();
      setStatus(feedbackStatus, '✓ Aapka feedback Supabase mein save ho gaya hai. Owner ise feedback inbox mein dekh sakta hai.');
    } catch (error) {
      console.error('Could not submit feedback.', error);
      setStatus(feedbackStatus, error.message || 'Feedback bheja nahi ja saka. Dobara try karein.', true);
    } finally {
      feedbackSubmit.disabled = false;
      feedbackSubmit.textContent = 'Feedback bhejein';
    }
  });

  let razorpayCheckoutPromise = null;

  function loadRazorpayCheckout() {
    if (window.Razorpay) return Promise.resolve();
    if (razorpayCheckoutPromise) return razorpayCheckoutPromise;
    razorpayCheckoutPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.onload = () => { if (window.Razorpay) resolve(); else { razorpayCheckoutPromise = null; reject(new Error('Razorpay checkout initialize nahi hua.')); } };
      script.onerror = () => { razorpayCheckoutPromise = null; reject(new Error('Razorpay checkout load nahi hua. Internet check karke dobara try karein.')); };
      document.head.appendChild(script);
    });
    return razorpayCheckoutPromise;
  }

  async function createSubscription(plan) {
    if (!currentUser) {
      openAuth();
      showMessage('Subscription lene se pehle login ya signup karein.', true);
      return;
    }
    if (!config.razorpayKeyId || !config.subscriptionCreateUrl || !config.subscriptionVerifyUrl) {
      setSubscriptionStatus('Payment setup pending hai: Razorpay Key ID, monthly/yearly plan IDs, Supabase secrets aur deployed Edge Functions configure hone ke baad hi payment li ja sakti hai.', true);
      if (trialExpiredScreen.hidden) document.getElementById('subscription').scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const token = await getAccessToken();
    const response = await fetch(config.subscriptionCreateUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ plan })
    });
    if (!response.ok) throw new Error(await responseError(response));
    const subscription = await response.json();
    if (!subscription.id) throw new Error('Subscription ID receive nahi hui.');
    await loadRazorpayCheckout();
    openRazorpay(subscription, plan, token);
  }

  function openRazorpay(subscription, plan, token) {
    if (!window.Razorpay) throw new Error('Razorpay checkout load nahi hua. Internet check karke dobara try karein.');
    const checkout = new window.Razorpay({
      key: config.razorpayKeyId,
      name: 'CSC Toolkit',
      description: `${plan} auto-renewing premium subscription`,
      subscription_id: subscription.id,
      prefill: { email: currentUser.email, name: currentUser.user_metadata?.name || '' },
      handler: async function (payment) {
        try {
          if (payment.razorpay_subscription_id !== subscription.id) {
            throw new Error('Razorpay subscription response match nahi hui.');
          }
          const response = await fetch(config.subscriptionVerifyUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({
              plan,
              razorpay_subscription_id: payment.razorpay_subscription_id,
              razorpay_payment_id: payment.razorpay_payment_id,
              razorpay_signature: payment.razorpay_signature
            })
          });
          if (!response.ok) throw new Error(await responseError(response));
          const result = await response.json();
          setSubscriptionStatus(
            result.status === 'active'
              ? 'Subscription active hai. Premium access check ho raha hai.'
              : 'Payment authorization verify ho gaya. Razorpay subscription active hote hi tools access khul jayega; access check button dabayein.'
          );
          window.dispatchEvent(new Event('csc-subscription-updated'));
        } catch (error) {
          setSubscriptionStatus(error.message || 'Payment verify nahi hua.', true);
        }
      },
      modal: { ondismiss: function () {} },
      theme: { color: '#6853e8' }
    });
    checkout.open();
  }

  document.querySelectorAll('[data-plan]').forEach(button => {
    button.addEventListener('click', async () => {
      if (button.dataset.plan === 'free') return;
      try {
        await createSubscription(button.dataset.plan);
      } catch (error) {
        setSubscriptionStatus(error.message || 'Subscription checkout start nahi ho saka.', true);
      }
    });
  });
  if (!config.razorpayKeyId || !config.subscriptionCreateUrl || !config.subscriptionVerifyUrl) {
    document.getElementById('paymentSetupNote').hidden = false;
  }

})();
