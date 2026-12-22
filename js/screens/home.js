/* Level map. */
(function (KL) {
  const { esc } = KL.core.utils;
  const store = KL.core.store;

  KL.screens.home = function () {
    const levels = KL.data.levels;
    const $app = KL.nav.mount();
    $app.innerHTML = `<h1>${KL.ui.jersey()}Willkommen, ${esc(store.profile().name || 'Spieler')}! 👋</h1>
  <p class="sub">Level 1 teaches the basics in five stages. Level 2 goes deeper with articles to read and stories to listen to. Level 3 is the long road to B1. Win a star in every pack to unlock the next stage.</p>
  <button class="mission" id="mission"><span class="ic">📅</span>
    <span><b>Daily mission</b><span class="d">${store.missionDoneToday() ? 'Done for today ✅' : 'A few new words and a review · ~10 min'}</span></span>
    <span class="tag">🔥 ${store.streak()}</span></button>
  <button class="mission echo" id="echo"><span class="ic">🗣️</span>
    <span><b>Repeat after me</b><span class="d">Listen and say it out loud · ~5 min</span></span>
    <span class="tag">${store.echoCount()} said</span></button>
  ${KL.data.courses.map((C) => `<h2 class="section-title course" data-course="${C.n}">${C.emoji} Level ${C.n}: ${esc(C.name)} <small>${esc(C.en)}</small></h2>
  <p class="sub">${esc(C.desc)}</p>
  ${levels.filter((L) => L.course === C.n).map((L) => {
    const open = store.isOpen(L);
    return `<button class="level ${open ? 'open' : 'locked'}" data-n="${L.n}" ${open ? '' : 'aria-disabled="true"'}>
    <span class="ic">${open ? L.emoji : '🔒'}</span>
    <span><b>Stage ${L.n}: ${esc(L.name)}</b><span class="d">${esc(L.en)} · ${esc(L.desc)}</span></span>
    <span class="tag ${open ? '' : 'lock'}"${open ? ` aria-label="${store.levelDone(L)} of ${L.packs.length} packs done"` : ''}>${open ? store.levelDone(L) + ' / ' + L.packs.length : 'locked'}</span></button>`;
  }).join('')}`).join('')}
  <div class="more"><button class="btn ghost small" id="profile">👤 My player</button>
  <button class="btn ghost small" id="shop">🛍️ Shop</button>
  <button class="btn ghost small" id="songs">🎵 Songs</button>
  <button class="btn ghost small" id="sounds">🔤 Sounds</button>
  <button class="btn ghost small" id="trophies">🏅 Trophies</button>
  <button class="btn ghost small" id="album">🗂️ Word album</button>
  <button class="btn ghost small" id="parents">👪 Parents' corner</button></div>`;
    $app.querySelectorAll('.level.open').forEach((b) => {
      b.onclick = () => KL.nav.go('levelMenu', levels.find((x) => x.n === +b.dataset.n));
    });
    document.getElementById('mission').onclick = () => KL.nav.go('mission');
    document.getElementById('echo').onclick = () => KL.nav.go('echoStart');
    document.getElementById('profile').onclick = () => KL.nav.go('profile');
    document.getElementById('shop').onclick = () => KL.nav.go('shop');
    document.getElementById('songs').onclick = () => KL.nav.go('songs');
    document.getElementById('sounds').onclick = () => KL.nav.go('sounds');
    document.getElementById('trophies').onclick = () => KL.nav.go('trophies');
    document.getElementById('album').onclick = () => KL.nav.go('album');
    document.getElementById('parents').onclick = () => KL.nav.go('parent');
  };
})(window.KL);
