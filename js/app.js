/* Start-up: finish the data, wire the logo, show the level map. */
(function (KL) {
  KL.data.finalize();
  KL.core.speech.init();
  document.getElementById('logo').onclick = () => KL.nav.go('home');
  KL.ui.applyTheme();
  KL.nav.go('home');
})(window.KL);
