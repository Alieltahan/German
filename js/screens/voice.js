/* Voice check: is a German voice available on this device? */
(function (KL) {
  const { esc } = KL.core.utils;
  const store = KL.core.store;
  const TEST = 'Guten Tag! Ich heiße Max und ich spiele gern Basketball.';

  KL.screens.voice = function () {
    KL.nav.mount().innerHTML = `${KL.ui.backButton("Parents' corner")}
  <h1>🔊 Voice check</h1>
  <p class="sub">The game speaks German with the voices built into this device. This page checks that a German one is available.</p>
  <div class="card-w-box" id="vstatus" role="status"></div>
  <div class="col">
    <button class="btn" id="vplay">▶️ Play a test sentence</button>
    <button class="btn ghost small" id="vslow"></button>
    <button class="btn ghost small" id="vrefresh">🔄 Check again</button>
  </div>
  <p class="sub">If it sounds English or stays silent: on Android open Settings → System → Languages → Text-to-speech and add German; on iPhone or iPad open Settings → Accessibility → Spoken Content → Voices → German; on a computer try Chrome or Edge, which include German voices. The slow voice is good for copying new words.</p>`;
    document.getElementById('b').onclick = () => KL.nav.go('parent');
    const box = document.getElementById('vstatus');
    function check() {
      const v = KL.core.speech.voiceInfo();
      if (!v.supported) box.innerHTML = '❌ This browser cannot speak at all. Try Chrome, Edge or Safari.';
      else if (!v.german.length) box.innerHTML = '⚠️ No German voice found yet' + (v.total ? ' (' + v.total + ' other voices). The game will read German with an English voice, which sounds wrong.' : '. Voices may still be loading: press Check again in a moment.');
      else box.innerHTML = '✅ German voice found: <b>' + esc(v.german[0]) + '</b>' + (v.german.length > 1 ? ' and ' + (v.german.length - 1) + ' more.' : '.');
    }
    const slow = document.getElementById('vslow');
    const paint = () => { slow.textContent = store.slowVoice() ? '🐢 Slow voice: on' : '🐇 Slow voice: off'; };
    paint();
    check();
    try { speechSynthesis.addEventListener('voiceschanged', check); } catch (e) { /* ignore */ }
    document.getElementById('vplay').onclick = () => KL.core.speech.say(TEST);
    document.getElementById('vrefresh').onclick = check;
    slow.onclick = () => { store.setSlowVoice(!store.slowVoice()); paint(); };
  };
})(window.KL);
