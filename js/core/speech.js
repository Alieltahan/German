/* German text-to-speech using the browser's built-in voices. */
(function (KL) {
  const hasGerman = () => {
    const vs = speechSynthesis.getVoices();
    return vs.find((v) => v.lang && v.lang.toLowerCase().startsWith('de'));
  };

  function say(text) {
    try {
      const s = window.speechSynthesis;
      if (!s) return;
      s.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/[!?…„“]/g, ''));
      u.lang = 'de-DE';
      u.rate = 0.8;
      const v = hasGerman();
      if (v) u.voice = v;
      s.speak(u);
    } catch (e) { /* speech is optional */ }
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

  KL.core.speech = { say, init };
})(window.KL);
