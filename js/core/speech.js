/* Speaking German: the recorded voice first (js/core/voice.js), the device's own German voice as a backup. */
(function (KL) {
  const voice = KL.core.voice;
  let turn = 0; /* goes up with every new request, so a late clip never talks over a newer one */

  let reading = null; /* the story being read aloud: { turn, wait } */

  const rate = () => (KL.core.store ? KL.core.store.voiceSpeed() / 100 : 1);

  const hasGerman = () => {
    const vs = speechSynthesis.getVoices();
    return vs.find((v) => v.lang && v.lang.toLowerCase().startsWith('de'));
  };

  function hush() {
    turn++;
    voice.stop();
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    return turn;
  }

  /* Backup: the browser's text-to-speech. Tells the parent if the device has voices but no German one. */
  function deviceSay(text, onEnd) {
    try {
      const s = window.speechSynthesis;
      if (!s) return;
      const u = new SpeechSynthesisUtterance(voice.speakable(text).replace(/[!?]/g, ''));
      u.lang = 'de-DE';
      u.rate = 0.8 * rate();
      const v = hasGerman();
      if (v) u.voice = v;
      else if (s.getVoices().length) document.getElementById('note').classList.remove('hidden');
      if (onEnd) { u.onend = onEnd; u.onerror = onEnd; }
      s.speak(u);
    } catch (e) { /* speech is optional */ }
  }

  function speak(text, mine, onStart, onEnd) {
    voice.ready(text).then((play) => {
      if (mine !== turn) return null;
      if (onStart) onStart();
      return play(rate(), onEnd);
    }).catch((e) => {
      if (mine !== turn || (e && e.name === 'AbortError')) return;
      deviceSay(text, onEnd);
    });
  }

  function say(text) {
    const mine = hush();
    if (voice.speakable(text)) speak(text, mine);
  }

  /* Read several lines one after another. hooks: onLine(i) before each line, onDone() at the end,
     onStop() when stopped. Returns a stop() function. A timer moves on even if the browser never
     reports the end of a line (some browsers drop that event). */
  function sayLines(texts, hooks) {
    const h = hooks || {};
    const mine = hush();
    let stopped = false;
    let i = 0;
    let timer = null;
    function next() {
      if (stopped || mine !== turn) return;
      if (i >= texts.length) { reading = null; if (h.onDone) h.onDone(); return; }
      const idx = i++;
      if (h.onLine) h.onLine(idx);
      let moved = false;
      const advance = () => {
        if (moved || stopped) return;
        moved = true;
        clearTimeout(timer);
        setTimeout(next, 250);
      };
      const wait = () => { clearTimeout(timer); timer = setTimeout(advance, Math.max(2500, texts[idx].length * 140) / Math.min(1, rate())); };
      reading = { turn: mine, wait };
      wait();
      speak(texts[idx], mine, wait, advance);
    }
    next();
    return function stop() {
      stopped = true;
      reading = null;
      clearTimeout(timer);
      if (mine === turn) hush();
      if (h.onStop) h.onStop();
    };
  }

  /* After the speed was changed: a story goes on at the new speed, otherwise the sample is spoken. */
  function speedChanged(sample) {
    if (reading && reading.turn === turn) { voice.setRate(rate()); reading.wait(); } else if (sample) say(sample);
  }

  function init() {
    ['pointerdown', 'touchend', 'click', 'keydown'].forEach((ev) => document.addEventListener(ev, voice.unlock, true));
    try { speechSynthesis.getVoices(); } catch (e) { /* the list loads in the background */ }
  }

  /* for the voice check: what the browser offers as a backup */
  function voiceInfo() {
    const ok = typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';
    if (!ok) return { supported: false, german: [] };
    const vs = speechSynthesis.getVoices();
    return { supported: true, total: vs.length, german: vs.filter((v) => v.lang && v.lang.toLowerCase().startsWith('de')).map((v) => v.name + ' (' + v.lang + ')') };
  }

  KL.core.speech = { say, sayLines, speedChanged, init, voiceInfo };
})(window.KL);
