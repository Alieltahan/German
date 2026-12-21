/* Level map. */
(function (KL) {
  const { esc } = KL.core.utils;
  const store = KL.core.store;

  KL.screens.home = function () {
    const levels = KL.data.levels;
    const $app = KL.nav.mount();
    $app.innerHTML = `<h1>Willkommen, Spieler! 👋</h1>
  <p class="sub">Five stages from the street court to the national team. Win a star in every pack to unlock the next stage.</p>
  ${levels.map((L) => {
    const open = store.isOpen(L);
    return `<button class="level ${open ? 'open' : 'locked'}" data-n="${L.n}" ${open ? '' : 'aria-disabled="true"'}>
    <span class="ic">${open ? L.emoji : '🔒'}</span>
    <span><b>Level ${L.n}: ${esc(L.name)}</b><span class="d">${esc(L.en)} · ${esc(L.desc)}</span></span>
    <span class="tag ${open ? '' : 'lock'}">${open ? store.levelDone(L) + ' / ' + L.packs.length + ' packs' : 'locked'}</span></button>`;
  }).join('')}
  <div class="row"><button class="btn ghost small" id="unl">${store.unlockAll() ? '🔒 Lock stages again' : '🔓 Parents: open all stages'}</button></div>`;
    $app.querySelectorAll('.level.open').forEach((b) => {
      b.onclick = () => KL.nav.go('levelMenu', levels[+b.dataset.n - 1]);
    });
    document.getElementById('unl').onclick = () => { store.toggleUnlockAll(); KL.nav.go('home'); };
  };
})(window.KL);
