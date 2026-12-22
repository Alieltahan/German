/* The recorded German voice (Thorsten). Every phrase was made once with tools/voice and packed into audio/<name>.js,
   one small bundle per pack. A bundle loads the first time one of its phrases is needed. js/data/voice-index.js says
   which bundle holds which phrase. */
(function (KL) {
  const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  const clips = {};
  const loading = {};
  let where = null;
  let player = null;

  /* the words to say: notes in brackets, quotes and arrows are for the eye only */
  const speakable = (text) => String(text)
    .replace(/\([^)]*\)/g, ' ').replace(/[„“”"]/g, '').replace(/’/g, "'").replace(/\s*[→–]\s*/g, ', ').replace(/…/g, '')
    .replace(/\s+/g, ' ').replace(/\s+([.,!?])/g, '$1').trim();

  /* short name of a phrase (32-bit FNV-1a) */
  function key(text) {
    let h = 0x811c9dc5;
    for (const ch of speakable(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(36);
  }

  function bundleOf(k) {
    if (!where) {
      where = {};
      Object.entries(KL.data.voiceIndex || {}).forEach(([name, keys]) => keys.split(' ').forEach((x) => { where[x] = name; }));
    }
    return where[k];
  }
  const has = (text) => !!bundleOf(key(text));

  function load(name) {
    if (!loading[name]) {
      loading[name] = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'audio/' + name + '.js';
        s.onload = resolve;
        s.onerror = () => { delete loading[name]; s.remove(); reject(new Error('no audio ' + name)); };
        document.head.appendChild(s);
      });
    }
    return loading[name];
  }

  /* called by the bundles */
  const add = (part) => Object.assign(clips, part);

  /* One player for everything. Phones only let a page play sound by itself after the same player was started by a tap. */
  function unlock() {
    if (player) return;
    try {
      player = new Audio(SILENCE);
      const p = player.play();
      if (p) p.catch(() => {});
    } catch (e) { player = null; }
  }

  /* Get a clip ready. Resolves to a function that plays it, so the caller can still change its mind. */
  function ready(text) {
    const k = key(text);
    const name = bundleOf(k);
    if (!name) return Promise.reject(new Error('not recorded'));
    return load(name).then(() => {
      if (!clips[k]) throw new Error('missing clip');
      return (rate, onEnd) => {
        if (!player) player = new Audio();
        player.onended = onEnd || null;
        player.src = 'data:audio/mpeg;base64,' + clips[k];
        setRate(rate);
        return player.play() || Promise.resolve();
      };
    });
  }

  /* 1 is the speed of the recording. The voice keeps its pitch, and a clip that is playing changes at once. */
  function setRate(rate) {
    if (!player) return;
    player.preservesPitch = player.webkitPreservesPitch = true;
    player.defaultPlaybackRate = player.playbackRate = rate;
  }

  function stop() {
    if (!player) return;
    player.onended = null;
    try { player.pause(); } catch (e) { /* ignore */ }
  }

  KL.core.voice = { speakable, key, has, bundleOf, load, add, ready, setRate, stop, unlock };
})(window.KL);
