/* Printable sticker chart: one row per pack with 3 star circles, one badge box per level. */
(function (KL) {
  const { esc } = KL.core.utils;
  const store = KL.core.store;
  KL.data.finalize();

  function circle(filled) {
    return `<span class="dot ${filled ? 'won' : ''}">${filled ? '⭐' : ''}</span>`;
  }

  function render() {
    const prefill = document.getElementById('prefill').checked;
    document.getElementById('chart').innerHTML = KL.data.levels.map((L) => {
      const rows = L.packs.map((p) => {
        const n = prefill ? store.stars(p.id) : 0;
        return `<div class="row-pack"><span class="pt">${p.emoji} ${esc(p.title)}</span>
        <span class="dots">${[0, 1, 2].map((i) => circle(i < n)).join('')}</span></div>`;
      }).join('');
      return `<section class="level-box">
      <h2>${L.emoji} Stage ${L.n}: ${esc(L.name)} <small>${esc(L.en)}</small></h2>
      <div class="level-body"><div class="packs">${rows}</div>
        <div class="badge-box" aria-label="Badge box for level ${L.n}"><span>Stage ${L.n}</span><b>🎽</b><small>badge</small></div>
      </div></section>`;
    }).join('');
  }

  document.getElementById('prefill').onchange = render;
  document.getElementById('print').onclick = () => { try { window.print(); } catch (e) { /* ignore */ } };
  render();
})(window.KL);

/* the sticker chart title shows the ball he chose in the shop */
(function (KL) {
  try {
    const sh = KL.core.store.shop();
    const b = KL.data.shop.balls.find((x) => x.id === sh.ball);
    const el = document.getElementById('passball');
    if (b && el) el.textContent = b.emoji;
  } catch (e) { /* keep the basketball */ }
})(window.KL);
