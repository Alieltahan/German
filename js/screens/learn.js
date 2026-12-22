/* Flashcards: picture, word, translation, speaker, pronunciation and a sound tip. */
(function (KL) {
  const { esc } = KL.core.utils;
  const say = KL.core.speech.say;

  KL.screens.learn = function (L, p, i) {
    const w = p.w[i];
    const last = i >= p.w.length - 1;
    const $app = KL.nav.mount();
    $app.innerHTML = `${KL.ui.backButton(p.backLabel || p.title)}
  <div class="prog"><i style="width:${(i + 1) / p.w.length * 100}%"></i></div>
  <div class="hint-row">${KL.ui.hintButton()}${KL.ui.speedPicker()}</div>
  <div class="fc">
    <div class="em">${KL.ui.picture(w)}</div>
    <div class="de">${esc(w.de)}</div>
    <div class="en hint-en">${esc(w.en)}</div>
    <button class="speak" id="sp" aria-label="Hear ${esc(w.de)}">🔊</button>
    ${w.ph ? `<div class="ph">say: ${esc(w.ph)}</div>` : ''}
    ${w.tip ? `<div class="tip">💡 ${esc(w.tip)}</div>` : ''}
  </div>
  <div class="row">
    ${i > 0 ? '<button class="btn ghost" id="pv">← Back</button>' : ''}
    <button class="btn" id="nx">${last ? (p.afterLabel || 'Let\'s play! 🏀') : 'Next →'}</button>
  </div>
  <p class="sub" style="text-align:center;margin-top:14px">Echo Coach: say it 3 times. Loud, soft, then like a robot! 🤖</p>`;
    document.getElementById('b').onclick = () => (p.back ? KL.nav.go(...p.back) : KL.nav.go('packMenu', L, p));
    KL.ui.bindHints();
    KL.ui.bindSpeed(() => w.de);
    document.getElementById('sp').onclick = () => say(w.de);
    const pv = document.getElementById('pv');
    if (pv) pv.onclick = () => KL.nav.go('learn', L, p, i - 1);
    document.getElementById('nx').onclick = () => (last ? KL.nav.go(...(p.after || ['game', L, p])) : KL.nav.go('learn', L, p, i + 1));
    setTimeout(() => say(w.de), 250);
  };
})(window.KL);
