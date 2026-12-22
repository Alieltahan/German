/* Badges: earned from progress that is already stored. Nothing extra is saved. */
(function (KL) {
  function stats() {
    const store = KL.core.store;
    const srs = store.srs();
    const boxes = Object.values(srs).map((e) => e.b);
    return {
      stars: store.totalStars(),
      met: boxes.length,
      mastered: boxes.filter((b) => b >= 5).length,
      best: store.bestStreak(),
      days: store.practiceDays(),
      blitz: store.blitzCount(),
      echo: store.echoCount()
    };
  }

  function list() {
    const store = KL.core.store;
    const s = stats();
    const out = [];
    KL.data.levels.forEach((L) => out.push({
      id: 'lv' + L.n, emoji: L.emoji, title: 'Stage ' + L.n + ': ' + L.name,
      how: 'Win a star in every pack of stage ' + L.n + '.',
      have: store.levelDone(L), need: L.packs.length
    }));
    KL.data.levels.forEach((L) => out.push({
      id: 'boss' + L.n, emoji: '👑', title: 'Boss of stage ' + L.n,
      how: 'Win a star in the Boss round of stage ' + L.n + '.',
      have: store.stars('boss' + L.n) >= 1 ? 1 : 0, need: 1
    }));
    out.push(
      { id: 'st1', emoji: '⭐', title: 'First star', how: 'Win your first star.', have: s.stars, need: 1 },
      { id: 'st50', emoji: '🌟', title: 'Star collector', how: 'Collect 50 stars.', have: s.stars, need: 50 },
      { id: 'w25', emoji: '🗂️', title: 'Word collector', how: 'Meet 25 words.', have: s.met, need: 25 },
      { id: 'w100', emoji: '📚', title: 'Word hoarder', how: 'Meet 100 words.', have: s.met, need: 100 },
      { id: 'm10', emoji: '🏆', title: 'Word master', how: 'Master 10 words (box 5 of the review).', have: s.mastered, need: 10 },
      { id: 'd5', emoji: '📆', title: 'Regular', how: 'Practise on 5 different days.', have: s.days, need: 5 },
      { id: 's3', emoji: '🔥', title: 'On fire', how: 'Finish the daily mission 3 days in a row.', have: s.best, need: 3 },
      { id: 's7', emoji: '☄️', title: 'Unstoppable', how: 'Finish the daily mission 7 days in a row.', have: s.best, need: 7 },
      { id: 'ec', emoji: '🗣️', title: 'Echo champion', how: 'Repeat 20 words out loud in Repeat after me.', have: s.echo, need: 20 },
      { id: 'bz', emoji: '⏱️', title: 'Speedster', how: 'Play Blitz in 3 different packs.', have: s.blitz, need: 3 }
    );
    out.forEach((b) => { b.have = Math.min(b.have, b.need); b.earned = b.have >= b.need; });
    return out;
  }

  KL.core.badges = { list };
})(window.KL);
