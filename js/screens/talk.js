/* Conversation mode: read what the other person says, choose the right reply. */
(function (KL) {
  const { shuffle } = KL.core.utils;
  const say = KL.core.speech.say;

  KL.screens.talk = function (L, p) {
    const list = shuffle(p.dialogs);
    let idx = 0;
    let score = 0;

    function show() {
      const d = list[idx];
      const opts = shuffle([d.ans, ...d.bad]);
      KL.nav.mount().innerHTML = `${KL.ui.backButton(p.title)}
    ${KL.ui.scoreBar(`Gespräch ${idx + 1} / ${list.length}`, `💬 ${score}`)}
    <div class="hint-row">${KL.ui.hintButton()}</div>
    <div class="ctx hint-en">${KL.core.utils.esc(d.ctx)}</div>
    <div class="chat" id="chat">${d.lines.map((l) => KL.ui.bubble(l[0], l[1], l[2], false)).join('')}</div>
    <div class="ask" style="text-align:center;font-weight:800;color:var(--navy);margin-bottom:10px">Your reply? 🧒</div>
    ${KL.ui.optionsHtml(opts)}
    <div class="fb" id="fb" role="status"></div>`;
      KL.ui.bindHints();
      document.getElementById('b').onclick = () => KL.nav.go('packMenu', L, p);
      setTimeout(() => say(d.lines[d.lines.length - 1][1]), 250);
      KL.ui.bindOptions(opts, (o) => o === d.ans, (ok) => {
        if (ok) score++;
        document.getElementById('chat').insertAdjacentHTML('beforeend', KL.ui.bubble('🧒', d.ans, d.ansEn, true));
        KL.ui.feedback(ok ? KL.ui.good('Genau! 🎉') : KL.ui.bad('Not quite. Look at the green answer.'));
        say(d.ans);
        setTimeout(() => {
          idx++;
          if (idx < list.length) show();
          else KL.nav.go('result', L, p, score, list.length, ['talk', L, p], 'conversations finished');
        }, 2000);
      });
    }
    show();
  };
})(window.KL);
