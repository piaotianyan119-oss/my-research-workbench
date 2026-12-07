'use strict';

// Change this value with every release that changes any app file.
const VERSION = '1.3.0';
const SCOPE = self.registration.scope;
const PREFIX = 'research-workbench:' + SCOPE + ':';
const CACHE = PREFIX + VERSION;
const HOME = new URL('index.html', SCOPE).href;
const SHELL = ['index.html', 'styles.css', 'app.js', 'cm.js', 'calculations.js', 'history.js',
  'timer-engine.js', 'timer.js', 'pwa.js', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const ASSETS = new Set(SHELL.map(file => new URL(file, SCOPE).href));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll([...ASSETS].map(url => new Request(url, { cache: 'reload' })));
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'apply-update') event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const atHome = url.origin + url.pathname === SCOPE || url.origin + url.pathname === HOME;
  const key = request.mode === 'navigate' && atHome ? HOME : request.url;
  if (!ASSETS.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(key)) || fetch(request);
  })());
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil((async () => {
    const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const workbench = clients.find(client => {
      const url = new URL(client.url);
      return url.origin + url.pathname === HOME || url.origin + url.pathname === SCOPE;
    });
    if (workbench) {
      await workbench.focus();
      workbench.postMessage('open-timers');
    } else await self.clients.openWindow(new URL('./#timer', SCOPE).href);
  })());
});
