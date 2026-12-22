/* List of packs inside one level. */
(function (KL) {
  const { esc } = KL.core.utils;
  const store = KL.core.store;

  KL.screens.levelMenu = function (L) {
    const $app = KL.nav.mount();
    const lessons = (KL.data.grammar || []).filter((g) => g.level === L.n);
    $app.innerHTML = `${KL.ui.backButton('Map')}
  <h1>Stage ${L.n}: ${esc(L.name)} ${L.emoji}</h1>
  <p class="sub">Choose a pack. Learn the words first, then take your shots!</p>
  ${L.packs.map((p) => `<button class="pack" data-id="${p.id}"><span class="ic">${p.emoji}</span>
    <span><b>${esc(p.title)}</b><small>${esc(p.sub)}</small></span>
    <span class="stars" aria-label="${store.stars(p.id)} of 3 stars">${KL.ui.stars(store.stars(p.id))}</span></button>`).join('')}
  <button class="pack boss ${KL.core.bossOpen(L) ? '' : 'locked'}" id="boss"><span class="ic">${KL.core.bossOpen(L) ? '👑' : '🔒'}</span>
    <span><b>Boss round</b><small>${KL.core.bossOpen(L) ? '10 mixed questions from this whole stage' : 'Win a star in every pack to unlock'}</small></span>
    <span class="stars" aria-label="${store.stars('boss' + L.n)} of 3 stars">${KL.ui.stars(store.stars('boss' + L.n))}</span></button>
  ${lessons.length ? `<h2 class="section-title">📐 Grammatik</h2>${lessons.map((g) => `<button class="pack lesson" data-g="${g.id}"><span class="ic">${g.emoji}</span>
    <span><b>${esc(g.title)}</b><small>Short lesson and quiz</small></span>
    <span class="stars" aria-label="${store.stars('g_' + g.id)} of 3 stars">${KL.ui.stars(store.stars('g_' + g.id))}</span></button>`).join('')}` : ''}`;
    const vids = (KL.data.videos || {})[L.n] || [];
    if (vids.length) {
      $app.insertAdjacentHTML('beforeend', `<h2 class="section-title">▶️ YouTube practice / Songs</h2>
  <p class="sub">Ask a grown-up to watch with you. Each link opens a YouTube search in a new tab: pick a video and sing or repeat along. You can also use the chants in <b>🎵 Songs</b> on the map.</p>
  ${vids.map((v) => `<a class="pack yt" href="${KL.data.ytUrl(v.q)}" target="_blank" rel="noopener noreferrer"><span class="ic">▶️</span>
    <span><b>${esc(v.title)}</b><small>${esc(v.why)} Look for: ${esc(v.ch)}</small></span><span class="stars" aria-hidden="true">↗</span></a>`).join('')}`);
    }
    document.getElementById('b').onclick = () => KL.nav.go('home');
    $app.querySelector('#boss').onclick = () => { if (KL.core.bossOpen(L)) KL.nav.go('boss', L); };
    $app.querySelectorAll('.pack:not(.lesson):not(.boss):not(.yt)').forEach((b) => {
      b.onclick = () => KL.nav.go('packMenu', L, KL.data.findPack(b.dataset.id));
    });
    $app.querySelectorAll('.pack.lesson').forEach((b) => {
      b.onclick = () => KL.nav.go('grammar', L, lessons.find((g) => g.id === b.dataset.g));
    });
  };
})(window.KL);
