/* Shared UI building blocks used by the screens. */
(function (KL) {
  const { esc } = KL.core.utils;
  const store = KL.core.store;

  /* ⭐⭐ + dimmed empty stars, always 3 in total */
  const stars = (n) => '⭐'.repeat(n) + '<span class="dim">' + '⭐'.repeat(3 - n) + '</span>';

  const updateTotal = () => {
    document.getElementById('starTotal').textContent = '⭐ ' + store.totalStars() + ' / ' + store.maxStars();
  };

  /* a drawn picture when the word has one (assets/img/<file>), otherwise its emoji */
  const picture = (w) => (w.img
    ? `<img class="pic" src="assets/img/${esc(w.img)}" alt="" width="96" height="96">`
    : w.emoji);

  const backButton = (label) => `<button class="back" id="b">← ${esc(label)}</button>`;

  const scoreBar = (left, right) => `<div class="scorebar"><span>${left}</span><span>${right}</span></div>`;

  /* English hints are always hidden when a screen is drawn; the button only shows them on this screen. */
  const hintButton = () => '<button class="btn ghost small hint-btn" id="hintbtn" aria-pressed="false">👁️ Show English</button>';
  function bindHints() {
    const app = document.getElementById('app');
    const btn = document.getElementById('hintbtn');
    app.classList.remove('hints-on');
    if (!btn) return;
    btn.onclick = () => {
      const on = app.classList.toggle('hints-on');
      btn.textContent = on ? '🙈 Hide English' : '👁️ Show English';
      btn.setAttribute('aria-pressed', on);
    };
  }

  /* Voice speed: − 100% +. sample() gives the text that is spoken after a change, so the new speed is heard. */
  const speedPicker = () => `<div class="speed" role="group" aria-label="Voice speed">
    <button class="btn ghost small" id="slower" aria-label="Slower">−</button>
    <span id="speedval" role="status"></span>
    <button class="btn ghost small" id="faster" aria-label="Faster">+</button></div>`;
  function bindSpeed(sample) {
    const slower = document.getElementById('slower');
    const faster = document.getElementById('faster');
    const paint = () => {
      const n = store.voiceSpeed();
      document.getElementById('speedval').textContent = (n < 90 ? '🐢' : n > 100 ? '🐇' : '🗣️') + ' ' + n + '%';
      slower.disabled = n <= 50;
      faster.disabled = n >= 120;
    };
    const step = (d) => () => { store.setVoiceSpeed(store.voiceSpeed() + d); paint(); KL.core.speech.speedChanged(sample()); };
    slower.onclick = step(-10);
    faster.onclick = step(10);
    paint();
  }

  const bubble = (who, de, en, me) => `<div class="bub ${me ? 'me' : ''}"><span class="av">${who}</span>` +
    `<div class="t">${esc(de)}<small class="hint-en">${esc(en)}</small></div></div>`;

  /* labels: array of strings -> list of answer buttons */
  const optionsHtml = (labels) => '<div class="opts">' +
    labels.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join('') + '</div>';

  /* One answer per question: marks the picked button, shows the right one, calls onPick(ok, picked). */
  function bindOptions(opts, isRight, onPick) {
    let locked = false;
    const buttons = document.querySelectorAll('#app .opt');
    buttons.forEach((btn) => {
      btn.onclick = () => {
        if (locked) return;
        locked = true;
        const picked = opts[+btn.dataset.k];
        const ok = isRight(picked);
        btn.classList.add(ok ? 'good' : 'bad');
        if (!ok) buttons.forEach((b) => { if (isRight(opts[+b.dataset.k])) b.classList.add('good'); });
        onPick(ok, picked);
      };
    });
  }

  const feedback = (html) => { document.getElementById('fb').innerHTML = html; };
  const good = (t) => `<span style="color:#1f8c58">${t}</span>`;
  const bad = (t) => `<span style="color:#b6343a">${t}</span>`;

  /* basketball court with a ball that flies to the hoop (right answer) or misses (wrong answer) */
  const courtHtml = () => {
    const sport = KL.ui.currentSport ? KL.ui.currentSport() : 'basketball';
    const scene = KL.ui.sports ? KL.ui.sports[sport].html : '';
    return '<div class="court sport-' + sport + '" id="court" aria-hidden="true">' + scene +
      '<div class="ball" id="ball">' + (KL.ui.ballEmoji ? KL.ui.ballEmoji() : '🏀') + '</div></div>';
  };

  function shoot(ok) {
    const ball = document.getElementById('ball');
    const court = document.getElementById('court');
    if (!ball || !court || !ball.animate) return;
    const cr = court.getBoundingClientRect();
    const br = ball.getBoundingClientRect();
    const dx = (cr.right - cr.left) - 64 - (br.left - cr.left);
    const dy = -(br.top - cr.top) + 56;
    let frames = ok ? [
      { transform: 'translate(0,0)' },
      { transform: `translate(${dx * 0.55}px,${dy - 60}px)`, offset: 0.5 },
      { transform: `translate(${dx}px,${dy}px)`, offset: 0.78 },
      { transform: `translate(${dx}px,${dy + 70}px)`, offset: 1 }
    ] : [
      { transform: 'translate(0,0)' },
      { transform: `translate(${dx * 0.5}px,${dy - 50}px)`, offset: 0.45 },
      { transform: `translate(${dx - 16}px,${dy - 8}px)`, offset: 0.7 },
      { transform: `translate(${dx * 0.55}px,0px)`, offset: 1 }
    ];
    const sp = KL.ui.sports && KL.ui.sports[KL.ui.currentSport()];
    if (sp && sp.flight) frames = sp.flight(ok, cr.width);
    ball.animate(frames, { duration: 1200, easing: 'ease-in-out', fill: 'forwards' });
  }

  KL.ui = Object.assign(KL.ui, {
    stars, updateTotal, picture, backButton, scoreBar, bubble, hintButton, bindHints, speedPicker, bindSpeed, optionsHtml, bindOptions,
    feedback, good, bad, courtHtml, shoot
  });
})(window.KL);
