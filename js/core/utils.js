/* Small pure helpers. */
(function (KL) {
  const shuffle = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]
  ));

  /* score out of total -> 0..3 stars */
  const ratioStars = (s, t) => {
    const r = s / t;
    return r >= 0.84 ? 3 : r >= 0.6 ? 2 : r >= 0.34 ? 1 : 0;
  };

  /* What a grammar item says out loud after the answer. "Find the wrong sentence" stays silent: he should not hear mistakes. */
  const quizSpeech = (q) => {
    if (!Array.isArray(q)) return q.type === 'order' ? q.de : q.prompt.replace('___', q.answer);
    if (q[0].indexOf('WRONG') >= 0) return '';
    return q[0].indexOf('___') >= 0 ? q[0].replace('___', q[1]) : q[1];
  };

  KL.core.utils = { shuffle, esc, ratioStars, quizSpeech };
})(window.KL);
