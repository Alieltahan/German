/* Progress reports for the parents' page, built from the stored answers. */
(function (KL) {
  const store = KL.core.store;
  const { shuffle } = KL.core.utils;

  /* first card found for a German word (a word may appear in several packs) */
  function wordIndex() {
    const map = {};
    KL.data.allPacks.forEach((p) => p.w.forEach((w) => { if (!map[w.de]) map[w.de] = w; }));
    return map;
  }

  /* words answered wrong more often than 30% of the time, worst first */
  function weakWords(limit) {
    const idx = wordIndex();
    const list = [];
    Object.entries(store.words()).forEach(([de, r]) => {
      const ok = r[0];
      const bad = r[1];
      if (bad > 0 && ok / (ok + bad) < 0.7 && idx[de]) list.push({ w: idx[de], ok, bad });
    });
    list.sort((a, b) => (b.bad - b.ok) - (a.bad - a.ok));
    return list.slice(0, limit || 12);
  }

  function summary() {
    const levels = KL.data.levels.map((L) => ({
      L,
      started: store.levelDone(L),
      total: L.packs.length,
      stars: L.packs.reduce((s, p) => s + store.stars(p.id), 0),
      maxStars: L.packs.length * 3
    }));
    return {
      stars: store.totalStars(),
      maxStars: store.maxStars(),
      packsDone: levels.reduce((s, l) => s + l.started, 0),
      packsTotal: KL.data.allPacks.length,
      days: store.practiceDays(),
      lastDay: store.lastPracticeDay(),
      wordsSeen: Object.keys(store.words()).length,
      levels
    };
  }

  /* A pack made of the weak words (padded with other practiced words to at least 3). */
  function reviewPack() {
    const weak = weakWords(6).map((x) => x.w);
    if (weak.length === 0) return null;
    /* pad with neighbours: other words from the packs where the weak words live */
    const pool = KL.data.allPacks.filter((p) => p.w.some((x) => weak.includes(x))).flatMap((p) => p.w);
    const extra = shuffle(pool.filter((x, i) => !weak.includes(x) && pool.indexOf(x) === i));
    const w = weak.concat(extra).slice(0, Math.max(weak.length, 3));
    if (w.length < 3) return null;
    return { id: '_review', title: 'Practice mistakes', sub: 'Words that need more practice', emoji: '🎯', review: true, w };
  }

  KL.core.progress = { weakWords, summary, reviewPack };
})(window.KL);
