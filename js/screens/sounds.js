/* Sound lab: German sounds with a how-to and words to hear. */
(function (KL) {
  const { esc } = KL.core.utils;

  KL.screens.sounds = function () {
    KL.nav.mount().innerHTML = `${KL.ui.backButton('Map')}
  <h1>🔤 Sound lab</h1>
  <p class="sub">German sounds that are new for English speakers. Tap 🔊 and copy what you hear!</p>
  ${KL.ui.speedPicker()}
  ${KL.data.sounds.map((s) => `<div class="sound"><div class="sym"><span>${s.emoji}</span><b>${esc(s.sym)}</b></div>
    <div class="sbody"><b>${esc(s.title)}</b><p>${esc(s.how)}</p>
    ${s.words.map((w) => `<button class="sw" data-de="${esc(w[0])}"><span class="sp">🔊</span><span class="wp">${esc(w[3])}</span><span><b>${esc(w[0])}</b> · ${esc(w[1])}<small>${esc(w[2])}</small></span></button>`).join('')}</div></div>`).join('')}`;
    document.getElementById('b').onclick = () => KL.nav.go('home');
    let last = 'Guten Morgen!';
    KL.ui.bindSpeed(() => last);
    document.querySelectorAll('.sw').forEach((b) => {
      /* "der Baum, die Bäume" holds two words: speak them as written */
      b.onclick = () => { last = b.dataset.de.replace(/^(der|die|das) /, ''); KL.core.speech.say(last); };
    });
  };
})(window.KL);
