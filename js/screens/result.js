/* End-of-round screen: awards stars and offers what to do next. */
(function (KL) {
  const store = KL.core.store;
  const { ratioStars } = KL.core.utils;

  /* again = ['screenName', ...args] to replay the same round */
  KL.screens.result = function (L, p, score, total, again, label) {
    const n = ratioStars(score, total);
    store.award(p.id, n);
    if (p.mission) store.completeMission();
    const title = p.mission ? 'Mission geschafft! 🎉' : n === 3 ? 'MVP! 🏆' : n >= 1 ? 'Gut gespielt! 👏' : 'Weiter üben! 💪';
    const streakLine = p.mission ? ` 🔥 ${store.streak()} ${store.streak() === 1 ? 'day' : 'days'} in a row.` : '';
    KL.nav.mount().innerHTML = `<div class="res">
    <div class="big">${KL.ui.stars(n)}</div>
    <h1>${title}</h1>
    <p class="sub">${score} of ${total} ${label}.${streakLine}</p>
    <div class="row">
      <button class="btn" id="again">Play again</button>
      <button class="btn alt" id="lrn">Learn</button>
      <button class="btn ghost" id="mn">Menu</button>
    </div></div>`;
    document.getElementById('again').onclick = () => KL.nav.go(...again);
    if (p.doneTo) {
      /* grammar quizzes: back to the lesson list */
      document.getElementById('lrn').remove();
      document.getElementById('mn').textContent = p.doneLabel || 'Back';
      document.getElementById('mn').onclick = () => KL.nav.go(...p.doneTo);
    } else if (p.review) {
      /* practice rounds: no pack to learn, go back to the parents' page instead */
      document.getElementById('lrn').remove();
      document.getElementById('mn').textContent = p.mission ? 'Map' : 'Parents';
      document.getElementById('mn').onclick = () => KL.nav.go(p.mission ? 'home' : 'parent');
      if (p.mission) document.getElementById('again').textContent = 'Another round';
    } else {
      document.getElementById('lrn').onclick = () => KL.nav.go('learn', L, p, 0);
      document.getElementById('mn').onclick = () => KL.nav.go('levelMenu', L);
    }
    KL.ui.updateTotal();
  };
})(window.KL);
