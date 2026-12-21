/* List of packs inside one level. */
(function (KL) {
  const { esc } = KL.core.utils;
  const store = KL.core.store;

  KL.screens.levelMenu = function (L) {
    const $app = KL.nav.mount();
    $app.innerHTML = `${KL.ui.backButton('Map')}
  <h1>Level ${L.n}: ${esc(L.name)} ${L.emoji}</h1>
  <p class="sub">Choose a pack. Learn the words first, then take your shots!</p>
  ${L.packs.map((p) => `<button class="pack" data-id="${p.id}"><span class="ic">${p.emoji}</span>
    <span><b>${esc(p.title)}</b><small>${esc(p.sub)}</small></span>
    <span class="stars" aria-label="${store.stars(p.id)} of 3 stars">${KL.ui.stars(store.stars(p.id))}</span></button>`).join('')}`;
    document.getElementById('b').onclick = () => KL.nav.go('home');
    $app.querySelectorAll('.pack').forEach((b) => {
      b.onclick = () => KL.nav.go('packMenu', L, KL.data.findPack(b.dataset.id));
    });
  };
})(window.KL);
