/* Memory: flip cards to pair each German word with its picture and English meaning. */
(function (KL) {
  const { shuffle, esc } = KL.core.utils;
  const store = KL.core.store;

  KL.screens.memory = function (L, p) {
    const seen = new Set();
    const words = shuffle(p.w).filter((w) => (seen.has(w.en) || seen.has(w.de) ? false : (seen.add(w.en), seen.add(w.de), true))).slice(0, 6);
    const pairs = words.length;
    /* one German card and one picture card per word */
    const cards = shuffle(words.flatMap((w, i) => [
      { i, html: `<span class="mg">${esc(w.de)}</span>`, de: true },
      { i, html: `<span class="me">${esc(w.emoji)}</span><span class="mg">${esc(w.en)}</span>`, de: false }
    ]));
    let open = [];
    let found = 0;
    let misses = 0;
    let busy = false;

    KL.nav.mount().innerHTML = `${KL.ui.backButton(p.title)}
  ${KL.ui.scoreBar('Memory', `<span id="mc">0 / ${pairs}</span>`)}
  <p class="sub">Find the German word and its picture. Tap a card to hear it.</p>
  <div class="mem-grid">${cards.map((c, k) => `<button class="mem" data-k="${k}" aria-label="Card ${k + 1}"><span class="front">❓</span><span class="back">${c.html}</span></button>`).join('')}</div>
  <div class="fb" id="fb" role="status"></div>`;
    document.getElementById('b').onclick = () => KL.nav.go('packMenu', L, p);
    const els = [...document.querySelectorAll('.mem')];

    els.forEach((el, k) => {
      el.onclick = () => {
        if (busy || el.classList.contains('up') || el.classList.contains('done')) return;
        el.classList.add('up');
        const c = cards[k];
        if (c.de) KL.core.speech.say(words[c.i].de);
        open.push(k);
        if (open.length < 2) return;
        busy = true;
        const [a, b] = open;
        open = [];
        if (cards[a].i === cards[b].i) {
          [a, b].forEach((x) => { els[x].classList.remove('up'); els[x].classList.add('done'); });
          store.recordWord(words[cards[a].i].de, true);
          found++;
          document.getElementById('mc').textContent = found + ' / ' + pairs;
          KL.ui.feedback(KL.ui.good('Richtig! 🎉 ' + esc(words[cards[a].i].de)));
          busy = false;
          if (found === pairs) {
            const score = Math.max(1, pairs - Math.max(0, misses - 3));
            setTimeout(() => KL.nav.go('result', L, p, score, pairs, ['memory', L, p], 'memory points (' + misses + ' misses)'), 1200);
          }
        } else {
          misses++;
          KL.ui.feedback(KL.ui.bad('Not a pair, try again!'));
          setTimeout(() => { [a, b].forEach((x) => els[x].classList.remove('up')); busy = false; }, 900);
        }
      };
    });
  };
})(window.KL);
