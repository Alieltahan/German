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

  /* Review state of a word: stored box, or "due today" for words quizzed before reviews existed. */
  function reviewState(de) {
    const s = store.srs()[de];
    if (s) return s;
    return store.words()[de] ? { b: 0, d: store.today() } : null;
  }

  /* words that are due for review today or earlier, weakest box first */
  function dueWords() {
    const idx = wordIndex();
    const t = store.today();
    return Object.keys(Object.assign({}, store.words(), store.srs()))
      .map((de) => ({ de, s: reviewState(de), w: idx[de] }))
      .filter((x) => x.w && x.s && x.s.d <= t)
      .sort((a, b) => a.s.b - b.s.b || (a.s.d < b.s.d ? -1 : 1))
      .map((x) => x.w);
  }

  /* words never quizzed, from the levels that are open, in learning order */
  function newWordsAvailable() {
    const out = [];
    KL.data.levels.filter((L) => store.isOpen(L)).forEach((L) => L.packs.forEach((p) => {
      if (p.story) return;
      p.w.forEach((w) => { if (!reviewState(w.de)) out.push(w); });
    }));
    return out;
  }

  /* About 5 words: up to 3 to review, 2-3 new ones, padded with known words. */
  function dailyMission() {
    const due = dueWords();
    const dueTake = due.slice(0, 3);
    const fresh = newWordsAvailable();
    const newTake = fresh.slice(0, Math.min(3, Math.max(2, 5 - dueTake.length)));
    let words = dueTake.concat(newTake);
    if (words.length < 5) {
      const known = shuffle(due.slice(3));
      words = words.concat(known.slice(0, 5 - words.length));
    }
    /* answer choices: neighbours from the packs the words come from */
    const pool = KL.data.allPacks.filter((p) => p.w.some((x) => words.includes(x))).flatMap((p) => p.w);
    return { words: shuffle(words), newWords: newTake, reviewCount: words.length - newTake.length, pool, dueTotal: due.length };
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
      streak: store.streak(),
      bestStreak: store.bestStreak(),
      dueNow: dueWords().length,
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

  KL.core.progress = { weakWords, summary, reviewPack, dailyMission, dueWords };
})(window.KL);
