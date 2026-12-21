/* Progress storage (browser localStorage, this device only).
   Format stays compatible with the first version: { <packId>: stars, _all: bool }. */
(function (KL) {
  const KEY = 'korbliga';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { saved = {}; }
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* ignore */ } };

  const store = {
    stars: (id) => saved[id] || 0,
    award(id, n) {
      if (id.charAt(0) === '_') return; /* practice rounds do not earn pack stars */
      store.touchDay();
      if (n > store.stars(id)) { saved[id] = n; persist(); }
    },
    totalStars: () => KL.data.allPacks.reduce((s, p) => s + store.stars(p.id), 0),
    maxStars: () => KL.data.allPacks.length * 3,
    levelDone: (L) => L.packs.filter((p) => store.stars(p.id) >= 1).length,
    isOpen(L) {
      if (L.n === 1 || saved._all) return true;
      const prev = KL.data.levels[L.n - 2];
      return !!prev && store.levelDone(prev) === prev.packs.length;
    },
    unlockAll: () => !!saved._all,
    toggleUnlockAll() { saved._all = !saved._all; persist(); },

    /* per word: [timesRight, timesWrong], filled by the quiz */
    words: () => saved._w || {},
    recordWord(de, ok) {
      const all = (saved._w = saved._w || {});
      const r = all[de] || [0, 0];
      r[ok ? 0 : 1]++;
      all[de] = r;
      store.touchDay();
      persist();
    },

    /* one entry per local calendar day with any activity */
    touchDay() {
      const d = new Date();
      const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const days = (saved._d = saved._d || []);
      if (days[days.length - 1] !== key) { days.push(key); persist(); }
    },
    practiceDays: () => (saved._d || []).length,
    lastPracticeDay: () => (saved._d || []).slice(-1)[0] || '',

    resetAll() { saved = {}; persist(); }
  };

  KL.core.store = store;
})(window.KL);
