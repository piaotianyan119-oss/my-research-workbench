'use strict';

Object.assign(dictionary, {
  pwaApply: ['有新版可用 · 更新并重载', 'Update available · Reload', '새 버전 사용 가능 · 새로고침', '新しい版があります · 再読み込み'],
  pwaReady: ['离线资源已就绪。', 'Ready for offline use.', '오프라인 사용 준비 완료.', 'オフラインで使用できます。'],
  pwaPending: ['正在准备离线资源…', 'Preparing offline files…', '오프라인 파일 준비 중…', 'オフライン用ファイルを準備中…'],
  pwaFailed: ['离线资源尚未就绪。请联网后重新打开。', 'Offline files are unavailable. Reopen while online.', '오프라인 파일을 사용할 수 없습니다. 온라인 상태에서 다시 여세요.', 'オフライン用ファイルを利用できません。オンラインで開き直してください。'],
});

let pwaStatus = '';
let pwaRegistration;
const openTimers = () => { active = 'timer'; render(); };

function refreshPwaLabels() {
  byId('apply-update').textContent = t('pwaApply');
  byId('pwa-update').hidden = !pwaRegistration?.waiting;
  byId('pwa-status').hidden = !pwaStatus;
  byId('pwa-status').textContent = pwaStatus ? t(pwaStatus) : '';
}

byId('apply-update').onclick = () => pwaRegistration?.waiting?.postMessage('apply-update');
if (location.hash === '#timer') active = 'timer';

if ('serviceWorker' in navigator && ['http:', 'https:'].includes(location.protocol) && window.isSecureContext) {
  const workers = navigator.serviceWorker;
  pwaStatus = 'pwaPending';
  let hadController = Boolean(workers.controller);
  workers.addEventListener('controllerchange', () => {
    if (hadController) location.reload();
    else hadController = Boolean(workers.controller);
  });
  workers.addEventListener('message', event => { if (event.data === 'open-timers') openTimers(); });
  const watch = worker => worker?.addEventListener('statechange', () => {
    if (worker.state === 'redundant' && !workers.controller) pwaStatus = 'pwaFailed';
    refreshPwaLabels();
  });
  workers.register('./sw.js', { scope: './', updateViaCache: 'none' }).then(registration => {
    pwaRegistration = registration;
    watch(registration.installing);
    registration.addEventListener('updatefound', () => watch(registration.installing));
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) registration.update().catch(() => {});
    });
    refreshPwaLabels();
    return workers.ready;
  }).then(() => {
    pwaStatus = 'pwaReady';
    refreshPwaLabels();
  }).catch(() => {
    pwaStatus = 'pwaFailed';
    refreshPwaLabels();
  });
}
