/* Level map. */
(function (KL) {
  const { esc } = KL.core.utils;
  const store = KL.core.store;

  KL.screens.home = function () {
    const levels = KL.data.levels;
    const $app = KL.nav.mount();
    $app.innerHTML = `<h1>${KL.ui.jersey()}Willkommen, ${esc(store.profile().name || 'Spieler')}! 👋</h1>
  <p class="sub">Five stages from the street court to the national team. Win a star in every pack to unlock the next stage.</p>
  <button class="mission" id="mission"><span class="ic">📅</span>
    <span><b>Daily mission</b><span class="d">${store.missionDoneToday() ? 'Done for today ✅' : 'A few new words and a review · ~10 min'}</span></span>
    <span class="tag">🔥 ${store.streak()}</span></button>
  ${levels.map((L) => {
    const open = store.isOpen(L);
    return `<button class="level ${open ? 'open' : 'locked'}" data-n="${L.n}" ${open ? '' : 'aria-disabled="true"'}>
    <span class="ic">${open ? L.emoji : '🔒'}</span>
    <span><b>Level ${L.n}: ${esc(L.name)}</b><span class="d">${esc(L.en)} · ${esc(L.desc)}</span></span>
    <span class="tag ${open ? '' : 'lock'}">${open ? store.levelDone(L) + ' / ' + L.packs.length + ' packs' : 'locked'}</span></button>`;
  }).join('')}
  <div class="more"><button class="btn ghost small" id="profile">👤 My player</button>
  <button class="btn ghost small" id="shop">🛍️ Shop</button>
  <button class="btn ghost small" id="songs">🎵 Songs</button>
  <button class="btn ghost small" id="sounds">🔤 Sounds</button>
  <button class="btn ghost small" id="trophies">🏅 Trophies</button>
  <button class="btn ghost small" id="album">🗂️ Word album</button>
  <button class="btn ghost small" id="parents">👪 Parents' corner</button></div>`;
    $app.querySelectorAll('.level.open').forEach((b) => {
      b.onclick = () => KL.nav.go('levelMenu', levels[+b.dataset.n - 1]);
    });
    document.getElementById('mission').onclick = () => KL.nav.go('mission');
    document.getElementById('profile').onclick = () => KL.nav.go('profile');
    document.getElementById('shop').onclick = () => KL.nav.go('shop');
    document.getElementById('songs').onclick = () => KL.nav.go('songs');
    document.getElementById('sounds').onclick = () => KL.nav.go('sounds');
    document.getElementById('trophies').onclick = () => KL.nav.go('trophies');
    document.getElementById('album').onclick = () => KL.nav.go('album');
    document.getElementById('parents').onclick = () => KL.nav.go('parent');
  };
})(window.KL);
