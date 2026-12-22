/* Lists every German phrase the game can say, grouped into bundles. Prints JSON: { bundle: [[key, text], ...] }.
   Run: node tools/voice/texts.js > phrases.json */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..', '..');
global.window = global;
const scripts = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
scripts.filter((s) => s === 'js/namespace.js' || /^js\/data\//.test(s) || /^js\/core\/(utils|voice)\.js$/.test(s)).filter((s) => fs.existsSync(path.join(root, s))).forEach((s) => require(path.join(root, s)));
const KL = global.KL;
KL.data.finalize();

const VOICE_TEST = 'Guten Tag! Ich heiße Max und ich spiele gern Basketball.';
const out = {};
const seen = {};
function put(bundle, text) {
  const t = KL.core.voice.speakable(text);
  if (!t) return;
  const k = KL.core.voice.key(text);
  if (seen[k] && seen[k] !== t) throw new Error('two phrases share a key: ' + seen[k] + ' / ' + t);
  if (seen[k]) return;
  seen[k] = t;
  (out[bundle] = out[bundle] || []).push([k, t]);
}

put('misc', VOICE_TEST);
KL.data.levels.forEach((L) => L.packs.forEach((p) => {
  p.w.forEach((w) => put(p.id, w.de));
  (p.dialogs || []).forEach((d) => { d.lines.forEach((l) => put(p.id, l[1])); put(p.id, d.ans); });
  if (p.story) p.story.qs.forEach((q) => put(p.id, q[0]));
}));
KL.data.grammar.forEach((g) => {
  g.examples.forEach((e) => put('grammar' + g.level, e[0]));
  g.quiz.forEach((q) => put('grammar' + g.level, KL.core.utils.quizSpeech(q)));
});
KL.data.sounds.forEach((s) => s.words.forEach((w) => put('sounds', w[0].replace(/^(der|die|das) /, ''))));
KL.data.songs.forEach((s) => s.lines.forEach((l) => put('songs', l[0])));

if (require.main === module) console.log(JSON.stringify(out));
module.exports = out;
