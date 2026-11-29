(function () {
  const config = window.CSC_TOOLKIT_CONFIG || {};
  const modal = document.getElementById('authModal');
  const message = document.getElementById('authMessage');
  const accountButton = document.getElementById('accountButton');
  const googleAuthButton = document.getElementById('googleAuthButton');
  let supabase = null;
  let currentUser = null;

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

  function openAuth() {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    googleAuthButton.focus();
  }

  function closeAuth() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function updateAccount(session) {
    currentUser = session ? session.user : null;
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
  document.getElementById('authModalClose').addEventListener('click', closeAuth);
  modal.addEventListener('click', event => { if (event.target === modal) closeAuth(); });
  googleAuthButton.addEventListener('click', async () => {
    if (!configured || !supabase) {
      showMessage('Google login abhi available nahi hai. Baad mein dobara try karein.', true);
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
      showMessage('Google login nahi ho paya. Baad mein dobara try karein.', true);
      googleAuthButton.disabled = false;
    }
  });

  async function createSubscription(plan) {
    if (!currentUser) {
      openAuth();
      showMessage('Subscription lene se pehle login ya signup karein.', true);
      return;
    }
    if (!config.razorpayKeyId || !config.subscriptionCreateUrl || !config.subscriptionVerifyUrl) {
      showMessage('Subscription checkout abhi available nahi hai. Baad mein dobara try karein.', true);
      openAuth();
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
          alert('Subscription authorization complete. Razorpay confirmation ke baad premium active ho jayega.');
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
})();
