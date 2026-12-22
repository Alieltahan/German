/* Üben: typing words (translate or dictation) and building sentences from word tiles. */
(function (KL) {
  const { shuffle, esc } = KL.core.utils;
  const store = KL.core.store;
  const say = KL.core.speech.say;
  const tm = KL.core.textmatch;

  KL.screens.practice = function (L, p) {
    const order = shuffle(p.w).slice(0, 6);
    const total = order.length;
    let idx = 0;
    let score = 0;

    function ask() {
      const w = order[idx];
      const kind = tm.exerciseFor(w);
      const dictate = kind === 'type' && Math.random() < 0.5;
      KL.nav.mount().innerHTML = `${KL.ui.backButton(p.backLabel || p.title)}
    ${KL.ui.scoreBar(`Aufgabe ${idx + 1} / ${total}`, `🏀 ${score}`)}
    ${KL.ui.courtHtml()}
    <div class="q">${dictate
    ? '<div class="ask">Listen and type what you hear! 👂</div><button class="speak" id="sp" aria-label="Hear the word">🔊</button>'
    : `<div class="em">${KL.ui.picture(w)}</div><div class="en">${esc(w.en)}</div>
       <div class="ask">${kind === 'tiles' ? 'Build the sentence' : 'Type it in German'}</div>`}</div>
    <div id="ex"></div>
    <div class="fb" id="fb" role="status"></div>`;
      document.getElementById('b').onclick = () => KL.nav.go(...(p.back || ['packMenu', L, p]));
      if (dictate) {
        document.getElementById('sp').onclick = () => say(w.de);
        setTimeout(() => say(w.de), 300);
      }
      const done = (ok, info) => {
        if (ok) score++;
        store.recordWord(w.de, ok && !info.hint);
        const shown = ok ? KL.ui.good(KL.ui.cheer() + ' 🎉 ' + (info.note || 'Super!'))
          : KL.ui.bad('Fast! It is <b>' + esc(w.de) + '</b>');
        KL.ui.feedback(shown);
        say(w.de);
        KL.ui.shoot(ok);
        setTimeout(() => {
          idx++;
          if (idx < total) ask();
          else KL.nav.go('result', L, p, score, total, ['practice', L, p], 'answers right');
        }, ok ? 1700 : 2400);
      };
      const ex = document.getElementById('ex');
      if (kind === 'tiles') KL.ui.mountTiles(ex, w, done);
      else KL.ui.mountTyping(ex, w, done);
    }
    ask();
  };
})(window.KL);
