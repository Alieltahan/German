/* Data helpers. Content files (level1.js, level2.js ...) use W() and D(), or the short form P() from Level 3 on, and call addLevel(). */
(function (KL) {
  /* Word card: [german, english, emoji, pronunciation, tip, optional image file] */
  const W = (a) => ({
    de: a[0], en: a[1], emoji: a[2],
    ph: a[3] || '', tip: a[4] || '', img: a[5] || ''
  });

  /* Dialogue: context, previous lines [avatar, german, english], the right reply (+ English), two wrong replies */
  const D = (ctx, lines, ans, ansEn, bad) => ({ ctx, lines, ans, ansEn, bad });

  /* Short form of a word pack (Level 3). words: one card per line, "german | english | emoji | tip".
     There is no spelled-out pronunciation at this level: he can read German by then and hears every word. */
  const P = (id, title, sub, emoji, words, ...dialogs) => ({
    id, title, sub, emoji, dialogs,
    w: words.trim().split('\n').map((line) => { const c = line.split('|').map((x) => x.trim()); return W([c[0], c[1], c[2], '', c[3]]); })
  });

  KL.data.W = W;
  KL.data.P = P;
  KL.data.D = D;
  KL.data.addLevel = function (level) {
    level.course = level.course || 1;
    KL.data.levels.push(level);
    KL.data.levels.sort((a, b) => a.n - b.n);
  };

  /* Called once after all level files are loaded. */
  KL.data.finalize = function () {
    const levels = KL.data.levels;
    levels.forEach((L) => L.packs.forEach((p) => {
      /* story packs get their sentences as practice cards automatically */
      if (p.story && !p.w) p.w = p.story.lines.map((l) => W([l[0], l[1], '📖', '', '']));
    }));
    KL.data.allPacks = levels.flatMap((L) => L.packs);
    KL.data.findPack = (id) => KL.data.allPacks.find((p) => p.id === id);
  };
})(window.KL);
