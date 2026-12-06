(function () {
  'use strict';

  const installButton = document.getElementById('pwaInstallButton');
  if (!installButton) return;

  let installPrompt = null;
  let waitingWorker = null;
  let refreshing = false;
  let isLoggedIn = false;
  const installedStorageKey = 'csc-toolkit-pwa-installed';

  function isInstalled() {
    try { return isStandalone() || localStorage.getItem(installedStorageKey) === 'true'; } catch { return isStandalone(); }
  }

  function updateInstallVisibility() {
    installButton.hidden = isLoggedIn || isInstalled();
  }

  function setupConnectionStatus() {
    let status = document.getElementById('pwaConnectionStatus');
    if (!status) {
      status = document.createElement('div');
      status.id = 'pwaConnectionStatus';
      status.className = 'pwa-connection-status';
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      status.hidden = true;
      document.body.appendChild(status);
    }
    let hideTimer;
    const render = () => {
      const offline = !navigator.onLine;
      status.textContent = offline
        ? 'You are offline · Saved pages may still be available'
        : 'Back online · CSC Toolkit is connected';
      status.classList.toggle('is-offline', offline);
      status.classList.toggle('is-online', !offline);
      status.hidden = false;
      window.clearTimeout(hideTimer);
      if (!offline) hideTimer = window.setTimeout(() => { status.hidden = true; }, 3200);
    };
    window.addEventListener('offline', render);
    window.addEventListener('online', render);
    if (!navigator.onLine) render();
  }

  function showUpdateNotice() {
    let notice = document.getElementById('pwaUpdateNotice');
    if (!notice) {
      notice = document.createElement('aside');
      notice.id = 'pwaUpdateNotice';
      notice.className = 'pwa-update-notice';
      notice.setAttribute('role', 'status');
      notice.innerHTML = '<div class="pwa-update-copy"><strong>Adarsh Enterprises CSC Toolkit update available</strong><span>Naya version ready hai. Update karke latest features paayein.</span><details><summary>What’s new?</summary><p>Latest CSC tools, AI voice/image support, aur PWA performance improvements.</p></details></div><button type="button" id="pwaUpdateNow">Update now</button><button type="button" class="pwa-update-dismiss" id="pwaUpdateLater" aria-label="Remind me later">Later</button>';
      document.body.appendChild(notice);
      notice.querySelector('#pwaUpdateNow').addEventListener('click', () => {
        if (!waitingWorker) return;
        notice.querySelector('#pwaUpdateNow').disabled = true;
        notice.querySelector('#pwaUpdateNow').textContent = 'Updating…';
        waitingWorker.postMessage({ type: 'SKIP_WAITING' });
      });
      notice.querySelector('#pwaUpdateLater').addEventListener('click', () => { notice.hidden = true; });
    }
    notice.hidden = false;
  }
  const isStandalone = () =>
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  function showInstallButton() {
    updateInstallVisibility();
  }

  window.addEventListener('csc-auth-updated', event => {
    isLoggedIn = Boolean(event.detail?.userId);
    updateInstallVisibility();
  });

  // auth.js loads before this file; read the restored Supabase session as well.
  if (window.CSCToolkitAuth?.isAuthenticated) {
    window.CSCToolkitAuth.isAuthenticated()
      .then(authenticated => {
        isLoggedIn = Boolean(authenticated);
        updateInstallVisibility();
      })
      .catch(() => updateInstallVisibility());
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js', { scope: './' })
        .then(registration => {
          if (registration.waiting && navigator.serviceWorker.controller) {
            waitingWorker = registration.waiting;
            showUpdateNotice();
          }
          registration.addEventListener('updatefound', () => {
            const installing = registration.installing;
            if (!installing) return;
            installing.addEventListener('statechange', () => {
              if (installing.state === 'installed' && navigator.serviceWorker.controller) {
                waitingWorker = registration.waiting;
                if (waitingWorker) showUpdateNotice();
              }
            });
          });
          navigator.serviceWorker.addEventListener('controllerchange', () => {
            if (refreshing) return;
            refreshing = true;
            window.location.reload();
          });
          registration.update().catch(() => {});
        })
        .catch(error => console.warn('CSC Toolkit offline support could not be enabled:', error));
    });
  }

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    showInstallButton();
  });

  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    try { localStorage.setItem(installedStorageKey, 'true'); } catch {}
    updateInstallVisibility();
  });

  installButton.addEventListener('click', async () => {
    if (isLoggedIn || isInstalled()) {
      updateInstallVisibility();
      return;
    }

    if (installPrompt) {
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice && choice.outcome === 'accepted') {
        installButton.hidden = true;
      }
      installPrompt = null;
      return;
    }

    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    if (isIOS) {
      window.alert('iPhone/iPad par Safari mein Share button dabayein, phir “Add to Home Screen” chunein.');
    } else {
      window.alert('Chrome/Edge menu (⋮) kholein aur “Install CSC Toolkit” ya “Add to Home screen” chunein. Install option na dikhe to page reload karke dobara dekhein.');
    }
  });

  setupConnectionStatus();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showInstallButton, { once: true });
  } else {
    showInstallButton();
  }
})();
