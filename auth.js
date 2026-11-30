(function () {
  const config = window.CSC_TOOLKIT_CONFIG || {};
  const modal = document.getElementById('authModal');
  const message = document.getElementById('authMessage');
  const accountButton = document.getElementById('accountButton');
  const trialBanner = document.getElementById('trialBanner');
  const trialBannerTitle = document.getElementById('trialBannerTitle');
  const trialBannerDescription = document.getElementById('trialBannerDescription');
  const trialBannerAction = document.getElementById('trialBannerAction');
  const subscriptionStatus = document.getElementById('subscriptionStatus');
  const trialLoginButton = document.querySelector('[data-trial-login]');
  const authForm = document.getElementById('authForm');
  const authTitle = document.getElementById('authTitle');
  const authDescription = document.getElementById('authDescription');
  const authNameField = document.getElementById('authNameField');
  const authNameInput = document.getElementById('authName');
  const authEmailInput = document.getElementById('authEmail');
  const authPasswordInput = document.getElementById('authPassword');
  const authSubmitButton = document.getElementById('authSubmitButton');
  const authLoginTab = document.getElementById('authLoginTab');
  const authSignupTab = document.getElementById('authSignupTab');
  const googleAuthButton = document.getElementById('googleAuthButton');
  const feedbackForm = document.getElementById('feedbackForm');
  const feedbackStatus = document.getElementById('feedbackStatus');
  const feedbackSubmit = document.getElementById('feedbackSubmit');
  const activityStatus = document.getElementById('activityStatus');
  const activityPublicOptIn = document.getElementById('activityPublicOptIn');
  const saveActivityConsentButton = document.getElementById('saveActivityConsent');
  let supabase = null;
  let currentUser = null;
  let authMode = 'login';
  let consentLoadGeneration = 0;
  let entitlementGeneration = 0;
  let entitlementPromise = Promise.resolve();
  let entitlement = { status: 'anonymous' };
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

  function setAuthMode(mode) {
    authMode = mode;
    const isSignup = mode === 'signup';
    authNameField.hidden = !isSignup;
    authNameInput.required = isSignup;
    authPasswordInput.autocomplete = isSignup ? 'new-password' : 'current-password';
    authTitle.textContent = isSignup ? 'Create your account' : 'Welcome back';
    authDescription.textContent = isSignup
      ? 'Email aur password se apna CSC Toolkit account banayein.'
      : 'Apne account me login karein, ya naya account banayein.';
    authSubmitButton.textContent = isSignup ? 'Create account' : 'Login';
    authLoginTab.classList.toggle('active', !isSignup);
    authSignupTab.classList.toggle('active', isSignup);
    authLoginTab.setAttribute('aria-selected', String(!isSignup));
    authSignupTab.setAttribute('aria-selected', String(isSignup));
    message.hidden = true;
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

  function updateTrialBanner() {
    const state = entitlement.status;
    trialBanner.dataset.state = state;
    if (state === 'anonymous') {
      trialBannerTitle.textContent = '30 din free tools';
      trialBannerDescription.textContent = 'Account banakar login karein; tools use karne ke liye sign in zaroori hai.';
      trialBannerAction.textContent = 'Login / Sign up';
      trialLoginButton.textContent = 'Start free trial';
      return;
    }
    if (state === 'checking') {
      trialBannerTitle.textContent = 'Trial status check ho raha hai';
      trialBannerDescription.textContent = 'Aapka account verify kar rahe hain.';
      trialBannerAction.textContent = 'Plans dekhein';
      trialLoginButton.textContent = 'Checking account...';
      return;
    }
    if (state === 'trial') {
      const daysLeft = Math.max(1, Math.ceil((entitlement.trialEndsAt - Date.now()) / 86400000));
      trialBannerTitle.textContent = `30 din free tools — ${daysLeft} din baaki`;
      trialBannerDescription.textContent = 'Trial khatam hone ke baad sabhi tools ke liye subscription chahiye.';
      trialBannerAction.textContent = 'Subscription plans';
      trialLoginButton.textContent = 'View subscription plans';
      return;
    }
    if (state === 'active') {
      trialBannerTitle.textContent = 'Subscription active';
      trialBannerDescription.textContent = entitlement.periodEndsAt
        ? `Tools access ${new Date(entitlement.periodEndsAt).toLocaleDateString()} tak active hai.`
        : 'Aapke sabhi tools available hain.';
      trialBannerAction.textContent = 'Manage plan';
      trialLoginButton.textContent = 'View subscription';
      return;
    }
    if (state === 'expired') {
      trialBannerTitle.textContent = 'Free trial khatam ho gaya';
      trialBannerDescription.textContent = 'Tools dobara use karne ke liye subscription activate karein.';
      trialBannerAction.textContent = 'Activate subscription';
      trialLoginButton.textContent = 'Activate subscription';
      return;
    }
    trialBannerTitle.textContent = 'Trial status verify nahi ho saka';
    trialBannerDescription.textContent = 'Account check ke bina tools open nahi honge. Connection check karke refresh karein.';
    trialBannerAction.textContent = 'Plans dekhein';
    trialLoginButton.textContent = 'Check subscription';
  }

  async function refreshEntitlement() {
    const user = currentUser;
    const generation = ++entitlementGeneration;
    if (!user || !supabase) {
      entitlement = { status: 'anonymous' };
      entitlementPromise = Promise.resolve();
      updateTrialBanner();
      return;
    }

    entitlement = { status: 'checking' };
    updateTrialBanner();
    entitlementPromise = (async () => {
      try {
        const { data, error } = await supabase.from('subscriptions')
          .select('status, current_period_end')
          .eq('user_id', user.id)
          .maybeSingle();
        if (error) throw error;
        if (generation !== entitlementGeneration || currentUser?.id !== user.id) return;

        const periodEndsAt = data?.current_period_end ? Date.parse(data.current_period_end) : 0;
        if (data?.status === 'active' && periodEndsAt > Date.now()) {
          entitlement = { status: 'active', periodEndsAt };
        } else {
          const createdAt = Date.parse(user.created_at);
          if (!Number.isFinite(createdAt)) throw new Error('Account creation date is unavailable.');
          const trialEndsAt = createdAt + 30 * 86400000;
          entitlement = Date.now() < trialEndsAt
            ? { status: 'trial', trialEndsAt }
            : { status: 'expired' };
        }
      } catch (error) {
        if (generation !== entitlementGeneration || currentUser?.id !== user.id) return;
        console.error('Could not verify the account trial or subscription.', error);
        entitlement = { status: 'error' };
      }
      updateTrialBanner();
    })();
    await entitlementPromise;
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
    const token = data.session?.access_token;
    if (!token) throw new Error('Pehle apne account me login karein.');
    return token;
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
    if (!currentUser || !activityConsent.public_display) return;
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
    canUseTools: async function () {
      if (!currentUser) {
        openAuth();
        return false;
      }
      await entitlementPromise;
      if (entitlement.status === 'trial' || entitlement.status === 'active') return true;
      if (entitlement.status === 'expired') {
        document.getElementById('subscription').scrollIntoView({ behavior: 'smooth' });
        setStatus(subscriptionStatus, 'Aapka 30 din ka free trial khatam ho gaya. Tools use karne ke liye monthly ya yearly subscription activate karein.', true);
      } else {
        setStatus(subscriptionStatus, 'Trial ya subscription verify nahi ho saka. Connection check karke page refresh karein.', true);
        document.getElementById('subscription').scrollIntoView({ behavior: 'smooth' });
      }
      return false;
    }
  };

  function updateAccount(session) {
    currentUser = session ? session.user : null;
    refreshEntitlement();
    if (currentUser) {
      const metadata = currentUser.user_metadata || {};
      const label = metadata.name || metadata.full_name || currentUser.email || currentUser.phone || 'Account';
      const initials = label.slice(0, 1).toLocaleUpperCase();
      const avatarUrl = metadata.avatar_url || metadata.picture;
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
  }

  if (configured) {
    try {
      supabase = window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey);
      supabase.auth.getSession()
        .then(({ data }) => updateAccount(data.session))
        .catch(error => console.error('Could not restore the Supabase session.', error));
      supabase.auth.onAuthStateChange((_event, session) => updateAccount(session));
    } catch (error) {
      console.error('Could not initialize Supabase authentication.', error);
    }
  } else {
    accountButton.dataset.unconfigured = 'true';
  }

  accountButton.addEventListener('click', () => {
    if (currentUser) {
      if (!window.confirm('CSC Toolkit se logout karein?')) return;
      if (supabase) supabase.auth.signOut().then(() => closeAuth());
      return;
    }
    openAuth();
  });
  trialBannerAction.addEventListener('click', event => {
    if (currentUser) return;
    event.preventDefault();
    openAuth();
  });
  document.querySelector('[data-trial-login]').addEventListener('click', () => {
    if (!currentUser) {
      openAuth();
    } else {
      document.getElementById('subscription').scrollIntoView({ behavior: 'smooth' });
    }
  });
  document.getElementById('authModalClose').addEventListener('click', closeAuth);
  modal.addEventListener('click', event => { if (event.target === modal) closeAuth(); });
  authLoginTab.addEventListener('click', () => setAuthMode('login'));
  authSignupTab.addEventListener('click', () => setAuthMode('signup'));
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
      if (authMode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { name: authNameInput.value.trim() },
            emailRedirectTo: `${window.location.origin}${window.location.pathname}`
          }
        });
        if (error) throw error;
        if (data.session) {
          updateAccount(data.session);
          closeAuth();
          return;
        }
        showMessage('Account ban gaya. Login se pehle apna email confirm karein.', false);
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        updateAccount(data.session);
        closeAuth();
      }
    } catch (error) {
      console.error('Email authentication failed.', error);
      const details = error instanceof Error ? error.message : '';
      showMessage(
        details.includes('Invalid login credentials')
          ? 'Email ya password sahi nahi hai.'
          : details || 'Account request complete nahi ho saki. Dobara try karein.',
        true
      );
    } finally {
      authSubmitButton.disabled = false;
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
          redirectTo: `${window.location.origin}${window.location.pathname}`
        }
      });
      if (error) throw error;
    } catch (error) {
      console.error('Google sign-in request failed.', error);
      const details = error instanceof Error ? error.message : '';
      showMessage(
        details
          ? `Google login nahi ho paya: ${details}`
          : 'Google login nahi ho paya. Supabase me Google provider aur redirect URL check karein.',
        true
      );
      googleAuthButton.disabled = false;
    }
  });

  saveActivityConsentButton.addEventListener('click', async () => {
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
      const token = await getAccessToken();
      const response = await fetch(`${config.supabaseUrl}/functions/v1/site-feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          category,
          message,
          include_account_email: document.getElementById('feedbackIncludeEmail').checked
        })
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.error || await responseError(response));
      feedbackForm.reset();
      setStatus(
        feedbackStatus,
        result?.email_delivered === false
          ? 'Aapka feedback save ho gaya hai, lekin email notification abhi nahi bheji ja saki.'
          : 'Dhanyavaad! Aapka feedback owner ko bhej diya gaya hai.',
        result?.email_delivered === false
      );
    } catch (error) {
      console.error('Could not submit feedback.', error);
      setStatus(feedbackStatus, error.message || 'Feedback bheja nahi ja saka. Dobara try karein.', true);
    } finally {
      feedbackSubmit.disabled = false;
      feedbackSubmit.textContent = 'Feedback bhejein';
    }
  });

  async function createSubscription(plan) {
    if (!currentUser) {
      openAuth();
      showMessage('Subscription lene se pehle login ya signup karein.', true);
      return;
    }
    if (!config.razorpayKeyId || !config.subscriptionCreateUrl || !config.subscriptionVerifyUrl) {
      setStatus(subscriptionStatus, 'Payment checkout setup pending hai: Razorpay Key ID, subscription function URLs, Razorpay plan IDs aur Supabase secrets configure karne ke baad hi payment li ja sakti hai.', true);
      document.getElementById('subscription').scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const session = await supabase.auth.getSession();
    const token = session.data.session?.access_token;
    if (!token) throw new Error('Authentication session expire ho gaya. Dobara login karein.');
    const response = await fetch(config.subscriptionCreateUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ plan })
    });
    if (!response.ok) throw new Error(await response.text() || 'Subscription create nahi hui.');
    const subscription = await response.json();
    if (!subscription.id) throw new Error('Subscription ID receive nahi hui.');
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
          if (!response.ok) throw new Error(await response.text() || 'Payment verify nahi hua.');
          await refreshEntitlement();
          alert('Payment authorization ho gaya. Razorpay subscription active hote hi tools access khul jayega.');
        } catch (error) {
          alert(error.message || 'Payment verify nahi hua.');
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
        alert(error.message || 'Subscription checkout start nahi ho saka.');
      }
    });
  });

  window.setInterval(() => {
    if (currentUser) refreshEntitlement();
    else updateTrialBanner();
  }, 60000);
})();
