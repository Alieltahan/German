/* Daily mission: a few new words and a few words that are due for review, about 10 minutes. */
(function (KL) {
  const store = KL.core.store;
  const progress = KL.core.progress;

  KL.screens.mission = function () {
    const m = progress.dailyMission();
    const done = store.missionDoneToday();
    const L0 = KL.data.levels[0];
    const streak = store.streak();

    /* the quiz round and, before it, cards for the new words */
    const quiz = { id: '_mission', title: 'Daily mission', emoji: '📅', review: true, mission: true,
      w: m.words, pool: m.pool, back: ['mission'], backLabel: 'Mission' };
    const intro = { id: '_mission_new', title: 'New words', emoji: '🆕', review: true,
      w: m.newWords, back: ['mission'], backLabel: 'Mission', after: ['game', L0, quiz], afterLabel: 'Start the quiz! 🏀' };

    const empty = m.words.length < 3;
    KL.nav.mount().innerHTML = `${KL.ui.backButton('Map')}
  <h1>📅 Daily mission</h1>
  <p class="sub">${streak ? '🔥 ' + streak + (streak === 1 ? ' day' : ' days') + ' in a row' : 'Do a mission to start a streak.'}</p>
  <div class="mission-card">
    ${done ? '<div class="big-ok">✅</div><h2>Done for today!</h2><p class="sub">Come back tomorrow for the next words. Want more now?</p>' : `
    <div class="plan">
      <div class="chip"><b>🆕 ${m.newWords.length}</b><span>new</span></div>
      <div class="chip"><b>🔁 ${m.reviewCount}</b><span>review</span></div>
      <div class="chip"><b>⏱️ ~10</b><span>minutes</span></div>
    </div>
    <p class="sub">New words are shown first, then a short shooting quiz. Words he gets wrong come back sooner.</p>`}
    ${empty ? '<p class="sub">Not enough words yet. Win a pack in the level map first!</p>'
      : `<div class="row"><button class="btn" id="start">${done ? 'Extra round 🏀' : 'Start the mission 🏀'}</button></div>`}
  </div>`;
    document.getElementById('b').onclick = () => KL.nav.go('home');
    const start = document.getElementById('start');
    if (start) {
      start.onclick = () => (m.newWords.length ? KL.nav.go('learn', L0, intro, 0) : KL.nav.go('game', L0, quiz));
    }
  };
})(window.KL);
