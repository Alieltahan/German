/* Sentence building: tap word tiles in the right order. Tap a placed tile to take it back. */
(function (KL) {
  const { shuffle, esc } = KL.core.utils;
  const tm = KL.core.textmatch;

  KL.ui.mountTiles = function (container, word, onAnswer) {
    const toks = tm.tokens(word.de);
    /* shuffled order of tile numbers, never the correct order */
    let order = shuffle(toks.map((_, i) => i));
    for (let tries = 0; tries < 10 && order.every((v, i) => v === i); tries++) order = shuffle(order);
    let bank = order.slice();
    let placed = [];
    let finished = false;

    container.innerHTML = `<div class="tiles">
      <div class="slots" id="slots" aria-label="Your sentence"></div>
      <div class="bank" id="bank" aria-label="Word tiles"></div>
      <div class="row"><button class="btn ghost small" id="clear" type="button">↺ Clear</button>
        <button class="btn" id="check" type="button" disabled>Check ✓</button></div>
    </div>`;
    const slots = container.querySelector('#slots');
    const bankEl = container.querySelector('#bank');
    const check = container.querySelector('#check');

    function draw() {
      slots.innerHTML = placed.map((i, pos) => `<button class="tile placed" data-pos="${pos}" type="button">${esc(toks[i])}</button>`).join('')
        || '<span class="slot-hint">Tap the words in the right order</span>';
      bankEl.innerHTML = bank.map((i, pos) => `<button class="tile" data-pos="${pos}" type="button">${esc(toks[i])}</button>`).join('');
      check.disabled = bank.length > 0 || finished;
      if (finished) return;
      bankEl.querySelectorAll('.tile').forEach((b) => {
        b.onclick = () => { placed.push(bank.splice(+b.dataset.pos, 1)[0]); draw(); };
      });
      slots.querySelectorAll('.tile').forEach((b) => {
        b.onclick = () => { bank.push(placed.splice(+b.dataset.pos, 1)[0]); draw(); };
      });
    }

    container.querySelector('#clear').onclick = () => {
      if (finished) return;
      bank = bank.concat(placed);
      placed = [];
      draw();
    };
    check.onclick = () => {
      if (finished) return;
      finished = true;
      const built = placed.map((i) => toks[i]).join(' ');
      container.querySelectorAll('button').forEach((b) => { b.disabled = true; });
      onAnswer(built === word.de, { hint: false, built });
    };
    draw();
  };
})(window.KL);
