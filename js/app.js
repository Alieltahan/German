/* Start-up: finish the data, wire the logo, show the level map. */
(function (KL) {
  KL.data.finalize();
  KL.core.speech.init();
  document.getElementById('logo').onclick = () => KL.nav.go('home');
  /* offline support: only on https or localhost, and never allowed to break the game */
  try {
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
      /* then fetch the recorded voice in the background, so sound works offline too */
      navigator.serviceWorker.ready.then((r) => r.active.postMessage({ audio: Object.keys(KL.data.voiceIndex).map((n) => 'audio/' + n + '.js') })).catch(() => {});
    }
  } catch (e) { /* ignore */ }
  KL.ui.applyTheme();
  KL.nav.go('home');
})(window.KL);
