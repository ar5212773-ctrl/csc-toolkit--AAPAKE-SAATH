(function () {
  'use strict';

  const installButton = document.getElementById('pwaInstallButton');
  if (!installButton) return;

  let installPrompt = null;
  const isStandalone = () =>
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  function showInstallButton() {
    if (!isStandalone()) installButton.hidden = false;
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js', { scope: './' })
        .then(registration => {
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
    installButton.hidden = true;
    installButton.textContent = 'App installed';
  });

  installButton.addEventListener('click', async () => {
    if (isStandalone()) {
      installButton.hidden = true;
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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showInstallButton, { once: true });
  } else {
    showInstallButton();
  }
})();
