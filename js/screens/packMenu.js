/* One pack: choose a mode (read, learn, play, talk). */
(function (KL) {
  const { esc } = KL.core.utils;

  KL.screens.packMenu = function (L, p) {
    const $app = KL.nav.mount();
    $app.innerHTML = `${KL.ui.backButton('Stage ' + L.n)}
  <h1>${p.emoji} ${esc(p.title)}</h1><p class="sub">${esc(p.sub)}</p>
  <div class="col">
    ${p.story ? `<button class="btn alt" id="read">${p.story.listen ? '🎧 Hörgeschichte: listen to the story' : '📖 Lesen: read the story'}</button>` : ''}
    <button class="btn alt" id="learn">🃏 Lernen: ${p.story ? 'practice the sentences' : 'learn the words'}</button>
    <button class="btn" id="play">🏀 Spiel: take your shots</button>
    <button class="btn" id="blitz">⏱️ Blitz: 30 seconds${KL.core.store.blitz(p.id) ? ' · best ' + KL.core.store.blitz(p.id) : ''}</button>
    <button class="btn" id="memory">🃏 Memory: match the pairs</button>
    <button class="btn" id="listen">👂 Hören: listen and understand</button>
    ${KL.core.scrambleCount(p) >= 3 ? '<button class="btn" id="scramble">🔤 Buchstabensalat: spell the word</button>' : ''}
    <button class="btn" id="echo">🗣️ Nachsprechen: repeat after me</button>
    <button class="btn" id="practice">✍️ Üben: type and build sentences</button>
    ${p.dialogs ? '<button class="btn" id="talk">💬 Gespräch: finish the conversation</button>' : ''}
  </div>`;
    document.getElementById('b').onclick = () => KL.nav.go('levelMenu', L);
    document.getElementById('learn').onclick = () => KL.nav.go('learn', L, p, 0);
    document.getElementById('play').onclick = () => KL.nav.go('game', L, p);
    document.getElementById('blitz').onclick = () => KL.nav.go('blitz', L, p);
    document.getElementById('memory').onclick = () => KL.nav.go('memory', L, p);
    document.getElementById('listen').onclick = () => KL.nav.go('listen', L, p);
    const sc = document.getElementById('scramble');
    if (sc) sc.onclick = () => KL.nav.go('scramble', L, p);
    document.getElementById('echo').onclick = () => KL.nav.go('echo', L, p, 0);
    document.getElementById('practice').onclick = () => KL.nav.go('practice', L, p);
    if (p.dialogs) document.getElementById('talk').onclick = () => KL.nav.go('talk', L, p);
    if (p.story) document.getElementById('read').onclick = () => KL.nav.go('readStory', L, p);
  };
})(window.KL);
