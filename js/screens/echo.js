/* Repeat after me: the voice says a word, the child says it out loud, then Next. */
(function (KL) {
  const { esc, shuffle } = KL.core.utils;
  const store = KL.core.store;
  const ROUND = 8;

  /* Home button: eight words to repeat, weak and due words first, then new ones. */
  KL.screens.echoStart = function () {
    const prog = KL.core.progress;
    const seen = [];
    const add = (w) => { if (w && !seen.includes(w)) seen.push(w); };
    prog.weakWords(4).forEach((x) => add(x.w));
    prog.dueWords().slice(0, 4).forEach(add);
    KL.data.levels.filter((L) => store.isOpen(L)).forEach((L) => L.packs.forEach((p) => { if (!p.story) p.w.forEach(add); }));
    const w = shuffle(seen.slice(0, 16)).slice(0, ROUND);
    KL.screens.echo(KL.data.levels[0], { id: '_echo', title: 'Repeat after me', sub: 'Words to say out loud', emoji: '🗣️', w, back: ['home'] });
  };

  KL.screens.echo = function (L, p, i) {
    i = i || 0;
    const words = p.w;
    if (i >= words.length) { KL.nav.go('echoDone', L, p, words.length); return; }
    const w = words[i];
    const $app = KL.nav.mount();
    $app.innerHTML = `${KL.ui.backButton(p.back ? 'Map' : p.title)}
  <div class="prog"><i style="width:${(i + 1) / words.length * 100}%"></i></div>
  <div class="hint-row">${KL.ui.hintButton()}${KL.ui.speedPicker()}</div>
  <div class="fc echo-card">
    <div class="em">${KL.ui.picture(w)}</div>
    <div class="de">${esc(w.de)}</div>
    <div class="en hint-en">${esc(w.en)}</div>
    ${w.ph ? `<div class="ph">say: ${esc(w.ph)}</div>` : ''}
    ${w.tip ? `<div class="tip">💡 ${esc(w.tip)}</div>` : ''}
  </div>
  <p class="echo-say">Listen, then say it out loud!</p>
  <div class="row">
    <button class="btn alt" id="hear">🔊 Play</button>
    <button class="btn" id="nx">Next →</button>
  </div>`;
    document.getElementById('b').onclick = () => (p.back ? KL.nav.go(...p.back) : KL.nav.go('packMenu', L, p));
    KL.ui.bindHints();
    KL.ui.bindSpeed(() => w.de);
    const speak = () => KL.core.speech.say(w.de);
    document.getElementById('hear').onclick = speak;
    document.getElementById('nx').onclick = () => { store.addEcho(); KL.nav.go('echo', L, p, i + 1); };
    speak();
  };

  KL.screens.echoDone = function (L, p, n) {
    KL.nav.mount().innerHTML = `${KL.ui.backButton('Map')}
  <div class="res"><div class="big">🗣️</div><h1>Super gesprochen!</h1>
  <p class="sub">You repeated ${n} words out loud. That is the best way to get a good German accent.</p>
  <p class="sub">Total words repeated: <b>${store.echoCount()}</b></p>
  <div class="col"><button class="btn" id="more">🔁 Repeat more</button><button class="btn ghost" id="mn">Back to the map</button></div></div>`;
    document.getElementById('b').onclick = () => KL.nav.go('home');
    document.getElementById('mn').onclick = () => KL.nav.go('home');
    document.getElementById('more').onclick = () => (p.id === '_echo' ? KL.nav.go('echoStart') : KL.nav.go('echo', L, p, 0));
  };
})(window.KL);
