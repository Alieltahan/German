/* Parents' corner: what has been learned, what needs practice, settings. */
(function (KL) {
  const { esc } = KL.core.utils;
  const store = KL.core.store;
  const progress = KL.core.progress;

  KL.screens.parent = function () {
    const s = progress.summary();
    const weak = progress.weakWords(10);
    const review = progress.reviewPack();
    KL.nav.mount().innerHTML = `${KL.ui.backButton('Map')}
  <h1>👪 Parents' corner</h1>
  <p class="sub">Progress is saved on this device and browser only.</p>

  <div class="stats">
    <div class="stat"><b>${s.stars} / ${s.maxStars}</b><span>stars</span></div>
    <div class="stat"><b>${s.packsDone} / ${s.packsTotal}</b><span>packs won</span></div>
    <div class="stat"><b>${s.days}</b><span>practice days</span></div>
    <div class="stat"><b>${s.wordsSeen}</b><span>words quizzed</span></div>
    <div class="stat"><b>🔥 ${s.streak}</b><span>day streak (best ${s.bestStreak})</span></div>
    <div class="stat"><b>${s.dueNow}</b><span>words due for review</span></div>
  </div>
  ${s.lastDay ? `<p class="sub">Last practice: ${esc(s.lastDay)}</p>` : '<p class="sub">No practice yet. Start with Level 1!</p>'}

  <h2>Last 7 days</h2>
  ${(() => {
    const days = store.dayStats(7);
    const max = Math.max(1, ...days.map((d) => d.n));
    const n = days.reduce((a, d) => a + d.n, 0);
    const ok = days.reduce((a, d) => a + d.ok, 0);
    const act = days.filter((d) => d.n > 0).length;
    return `<div class="week" role="img" aria-label="Answers per day over the last 7 days">${days.map((d) => `<div class="d"><span>${d.n || ''}</span><div class="bar ${d.n ? '' : 'zero'}" style="height:${Math.round(d.n / max * 70)}px"></div><span>${esc(d.date.slice(5))}</span></div>`).join('')}</div>
    <p class="sub">${act} of 7 days practiced · ${n} answers · ${n ? Math.round(ok / n * 100) + '% right' : 'no answers yet'}</p>`;
  })()}

  <h2>Levels</h2>
  ${s.levels.map((l) => `<div class="lv"><div class="lvtop"><span>${l.L.emoji} Level ${l.L.n}: ${esc(l.L.name)}</span>
    <span>${l.stars} / ${l.maxStars} ⭐</span></div>
    <div class="prog"><i style="width:${l.stars / l.maxStars * 100}%"></i></div></div>`).join('')}

  <h2>Needs practice</h2>
  ${weak.length ? weak.map((x, i) => `<div class="line"><button class="speak" data-i="${i}" aria-label="Hear ${esc(x.w.de)}">🔊</button>
    <div class="tx">${esc(x.w.de)}<small style="display:block">${esc(x.w.en)} · right ${x.ok}, wrong ${x.bad}</small></div></div>`).join('')
    : '<p class="sub">Nothing yet. Words he often gets wrong will show up here.</p>'}
  ${review ? '<div class="row"><button class="btn" id="review">🎯 Practice these words</button></div>' : ''}

  <h2>Rewards</h2>
  <div class="col"><a class="btn alt small linkbtn" href="stickers.html" target="_blank" rel="noopener">🖨️ Print the sticker chart</a>
    <a class="btn alt small linkbtn" href="guide.html" target="_blank" rel="noopener">📖 Parent guide: plan, activities, pronunciation</a>
    <a class="btn ghost small linkbtn" href="review.html" target="_blank" rel="noopener">🔎 Review sheet for a German speaker</a></div>

  <h2>Settings</h2>
  <div class="col">
    <button class="btn ghost small" id="unl">${store.unlockAll() ? '🔒 Lock stages again' : '🔓 Open all stages (free pace)'}</button>
    <button class="btn ghost small" id="voicecheck">🔊 Voice check: is German speech available?</button>
    <div id="resetbox"><button class="btn ghost small" id="reset">🗑️ Reset all progress</button></div>
  </div>`;

    document.getElementById('b').onclick = () => KL.nav.go('home');
    document.querySelectorAll('.line .speak').forEach((b) => { b.onclick = () => KL.core.speech.say(weak[+b.dataset.i].w.de); });
    if (review) document.getElementById('review').onclick = () => KL.nav.go('game', KL.data.levels[0], review);
    document.getElementById('voicecheck').onclick = () => KL.nav.go('voice');
    document.getElementById('unl').onclick = () => { store.toggleUnlockAll(); KL.nav.go('parent'); };

    /* two-step reset (the browser's confirm() dialog is not available everywhere) */
    document.getElementById('reset').onclick = () => {
      document.getElementById('resetbox').innerHTML = `<p class="sub">Delete all stars and practice history on this device?</p>
      <div class="row"><button class="btn small" id="yes">Yes, reset</button><button class="btn ghost small" id="no">Cancel</button></div>`;
      document.getElementById('no').onclick = () => KL.nav.go('parent');
      document.getElementById('yes').onclick = () => { store.resetAll(); KL.nav.go('parent'); };
    };
  };
})(window.KL);
