/* Progress storage (browser localStorage, this device only).
   Format stays compatible with the first version: { <packId>: stars, _all: bool }. */
(function (KL) {
  const KEY = 'korbliga';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { saved = {}; }
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* ignore */ } };

  /* dates: a replaceable clock keeps the day logic testable */
  let clock = () => new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const ymd = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const today = () => ymd(clock());
  const addDays = (key, n) => {
    const [y, m, d] = key.split('-').map(Number);
    return ymd(new Date(y, m - 1, d + n));
  };

  /* Leitner boxes: right answer moves a word up one box, wrong answer sends it back to box 0.
     Days until the word is due again, per box: */
  const INTERVALS = [0, 1, 3, 7, 14, 30];

  const store = {
    setClock(fn) { clock = fn; },
    today, addDays,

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
      /* spaced review */
      const srs = (saved._s = saved._s || {});
      const box = ok ? Math.min((srs[de] ? srs[de].b : 0) + 1, INTERVALS.length - 1) : 0;
      srs[de] = { b: box, d: addDays(today(), INTERVALS[box]) };
      /* answers per day, for the weekly report */
      const rec = (saved._r = saved._r || {});
      const day = (rec[today()] = rec[today()] || [0, 0]);
      day[0]++;
      if (ok) day[1]++;
      const keys = Object.keys(rec).sort();
      keys.slice(0, Math.max(0, keys.length - 60)).forEach((k) => { delete rec[k]; });
      store.touchDay();
      persist();
    },

    /* the last n days, oldest first: [{ date, n: answers, ok: right }] */
    dayStats(n) {
      const rec = saved._r || {};
      const out = [];
      for (let i = n - 1; i >= 0; i--) {
        const d = addDays(today(), -i);
        out.push({ date: d, n: rec[d] ? rec[d][0] : 0, ok: rec[d] ? rec[d][1] : 0 });
      }
      return out;
    },

    /* player profile: name, jersey number and colour */
    profile: () => Object.assign({ name: '', num: 7, color: '#f08a24' }, saved._p || {}),
    setProfile(p) {
      const cur = store.profile();
      saved._p = {
        name: String(p.name === undefined ? cur.name : p.name).slice(0, 14),
        num: Math.max(0, Math.min(99, parseInt(p.num === undefined ? cur.num : p.num, 10) || 0)),
        color: p.color || cur.color
      };
      persist();
    },

    /* one entry per local calendar day with any activity */
    touchDay() {
      const key = today();
      const days = (saved._d = saved._d || []);
      if (days[days.length - 1] !== key) { days.push(key); persist(); }
    },
    practiceDays: () => (saved._d || []).length,
    lastPracticeDay: () => (saved._d || []).slice(-1)[0] || '',

    /* review state per word: { b: box 0-5, d: due date } */
    srs: () => saved._s || {},

    /* daily mission: done once per day, streak counts consecutive days */
    missionDoneToday: () => !!saved._m && saved._m.date === today(),
    completeMission() {
      const key = today();
      saved._m = { date: key, n: (saved._m && saved._m.date === key ? saved._m.n : 0) + 1 };
      const st = saved._st || { last: '', n: 0, best: 0 };
      if (st.last !== key) {
        st.n = st.last === addDays(key, -1) ? st.n + 1 : 1;
        st.last = key;
        st.best = Math.max(st.best, st.n);
      }
      saved._st = st;
      persist();
    },
    streak() {
      const st = saved._st;
      if (!st) return 0;
      const t = today();
      return st.last === t || st.last === addDays(t, -1) ? st.n : 0;
    },
    bestStreak: () => (saved._st ? saved._st.best : 0),

    /* best number of right answers in a Blitz round, per pack */
    blitz: (id) => (saved._bl && saved._bl[id]) || 0,
    setBlitz(id, n) {
      saved._bl = saved._bl || {};
      if (n > (saved._bl[id] || 0)) { saved._bl[id] = n; persist(); }
    },
    /* words repeated out loud in Repeat after me */
    echoCount: () => saved._e || 0,
    addEcho() { saved._e = (saved._e || 0) + 1; store.touchDay(); persist(); },
    blitzCount: () => Object.keys(saved._bl || {}).length,

    /* settings: voice speed in percent, 50 to 120. The old slow-voice switch (cfg.slow) counts as 70. */
    voiceSpeed() { const c = saved._cfg || {}; return c.speed || (c.slow ? 70 : 100); },
    setVoiceSpeed(n) {
      const speed = Math.min(120, Math.max(50, Math.round(n / 10) * 10)) || 100;
      saved._cfg = Object.assign(saved._cfg || {}, { speed });
      delete saved._cfg.slow;
      persist();
    },

    /* shop: every star ever won can be spent once; items are kept in saved._shop */
    earnedStars: () => Object.keys(saved).filter((k) => k.charAt(0) !== '_' && typeof saved[k] === 'number').reduce((s, k) => s + saved[k], 0),
    shop: () => saved._shop || { own: [], ball: '', court: '', spent: 0 },
    balance: () => store.earnedStars() - store.shop().spent,
    buy(id, cost) {
      const sh = store.shop();
      if (sh.own.indexOf(id) >= 0 || store.balance() < cost) return false;
      saved._shop = Object.assign({}, sh, { own: sh.own.concat(id), spent: sh.spent + cost });
      persist();
      return true;
    },
    equip(kind, id) {
      const sh = store.shop();
      if (id && sh.own.indexOf(id) < 0) return false;
      saved._shop = Object.assign({}, sh, { [kind]: id });
      persist();
      return true;
    },

    resetAll() { saved = {}; persist(); }
  };

  KL.core.store = store;
})(window.KL);
