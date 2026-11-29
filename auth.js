(function () {
  const config = window.CSC_TOOLKIT_CONFIG || {};
  const modal = document.getElementById('authModal');
  const form = document.getElementById('authForm');
  const message = document.getElementById('authMessage');
  const accountButton = document.getElementById('accountButton');
  const googleAuthButton = document.getElementById('googleAuthButton');
  const nameField = document.getElementById('signupNameField');
  const nameInput = document.getElementById('authName');
  const phoneField = document.getElementById('authPhone').closest('.field');
  const phoneInput = document.getElementById('authPhone');
  const otpField = document.getElementById('otpField');
  const otpInput = document.getElementById('authOtp');
  const submitButton = document.getElementById('authSubmit');
  const resendOtpButton = document.getElementById('resendOtpButton');
  const changePhoneButton = document.getElementById('changePhoneButton');
  let mode = 'login';
  let supabase = null;
  let currentUser = null;
  let otpSent = false;
  let pendingPhone = '';
  nameInput.required = false;

  const configured = Boolean(config.supabaseUrl && config.supabaseAnonKey && window.supabase);

  function showMessage(text, isError = false) {
    message.textContent = text;
    message.hidden = false;
    message.classList.toggle('error', isError);
  }

  function openAuth() {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    phoneInput.focus();
  }

  function closeAuth() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function setMode(nextMode) {
    mode = nextMode;
    document.querySelectorAll('[data-auth-mode]').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.authMode === mode);
    });
    nameField.hidden = mode !== 'signup';
    nameInput.required = mode === 'signup';
    resetOtpStage();
    message.hidden = true;
  }

  function resetOtpStage() {
    otpSent = false;
    pendingPhone = '';
    phoneField.hidden = false;
    phoneInput.disabled = false;
    phoneInput.required = true;
    otpField.hidden = true;
    otpInput.required = false;
    otpInput.value = '';
    resendOtpButton.hidden = true;
    changePhoneButton.hidden = true;
    submitButton.textContent = 'Send OTP';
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
    supabase = window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey);
    supabase.auth.getSession().then(({ data }) => updateAccount(data.session));
    supabase.auth.onAuthStateChange((_event, session) => updateAccount(session));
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
  document.querySelectorAll('[data-auth-mode]').forEach(tab => {
    tab.addEventListener('click', () => setMode(tab.dataset.authMode));
  });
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
  changePhoneButton.addEventListener('click', () => {
    resetOtpStage();
    message.hidden = true;
    phoneInput.focus();
  });
  resendOtpButton.addEventListener('click', async () => {
    if (!configured || !supabase || !pendingPhone) return;
    resendOtpButton.disabled = true;
    try {
      const { error } = await supabase.auth.signInWithOtp({
        phone: pendingPhone,
        options: {
          shouldCreateUser: mode === 'signup',
          data: mode === 'signup' ? { name: nameInput.value.trim() } : undefined
        }
      });
      if (error) throw error;
      showMessage(`Naya OTP ${pendingPhone} par bheja gaya.`);
    } catch (error) {
      console.error('OTP resend failed.', error);
      showMessage('OTP dobara nahi bheja ja saka. Thodi der baad try karein.', true);
    } finally {
      resendOtpButton.disabled = false;
    }
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!configured || !supabase) {
      showMessage('Login service abhi available nahi hai. Baad mein dobara try karein.', true);
      return;
    }
    const data = new FormData(form);
    const phone = String(data.get('phone') || phoneInput.value).trim();
    const name = String(data.get('name') || '').trim();
    if (!otpSent && !/^\+[1-9]\d{7,14}$/.test(phone)) {
      showMessage('Country code ke saath number likhein, jaise +919876543210.', true);
      return;
    }
    const otp = String(data.get('otp') || '').trim();
    if (otpSent && !/^\d{6}$/.test(otp)) {
      showMessage('SMS mein mila 6-digit OTP enter karein.', true);
      return;
    }
    submitButton.disabled = true;
    submitButton.textContent = otpSent ? 'Verifying...' : 'Sending OTP...';
    try {
      if (!otpSent) {
        const { error } = await supabase.auth.signInWithOtp({
          phone,
          options: {
            shouldCreateUser: mode === 'signup',
            data: mode === 'signup' ? { name } : undefined
          }
        });
        if (error) throw error;
        otpSent = true;
        pendingPhone = phone;
        phoneField.hidden = true;
        phoneInput.required = false;
        otpField.hidden = false;
        otpInput.required = true;
        resendOtpButton.hidden = false;
        changePhoneButton.hidden = false;
        submitButton.textContent = 'Verify OTP';
        showMessage(`OTP ${phone} par bheja gaya. SMS check karke code enter karein.`);
        otpInput.focus();
      } else {
        const { error } = await supabase.auth.verifyOtp({
          phone: pendingPhone,
          token: otp,
          type: 'sms'
        });
        if (error) throw error;
        closeAuth();
      }
    } catch (error) {
      console.error('Authentication request failed.', error);
      showMessage(otpSent
        ? 'OTP verify nahi hua. Code check karke dobara try karein.'
        : 'OTP nahi bheja ja saka. Number check karke dobara try karein.', true);
    } finally {
      submitButton.disabled = false;
      if (!otpSent) submitButton.textContent = 'Send OTP';
      else if (!otpField.hidden) submitButton.textContent = 'Verify OTP';
    }
  });

  async function createOrder(plan) {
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
    if (!response.ok) throw new Error(await response.text() || 'Payment order create nahi hua.');
    const order = await response.json();
    if (!order.id) throw new Error('Payment order id receive nahi hui.');
    openRazorpay(order, plan, token);
  }

  function openRazorpay(order, plan, token) {
    if (!window.Razorpay) throw new Error('Razorpay checkout load nahi hua. Internet check karke dobara try karein.');
    const checkout = new window.Razorpay({
      key: config.razorpayKeyId,
      amount: order.amount,
      currency: order.currency,
      name: 'CSC Toolkit',
      description: `${plan} premium subscription`,
      order_id: order.id,
      prefill: { email: currentUser.email, name: currentUser.user_metadata?.name || '' },
      handler: async function (payment) {
        try {
          const response = await fetch(config.subscriptionVerifyUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({
              plan,
              razorpay_order_id: payment.razorpay_order_id,
              razorpay_payment_id: payment.razorpay_payment_id,
              razorpay_signature: payment.razorpay_signature
            })
          });
          if (!response.ok) throw new Error(await response.text() || 'Payment verify nahi hua.');
          alert('Payment verified. Aapka premium subscription active ho gaya hai.');
          window.location.reload();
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
        await createOrder(button.dataset.plan);
      } catch (error) {
        alert(error.message || 'Subscription checkout start nahi ho saka.');
      }
    });
  });
})();
