/* Reime & Lieder: a list of chants and a read-along with the current line highlighted. */
(function (KL) {
  const { esc } = KL.core.utils;

  KL.screens.songs = function () {
    KL.nav.mount().innerHTML = `${KL.ui.backButton('Map')}
  <h1>🎵 Reime & Lieder</h1>
  <p class="sub">Short chants to say, clap and sing along. Rhythm helps words stick!</p>
  ${KL.data.songs.map((s) => `<button class="pack" data-id="${s.id}"><span class="ic">${s.emoji}</span>
    <span><b>${esc(s.title)}</b><small>${s.lines.length} lines</small></span></button>`).join('')}`;
    document.getElementById('b').onclick = () => KL.nav.go('home');
    document.querySelectorAll('.pack').forEach((b) => { b.onclick = () => KL.nav.go('song', KL.data.songs.find((s) => s.id === b.dataset.id)); });
  };

  KL.screens.song = function (s) {
    KL.nav.mount().innerHTML = `${KL.ui.backButton('Reime & Lieder')}
  <h1>${s.emoji} ${esc(s.title)}</h1>
  <p class="sub">💡 ${esc(s.tip)}</p>
  <div class="hint-row">${KL.ui.hintButton()}</div>
  <div id="lines">${s.lines.map((l, i) => `<div class="line"><button class="speak" data-i="${i}" aria-label="Hear line ${i + 1}">🔊</button>
    <div class="tx">${esc(l[0])}<small class="hint-en">${esc(l[1])}</small></div></div>`).join('')}</div>
  <div class="row"><button class="btn" id="all">▶️ Sing along</button></div>`;
    KL.ui.bindHints();
    let stop = null;
    const btn = document.getElementById('all');
    const els = [...document.querySelectorAll('#lines .line')];
    const reset = () => { stop = null; btn.textContent = '▶️ Sing along'; els.forEach((e) => e.classList.remove('now')); };
    document.getElementById('b').onclick = () => { if (stop) stop(); KL.nav.go('songs'); };
    document.querySelectorAll('#lines .speak').forEach((b) => { b.onclick = () => { if (stop) stop(); KL.core.speech.say(s.lines[+b.dataset.i][0]); }; });
    btn.onclick = () => {
      if (stop) { stop(); return; }
      btn.textContent = '⏹️ Stop';
      stop = KL.core.speech.sayLines(s.lines.map((l) => l[0]), {
        onLine(i) { els.forEach((e, k) => e.classList.toggle('now', k === i)); },
        onDone: reset,
        onStop: reset
      });
    };
  };
})(window.KL);
