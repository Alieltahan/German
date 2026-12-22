/* Voice check: does the recorded voice play, and is there a German voice on this device as a backup? */
(function (KL) {
  const { esc } = KL.core.utils;
  const store = KL.core.store;
  const TEST = 'Guten Tag! Ich heiße Max und ich spiele gern Basketball.';

  KL.screens.voice = function () {
    KL.nav.mount().innerHTML = `${KL.ui.backButton("Parents' corner")}
  <h1>🔊 Voice check</h1>
  <p class="sub">The game speaks with a recorded German voice (Thorsten). If a recording can't load, it uses this device's own German voice.</p>
  <div class="card-w-box" id="vrec" role="status"></div>
  <div class="card-w-box" id="vstatus" role="status"></div>
  <div class="col">
    <button class="btn" id="vplay">▶️ Play a test sentence</button>
    <button class="btn ghost small" id="vslow"></button>
    <button class="btn ghost small" id="vrefresh">🔄 Check again</button>
  </div>
  <p class="sub">The recorded voice needs internet the first time each pack is used. If you hear nothing, check the volume and the silent switch. To add a German backup voice: on Android open Settings → System → Languages → Text-to-speech and add German; on iPhone or iPad open Settings → Accessibility → Spoken Content → Voices → German; on a computer try Chrome or Edge, which include German voices. The slow voice is good for copying new words.</p>`;
    document.getElementById('b').onclick = () => KL.nav.go('parent');
    const box = document.getElementById('vstatus');
    function check() {
      const rec = document.getElementById('vrec');
      rec.textContent = '⏳ Checking the recorded voice…';
      KL.core.voice.ready(TEST).then(() => { rec.innerHTML = '✅ Recorded voice: <b>ready</b>.'; }, () => { rec.innerHTML = '⚠️ The recorded voice could not load. Check the internet connection, then press Check again.'; });
      const v = KL.core.speech.voiceInfo();
      if (!v.supported) box.innerHTML = 'Backup: this browser has no voice of its own.';
      else if (!v.german.length) box.innerHTML = 'Backup: no German voice found on this device' + (v.total ? ' (' + v.total + ' other voices). This only matters when a recording cannot load.' : ' yet. Press Check again in a moment.');
      else box.innerHTML = '✅ Backup voice on this device: <b>' + esc(v.german[0]) + '</b>' + (v.german.length > 1 ? ' and ' + (v.german.length - 1) + ' more.' : '.');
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
