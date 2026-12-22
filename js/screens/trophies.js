/* Trophy room: all badges, earned ones in colour. */
(function (KL) {
  const { esc } = KL.core.utils;

  KL.screens.trophies = function () {
    const all = KL.core.badges.list();
    const got = all.filter((b) => b.earned).length;
    KL.nav.mount().innerHTML = `${KL.ui.backButton('Map')}
  <h1>🏅 Trophy room</h1>
  <p class="sub"><b>${got}</b> of ${all.length} badges earned.</p>
  <div class="badge-grid">${all.map((b) => `<div class="bdg ${b.earned ? 'on' : 'off'}" aria-label="${esc(b.title)}${b.earned ? ', earned' : ', not yet'}">
    <span class="e">${b.earned ? b.emoji : '🔒'}</span><b>${esc(b.title)}</b>
    <small>${b.earned ? 'Earned! 🎉' : esc(b.how)}</small>
    ${b.earned ? '' : `<span class="bar"><i style="width:${Math.round(b.have / b.need * 100)}%"></i></span><small>${b.have} / ${b.need}</small>`}</div>`).join('')}</div>`;
    document.getElementById('b').onclick = () => KL.nav.go('home');
  };
})(window.KL);
