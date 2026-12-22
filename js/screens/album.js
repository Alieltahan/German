/* Wortschatz-Album: every word as a collectible card, shaded by how well it is known. */
(function (KL) {
  const { esc } = KL.core.utils;
  const store = KL.core.store;

  /* box in the spaced-review schedule -> status */
  const STATUS = [
    { k: 'new', label: 'New', icon: '🌱' },
    { k: 'learning', label: 'Learning', icon: '📘' },
    { k: 'strong', label: 'Strong', icon: '💪' },
    { k: 'master', label: 'Mastered', icon: '🏆' }
  ];
  const UNSEEN = { k: 'unseen', label: 'Not met yet', icon: '❔' };

  function statusOf(entry) {
    if (!entry) return UNSEEN;
    const b = entry.b;
    return b <= 1 ? STATUS[0] : b <= 3 ? STATUS[1] : b === 4 ? STATUS[2] : STATUS[3];
  }

  /* all single words and phrases of every level, once each (story sentences are left out) */
  function collect() {
    const seen = new Set();
    return KL.data.levels.map((L) => ({
      L,
      words: L.packs.filter((p) => !p.story).flatMap((p) => p.w).filter((w) => (seen.has(w.de) ? false : seen.add(w.de)))
    }));
  }

  KL.screens.album = function (openDe) {
    const srs = store.srs();
    const groups = collect();
    const all = groups.flatMap((g) => g.words);
    const met = all.filter((w) => srs[w.de]).length;
    const mastered = all.filter((w) => statusOf(srs[w.de]).k === 'master').length;
    KL.nav.mount().innerHTML = `${KL.ui.backButton('Map')}
  <h1>🗂️ Wortschatz-Album</h1>
  <p class="sub"><b>${met}</b> of ${all.length} words collected · <b>${mastered}</b> mastered. Practise a word to collect it.</p>
  <div class="album-key">${[UNSEEN, ...STATUS].map((s) => `<span class="st ${s.k}">${s.icon} ${s.label}</span>`).join('')}</div>
  <div id="detail" class="album-detail" role="status"></div>
  ${groups.map((g) => `<h2 class="section-title">${g.L.emoji} Stage ${g.L.n}: ${esc(g.L.name)}</h2>
  <div class="album-grid">${g.words.map((w) => {
    const s = statusOf(srs[w.de]);
    return `<button class="card-w ${s.k}" data-de="${esc(w.de)}" aria-label="${esc(s.k === 'unseen' ? 'Not met yet' : w.de + ', ' + s.label)}">
      <span class="e">${s.k === 'unseen' ? '❔' : esc(w.emoji)}</span><span class="g">${s.k === 'unseen' ? '???' : esc(w.de)}</span></button>`;
  }).join('')}</div>`).join('')}`;
    document.getElementById('b').onclick = () => KL.nav.go('home');
    const detail = document.getElementById('detail');
    function show(de) {
      const w = all.find((x) => x.de === de);
      const e = srs[de];
      const s = statusOf(e);
      if (!e) {
        detail.innerHTML = '❔ You have not met this word yet. Play its pack to collect it!';
        return;
      }
      detail.innerHTML = `<div class="big-e">${KL.ui.picture(w)}</div>
      <div><b>${esc(w.de)}</b> · ${esc(w.en)}<br><small>${esc(w.ph || w.tip)}</small><br><small>${s.icon} ${s.label}</small></div>
      <button class="speak" id="hear" aria-label="Hear ${esc(w.de)}">🔊</button>`;
      document.getElementById('hear').onclick = () => KL.core.speech.say(w.de);
      KL.core.speech.say(w.de);
    }
    document.querySelectorAll('.card-w').forEach((b) => { b.onclick = () => show(b.dataset.de); });
    if (openDe) show(openDe);
  };
})(window.KL);
