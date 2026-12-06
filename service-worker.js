'use strict';

const CACHE_NAME = 'csc-toolkit-shell-v23';
const OFFLINE_URL = './offline.html';
const APP_SHELL = [
  './',
  './index.html',
  './updates.json',
  './update-banner.js?v=20261206-r1',
  './update-banner.css?v=20261206-r1',
  './csc-workspace.js?v=20261206-cloud-r1',
  './csc-workspace.css?v=20261206-cloud-r1',
  './offline.html',
  './styles.css?v=20261206-owner-users-r1',
  './config.js?v=20261203-r14',
  './ui-preferences.js?v=20261201-r5',
  './auth.js?v=20261206-session-persistence-r1',
  './app.js?v=20261206-ai-motion-r2',
  './feature-tools.js?v=20261205-r2',
  './engagement.js?v=20261205-r3',
  './batch-tools.js?v=20261205-r2',
  './passport-photo-tools.js?v=20261205-r2',
  './tool-suite.js?v=20261205-r1',
  './extra-sections.js?v=20261205-r1',
  './engagement.css?v=20261205-r1',
  './batch-tools.css?v=20261205-r1',
  './passport-photo-tools.css?v=20261205-r1',
  './ai-inputs.css?v=20261206-r2',
  './pwa-update.css?v=20261206-premium-pwa-r1',
  './user-experience.css?v=20261205-r1',
  './responsive.css?v=20261205-r2',
  './privacy-consent.js?v=20261205-r1',
  './ads-config.js?v=20261205-r1',
  './ads-loader.js?v=20261205-r1',
  './pwa.js?v=20261206-premium-pwa-r1',
  './user-experience.js?v=20261205-r1',
  './manifest.json',
  './favicon.png',
  './favicon.svg'
];

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async cache => {
        const results = await Promise.allSettled(APP_SHELL.map(asset => cache.add(asset)));
        const failed = results.filter(result => result.status === 'rejected').length;
        if (failed) console.warn('CSC Toolkit: ' + failed + ' app-shell asset(s) could not be cached.');
      })
      .catch(error => {
        console.warn('CSC Toolkit: app shell cache was partially skipped.', error);
      })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith('csc-toolkit-') && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => {
          const cachedPage = await caches.match(request);
          return cachedPage || await caches.match(OFFLINE_URL);
        })
    );
    return;
  }

  if (url.pathname.endsWith('/updates.json')) {
    event.respondWith(
      fetch(request, { cache: 'no-store' })
        .then(response => {
          if (response && response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
          return response;
        })
        .catch(async () => await caches.match(request) || Response.error())
    );
    return;
  }

  if (['script', 'style', 'image', 'font'].includes(request.destination) || url.pathname.endsWith('.json')) {
    event.respondWith(
      caches.match(request).then(cached => {
        const networkUpdate = fetch(request).then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          }
          return response;
        }).catch(() => cached);
        return cached || networkUpdate;
      })
    );
  }
});
