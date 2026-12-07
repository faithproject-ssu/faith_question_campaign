/* 정리용 서비스 워커
   예전 캠페인 앱이 방문자 브라우저에 남긴 오프라인 저장본을 지우고 스스로 해제합니다.
   한 번 실행되면 사라지므로, 이 파일은 그대로 두면 됩니다. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    const wins = await self.clients.matchAll({ type: 'window' });
    for (const w of wins) { try { w.navigate(w.url); } catch (err) { /* noop */ } }
  })());
});
