/* German text-to-speech using the browser's built-in voices. */
(function (KL) {
  const hasGerman = () => {
    const vs = speechSynthesis.getVoices();
    return vs.find((v) => v.lang && v.lang.toLowerCase().startsWith('de'));
  };

  const clean = (text) => text.replace(/[!?…„“]/g, '');

  function utterance(text, slow) {
    const u = new SpeechSynthesisUtterance(clean(text));
    u.lang = 'de-DE';
    u.rate = slow || (KL.core.store && KL.core.store.slowVoice()) ? 0.55 : 0.8;
    const v = hasGerman();
    if (v) u.voice = v;
    return u;
  }

  /* slow = true reads this one text slowly, whatever the slow-voice switch says */
  function say(text, slow) {
    try {
      const s = window.speechSynthesis;
      if (!s) return;
      s.cancel();
      s.speak(utterance(text, slow === true));
    } catch (e) { /* speech is optional */ }
  }

  /* Read several lines one after another. hooks: onLine(i) before each line, onDone() at the end,
     onStop() when stopped. Returns a stop() function. A timer moves on even if the browser never
     reports the end of a line (some browsers drop that event). */
  function sayLines(texts, hooks) {
    const h = hooks || {};
    const s = window.speechSynthesis;
    let stopped = false;
    let i = 0;
    let timer = null;
    function next() {
      if (stopped) return;
      if (i >= texts.length) { if (h.onDone) h.onDone(); return; }
      const idx = i++;
      if (h.onLine) h.onLine(idx);
      let moved = false;
      const advance = () => {
        if (moved || stopped) return;
        moved = true;
        clearTimeout(timer);
        setTimeout(next, 250);
      };
      timer = setTimeout(advance, Math.max(2500, texts[idx].length * 140));
      try {
        if (!s) return;
        const u = utterance(texts[idx]);
        u.onend = advance;
        u.onerror = advance;
        s.speak(u);
      } catch (e) { /* the timer will move on */ }
    }
    try { if (s) s.cancel(); } catch (e) { /* ignore */ }
    next();
    return function stop() {
      stopped = true;
      clearTimeout(timer);
      try { if (s) s.cancel(); } catch (e) { /* ignore */ }
      if (h.onStop) h.onStop();
    };
  }

  /* Show a notice if the device has voices but none of them is German. */
  function checkVoices() {
    try {
      const vs = speechSynthesis.getVoices();
      if (vs.length && !hasGerman()) document.getElementById('note').classList.remove('hidden');
    } catch (e) { /* ignore */ }
  }

  function init() {
    try {
      speechSynthesis.onvoiceschanged = checkVoices;
      setTimeout(checkVoices, 800);
    } catch (e) { /* ignore */ }
  }

  /* for the voice check: what the browser offers */
  function voiceInfo() {
    const ok = typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';
    if (!ok) return { supported: false, german: [] };
    const vs = speechSynthesis.getVoices();
    return { supported: true, total: vs.length, german: vs.filter((v) => v.lang && v.lang.toLowerCase().startsWith('de')).map((v) => v.name + ' (' + v.lang + ')') };
  }

  KL.core.speech = { say, sayLines, init, voiceInfo };
})(window.KL);
