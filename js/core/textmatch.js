/* Forgiving answer checking for typed German. Pure functions, no DOM. */
(function (KL) {
  const ARTICLE = /^(der|die|das)\s+/;

  /* lower case, no punctuation, single spaces */
  function norm(s) {
    return String(s).toLowerCase()
      .replace(/[.,!?…„“"’'`\-–—:;()]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* ä/ae, ö/oe, ü/ue, ß/ss count as the same, so "schoen" is accepted for "schön" but "schon" is not */
  const translit = (s) => s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');

  const key = (s) => translit(norm(s));
  const withoutArticle = (s) => s.replace(ARTICLE, '');

  function distance(a, b) {
    const m = a.length;
    const n = b.length;
    const d = Array.from({ length: m + 1 }, (_, i) => [i].concat(new Array(n).fill(0)));
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
    }
    return d[m][n];
  }

  /* -> 'exact' | 'no-article' (right word, article left out) | 'close' (one slip) | 'wrong' */
  function check(input, target) {
    const a = key(input);
    const t = key(target);
    if (!a) return 'wrong';
    if (a === t) return 'exact';
    const tNo = withoutArticle(t);
    if (tNo !== t && a === tNo) return 'no-article';
    const best = tNo !== t ? tNo : t;
    const limit = best.length >= 8 ? 2 : best.length >= 4 ? 1 : 0;
    if (limit && (distance(a, t) <= limit || distance(a, best) <= limit)) return 'close';
    return 'wrong';
  }

  /* "H _ _ _ _" style hint, revealing the first `reveal` letters of every word */
  function hint(target, reveal) {
    return String(target).split(' ').map((word) => word.split('').map((ch, i) => (
      /[A-Za-zÄÖÜäöüß]/.test(ch) && i >= reveal ? '_' : ch
    )).join(' ')).join('   ');
  }

  /* typing is for words and short phrases, tiles for whole sentences */
  const tokens = (s) => String(s).trim().split(/\s+/);
  const exerciseFor = (w) => (tokens(w.de).length >= 3 ? 'tiles' : 'type');

  KL.core.textmatch = { norm, key, check, distance, hint, tokens, exerciseFor };
})(window.KL);
