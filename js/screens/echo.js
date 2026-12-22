/* Repeat after me: hear a word, say it out loud, hear yourself, then judge it. Recording stays on the device. */
(function (KL) {
  const { esc, shuffle } = KL.core.utils;
  const store = KL.core.store;
  const ROUND = 8;
  const SECONDS = 4;

  /* Microphone recorder. Everything is optional: without a microphone the child just says the word. */
  function canRecord() {
    return !!(window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  }
  function record(onDone, onFail) {
    navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
      const chunks = [];
      const rec = new MediaRecorder(stream);
      rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        onDone(chunks.length ? URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })) : '');
      };
      rec.start();
      setTimeout(() => { if (rec.state !== 'inactive') rec.stop(); }, SECONDS * 1000);
    }).catch(onFail);
  }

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
    const mic = canRecord();
    let mine = '';
    let busy = false;
    const $app = KL.nav.mount();
    $app.innerHTML = `${KL.ui.backButton(p.back ? 'Map' : p.title)}
  <div class="prog"><i style="width:${(i + 1) / words.length * 100}%"></i></div>
  <div class="hint-row">${KL.ui.hintButton()}</div>
  <div class="fc echo-card">
    <div class="em">${KL.ui.picture(w)}</div>
    <div class="de">${esc(w.de)}</div>
    <div class="en hint-en">${esc(w.en)}</div>
    ${w.ph ? `<div class="ph">say: ${esc(w.ph)}</div>` : ''}
    ${w.tip ? `<div class="tip">💡 ${esc(w.tip)}</div>` : ''}
  </div>
  <ol class="echo-steps">
    <li><button class="btn alt" id="hear">🔊 1. Listen</button> <button class="btn ghost small" id="slow">🐢 Slowly</button></li>
    <li>${mic ? '<button class="btn" id="rec">🎤 2. Say it!</button> <button class="btn ghost small" id="mine" disabled>▶️ Hear me</button>'
      : '<div class="echo-say">🎤 2. Now say it out loud!</div>'}</li>
    <li><span class="echo-q">3. How did it sound?</span>
      <div class="row"><button class="btn" id="good">✅ Good!</button><button class="btn ghost" id="again">🔁 Again</button></div></li>
  </ol>
  <div class="fb" id="fb" role="status">${mic ? 'Tip: listen first, then press the microphone. It records for 4 seconds and stays on this device.' : 'Say the word loudly, softly, then like a robot!'}</div>`;
    document.getElementById('b').onclick = () => (p.back ? KL.nav.go(...p.back) : KL.nav.go('packMenu', L, p));
    KL.ui.bindHints();
    const fb = document.getElementById('fb');
    const speak = (slow) => KL.core.speech.say(w.de, slow);
    document.getElementById('hear').onclick = () => speak(false);
    document.getElementById('slow').onclick = () => speak(true);
    if (mic) {
      const rec = document.getElementById('rec');
      const play = document.getElementById('mine');
      rec.onclick = () => {
        if (busy) { return; }
        busy = true;
        rec.textContent = '⏺️ Recording…';
        fb.textContent = 'Say it now!';
        const done = (url) => {
          busy = false;
          rec.textContent = '🎤 Say it again';
          if (mine) URL.revokeObjectURL(mine);
          mine = url;
          play.disabled = !url;
          fb.textContent = url ? 'Now press "Hear me" and compare with the 🔊 voice.' : 'Nothing was recorded. Try again, a bit louder.';
        };
        record(done, () => {
          busy = false;
          rec.textContent = '🎤 Say it!';
          fb.textContent = 'The microphone is not available. Just say the word out loud, then press ✅ or 🔁.';
        });
      };
      play.onclick = () => { if (mine) { try { new Audio(mine).play(); } catch (e) { /* audio is optional */ } } };
    }
    document.getElementById('good').onclick = () => { store.addEcho(); KL.nav.go('echo', L, p, i + 1); };
    document.getElementById('again').onclick = () => { fb.textContent = 'Listen once more, then say it again. You can do it!'; speak(true); };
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
