/* Short stories: read line by line, then answer three questions. */
(function (KL) {
  const { shuffle, esc } = KL.core.utils;
  const say = KL.core.speech.say;

  KL.screens.readStory = function (L, p) {
    const s = p.story;
    KL.nav.mount().innerHTML = `${KL.ui.backButton(p.title)}
  <h1>📖 ${esc(s.title)}</h1>
  <p class="sub">Tap 🔊 to hear each line.</p>
  <div id="lines" class="eng">${s.lines.map((l, i) => `<div class="line"><button class="speak" data-i="${i}" aria-label="Hear line ${i + 1}">🔊</button>
    <div class="tx">${esc(l[0])}<small>${esc(l[1])}</small></div></div>`).join('')}</div>
  <div class="row">
    <button class="btn ghost" id="en">🇬🇧 Show English</button>
    <button class="btn alt" id="all">▶️ Read all</button>
    <button class="btn" id="quiz">Questions →</button>
  </div>`;
    document.getElementById('b').onclick = () => KL.nav.go('packMenu', L, p);
    document.querySelectorAll('#lines .speak').forEach((b) => { b.onclick = () => say(s.lines[+b.dataset.i][0]); });
    document.getElementById('en').onclick = () => document.getElementById('lines').classList.toggle('on');
    /* read the whole story, highlighting the line that is being read */
    let stopReading = null;
    const allBtn = document.getElementById('all');
    const lineEls = [...document.querySelectorAll('#lines .line')];
    const reset = () => { stopReading = null; allBtn.textContent = '▶️ Read all'; lineEls.forEach((el) => el.classList.remove('now')); };
    allBtn.onclick = () => {
      if (stopReading) { stopReading(); return; }
      allBtn.textContent = '⏹️ Stop';
      stopReading = KL.core.speech.sayLines(s.lines.map((l) => l[0]), {
        onLine(i) {
          lineEls.forEach((el, k) => el.classList.toggle('now', k === i));
          if (lineEls[i].scrollIntoView) lineEls[i].scrollIntoView({ block: 'nearest' });
        },
        onDone: reset,
        onStop: reset
      });
    };
    document.getElementById('b').addEventListener('click', () => { if (stopReading) stopReading(); });
    document.getElementById('quiz').addEventListener('click', () => { if (stopReading) stopReading(); });
    document.getElementById('quiz').onclick = () => KL.nav.go('storyQuiz', L, p);
  };

  KL.screens.storyQuiz = function (L, p) {
    const s = p.story;
    let idx = 0;
    let score = 0;

    function ask() {
      const q = s.qs[idx];
      const opts = shuffle(q.slice(1));
      KL.nav.mount().innerHTML = `${KL.ui.backButton(p.title)}
    ${KL.ui.scoreBar(`Frage ${idx + 1} / ${s.qs.length}`, `🏀 ${score}`)}
    ${KL.ui.courtHtml()}
    <div class="q"><div class="ask">${esc(q[0])}</div><button class="speak" id="sp" aria-label="Hear the question">🔊</button></div>
    ${KL.ui.optionsHtml(opts)}
    <div class="fb" id="fb" role="status"></div>`;
      document.getElementById('b').onclick = () => KL.nav.go('readStory', L, p);
      document.getElementById('sp').onclick = () => say(q[0]);
      KL.ui.bindOptions(opts, (o) => o === q[1], (ok) => {
        if (ok) score++;
        KL.ui.feedback(ok ? KL.ui.good('Richtig! 🎉') : KL.ui.bad('Not quite. Read the story again!'));
        KL.ui.shoot(ok);
        setTimeout(() => {
          idx++;
          if (idx < s.qs.length) ask();
          else KL.nav.go('result', L, p, score, s.qs.length, ['storyQuiz', L, p], 'answers right');
        }, 1700);
      });
    }
    ask();
  };
})(window.KL);
