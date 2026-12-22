/* Grammar mini-lessons: a short explanation with examples, then a 3-question shooting quiz. */
(function (KL) {
  const { shuffle, esc } = KL.core.utils;
  const say = (t) => KL.core.speech.say(t);
  const ROUND = 6; /* questions in one practice round */

  /* head cells and body cells can be text or { t, c } where c is m, f or n for the gender colour */
  const cell = (c, tag) => {
    const t = typeof c === 'string' ? c : c.t;
    const cls = typeof c === 'string' ? '' : ' class="g-' + c.c + '"';
    return `<${tag}${cls}>${esc(t)}</${tag}>`;
  };
  function tableHtml(t) {
    /* in a gender table the body column colours follow the head colours */
    const colours = t.head.map((h) => (typeof h === 'string' ? '' : h.c));
    return `<div class="table-wrap"><table class="lesson-table"><thead><tr>${t.rows[0].length > t.head.length ? '<th class="rowlabel"></th>' : ''}${t.head.map((h) => cell(h, 'th')).join('')}</tr></thead>
    <tbody>${t.rows.map((r) => {
    const offset = r.length - t.head.length; /* a row may start with a label cell */
    return '<tr>' + r.map((c, i) => {
      const col = i - offset >= 0 ? colours[i - offset] : '';
      return offset > 0 && i === 0 ? `<th class="rowlabel">${esc(c)}</th>` : `<td${col ? ' class="g-' + col + '"' : ''}>${esc(c)}</td>`;
    }).join('') + '</tr>';
  }).join('')}</tbody></table></div>`;
  }

  KL.screens.grammar = function (L, g) {
    KL.nav.mount().innerHTML = `${KL.ui.backButton('Level ' + L.n)}
  <h1>${g.emoji} ${esc(g.title)}</h1>
  <div class="lesson-intro">${esc(g.intro)}</div>
  ${g.table ? tableHtml(g.table) : ''}
  ${g.rule ? `<div class="lesson-rule"><b>💡 Remember</b><p>${esc(g.rule)}</p></div>` : ''}
  ${g.trap ? `<div class="lesson-trap"><b>⚠️ Watch out</b><p>${esc(g.trap)}</p></div>` : ''}
  <h2 class="section-title">Listen and repeat</h2>
  <div class="hint-row">${KL.ui.hintButton()}</div>
  <div id="ex">${g.examples.map((e, i) => `<div class="line"><button class="speak" data-i="${i}" aria-label="Hear example ${i + 1}">🔊</button>
    <div class="tx">${esc(e[0])}<small class="hint-en">${esc(e[1])}</small></div></div>`).join('')}</div>
  <div class="row"><button class="btn" id="quiz">Practice: ${Math.min(ROUND, g.quiz.length)} questions 🏀</button></div>`;
    KL.ui.bindHints();
    document.getElementById('b').onclick = () => KL.nav.go('levelMenu', L);
    document.querySelectorAll('#ex .speak').forEach((b) => { b.onclick = () => say(g.examples[+b.dataset.i][0]); });
    document.getElementById('quiz').onclick = () => KL.nav.go('grammarQuiz', L, g);
  };

  KL.screens.grammarQuiz = function (L, g) {
    /* a stand-in "pack" so the shared result screen can award stars and navigate back */
    const pack = { id: 'g_' + g.id, title: g.title, emoji: g.emoji, review: true, grammar: true,
      doneLabel: 'Lessons', doneTo: ['levelMenu', L] };
    const items = shuffle(g.quiz).slice(0, ROUND);
    let idx = 0;
    let score = 0;

    function next(ok, rightText, spoken) {
      if (ok) score++;
      KL.ui.feedback(ok ? KL.ui.good('Richtig! 🎉') : KL.ui.bad('Not quite. It is <b>' + esc(rightText) + '</b>'));
      say(spoken);
      KL.ui.shoot(ok);
      setTimeout(() => {
        idx++;
        if (idx < items.length) ask();
        else KL.nav.go('result', L, pack, score, items.length, ['grammarQuiz', L, g], 'answers right');
      }, ok ? 1700 : 2600);
    }

    function ask() {
      const q = items[idx];
      const kind = Array.isArray(q) ? 'choice' : q.type;
      const head = `${KL.ui.backButton(g.title)}
    ${KL.ui.scoreBar(`Frage ${idx + 1} / ${items.length}`, `🏀 ${score}`)}
    ${KL.ui.courtHtml()}`;
      if (kind === 'choice') {
        const opts = shuffle(q.slice(1));
        KL.nav.mount().innerHTML = `${head}
    <div class="q"><div class="ask grammar-q">${esc(q[0])}</div></div>
    ${KL.ui.optionsHtml(opts)}
    <div class="fb" id="fb" role="status"></div>`;
        document.getElementById('b').onclick = () => KL.nav.go('grammar', L, g);
        KL.ui.bindOptions(opts, (o) => o === q[1], (ok) => next(ok, q[1], q[0].indexOf('___') >= 0 ? q[0].replace('___', q[1]) : q[1]));
        return;
      }
      if (kind === 'order') {
        KL.nav.mount().innerHTML = `${head}
    <div class="q"><div class="en">${esc(q.en)}</div><div class="ask">Build the sentence</div></div>
    <div id="ex"></div>
    <div class="fb" id="fb" role="status"></div>`;
        document.getElementById('b').onclick = () => KL.nav.go('grammar', L, g);
        KL.ui.mountTiles(document.getElementById('ex'), { de: q.de }, (ok) => next(ok, q.de, q.de));
        return;
      }
      KL.nav.mount().innerHTML = `${head}
    <div class="q"><div class="ask grammar-q">${esc(q.prompt)}</div><div class="en hint-en">${esc(q.en)}</div></div>
    <div class="hint-row">${KL.ui.hintButton()}</div>
    <div id="ex"></div>
    <div class="fb" id="fb" role="status"></div>`;
      KL.ui.bindHints();
      document.getElementById('b').onclick = () => KL.nav.go('grammar', L, g);
      KL.ui.mountTyping(document.getElementById('ex'), { de: q.answer }, (ok) => next(ok, q.answer, q.prompt.indexOf('___') >= 0 ? q.prompt.replace('___', q.answer) : q.answer));
    }
    ask();
  };
})(window.KL);
