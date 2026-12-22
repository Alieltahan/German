/* Boss round: ten mixed questions from a whole level (translate, listen, conversation). */
(function (KL) {
  const { shuffle, esc } = KL.core.utils;
  const store = KL.core.store;
  const COUNT = 10;

  function build(L) {
    const packs = L.packs.filter((p) => !p.story);
    const words = packs.flatMap((p) => p.w);
    const dialogs = packs.flatMap((p) => p.dialogs || []);
    const qs = [];
    const pick3 = (w, key) => {
      const seen = new Set([w[key]]);
      const others = shuffle(words).filter((x) => x !== w && (seen.has(x[key]) ? false : seen.add(x[key]))).slice(0, 2);
      return shuffle([w, ...others]);
    };
    shuffle(dialogs).slice(0, 2).forEach((d) => {
      const last = d.lines[d.lines.length - 1];
      qs.push({ kind: 'talk', ask: `<div class="ask">${esc(last[1])}</div><div class="ask">Your reply? 🧒</div>`, opts: shuffle([d.ans, ...d.bad]), right: d.ans, say: last[1] });
    });
    const need = COUNT - qs.length;
    const pool = shuffle(words);
    pool.slice(0, need).forEach((w, k) => {
      if (k % 3 === 2) {
        const o = pick3(w, 'en');
        qs.push({ kind: 'hear', w, ask: '<div class="ask">Listen and choose! 👂</div><button class="speak" id="sp" aria-label="Hear it again">🔊</button>', opts: o.map((x) => x.en), right: w.en, say: w.de });
      } else {
        const o = pick3(w, 'de');
        qs.push({ kind: 'word', w, ask: `<div class="em">${KL.ui.picture(w)}</div><div class="en">${esc(w.en)}</div><div class="ask">Which German?</div>`, opts: o.map((x) => x.de), right: w.de, say: w.de });
      }
    });
    return shuffle(qs);
  }

  KL.screens.boss = function (L) {
    const qs = build(L);
    const total = qs.length;
    const stand = { id: 'boss' + L.n, title: 'Boss: ' + L.name, boss: true, doneLabel: 'Stage ' + L.n, doneTo: ['levelMenu', L] };
    let idx = 0;
    let score = 0;
    function ask() {
      const q = qs[idx];
      KL.nav.mount().innerHTML = `${KL.ui.backButton('Stage ' + L.n)}
    ${KL.ui.scoreBar(`👑 Boss ${idx + 1} / ${total}`, `🏀 ${score}`)}
    ${KL.ui.courtHtml()}
    <div class="q">${q.ask}</div>
    ${KL.ui.optionsHtml(q.opts)}
    <div class="fb" id="fb" role="status"></div>`;
      document.getElementById('b').onclick = () => KL.nav.go('levelMenu', L);
      const sp = document.getElementById('sp');
      if (sp) sp.onclick = () => KL.core.speech.say(q.say);
      if (q.kind === 'hear') setTimeout(() => KL.core.speech.say(q.say), 300);
      KL.ui.bindOptions(q.opts, (o) => o === q.right, (ok) => {
        if (ok) score++;
        if (q.w) store.recordWord(q.w.de, ok);
        KL.ui.feedback(ok ? KL.ui.good(KL.ui.cheer() + ' 🎉') : KL.ui.bad('Right answer: <b>' + esc(q.right) + '</b>'));
        KL.ui.shoot(ok);
        setTimeout(() => {
          idx++;
          if (idx < total) ask();
          else KL.nav.go('result', L, stand, score, total, ['boss', L], 'boss questions right');
        }, ok ? 1500 : 2300);
      });
    }
    ask();
  };

  KL.core.bossOpen = (L) => store.unlockAll() || store.levelDone(L) === L.packs.length;
})(window.KL);
