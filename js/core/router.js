/* Tiny screen router: screens register themselves in KL.screens, KL.nav.go('name', ...args) shows one. */
(function (KL) {
  KL.nav = {
    go(name, ...args) {
      window.scrollTo(0, 0);
      KL.screens[name](...args);
      if (KL.ui.skinBalls) KL.ui.skinBalls();
      KL.ui.updateTotal();
    },
    mount() { return document.getElementById('app'); }
  };
})(window.KL);
