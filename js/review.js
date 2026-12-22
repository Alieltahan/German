/* Review sheet: lists every German text from the game data, with a free column for corrections. */
(function (KL) {
  const { esc } = KL.core.utils;
  KL.data.finalize();

  const rows = []; /* for the CSV: [section, kind, german, english, pronunciation, tip] */
  let total = 0;
  const add = (section, kind, de, en, ph, tip) => { rows.push([section, kind, de, en, ph || '', tip || '']); total++; };
  const tr = (cells) => `<tr>${cells.map((c) => `<td>${c}</td>`).join('')}<td class="fix"></td></tr>`;
  const table = (head, body) => `<div class="table-wrap"><table class="rv"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}<th>Correction</th></tr></thead><tbody>${body.join('')}</tbody></table></div>`;

  let html = '';
  KL.data.levels.forEach((L) => {
    html += `<h2>${L.emoji} Stage ${L.n}: ${esc(L.name)}</h2>`;
    L.packs.forEach((p) => {
      const sec = `L${L.n} ${p.title}`;
      html += `<h3>${p.emoji} ${esc(p.title)}</h3>`;
      if (p.story) {
        p.story.lines.forEach((l) => add(sec, 'story line', l[0], l[1]));
        p.story.qs.forEach((q) => add(sec, 'story question', q[0], '(right: ' + q[1] + ')'));
        html += table(['German', 'English'], [
          ...p.story.lines.map((l) => tr([esc(l[0]), esc(l[1])])),
          ...p.story.qs.map((q) => tr([esc(q[0]) + '<br><small>right: ' + esc(q[1]) + ' · wrong: ' + esc(q[2]) + ', ' + esc(q[3]) + '</small>', 'question']))
        ]);
        return;
      }
      p.w.forEach((w) => add(sec, 'word', w.de, w.en, w.ph, w.tip));
      let body = p.w.map((w) => tr([`<b>${esc(w.de)}</b>`, esc(w.en), esc(w.ph), esc(w.tip)]));
      (p.dialogs || []).forEach((d) => {
        const line = d.lines[d.lines.length - 1];
        add(sec, 'dialogue', line[1], line[2]);
        add(sec, 'dialogue reply (right)', d.ans, d.ansEn);
        d.bad.forEach((b) => add(sec, 'dialogue reply (wrong)', b, ''));
        body.push(tr([`💬 ${esc(line[1])} → <b>${esc(d.ans)}</b><br><small>wrong: ${d.bad.map(esc).join(' · ')}</small>`, `${esc(line[2])} → ${esc(d.ansEn)}`, '', '']));
      });
      html += table(['German', 'English', 'Pronunciation', 'Tip'], body);
    });
  });

  html += '<h2>📐 Grammar lessons</h2>';
  KL.data.grammar.forEach((g) => {
    add('Grammar ' + g.title, 'intro', g.intro, '');
    if (g.rule) add('Grammar ' + g.title, 'rule', g.rule, '');
    if (g.trap) add('Grammar ' + g.title, 'watch out', g.trap, '');
    g.examples.forEach((e) => add('Grammar ' + g.title, 'example', e[0], e[1]));
    g.quiz.forEach((q) => (Array.isArray(q) ? add('Grammar ' + g.title, 'quiz', q[0], '(right: ' + q[1] + ')') : q.type === 'order' ? add('Grammar ' + g.title, 'order', q.de, q.en) : add('Grammar ' + g.title, 'type', q.prompt, '(right: ' + q.answer + ') ' + q.en)));
    html += `<h3>${g.emoji} ${esc(g.title)}</h3><p>${esc(g.intro)}</p>` + table(['German', 'English'], [
      ...g.examples.map((e) => tr([esc(e[0]), esc(e[1])])),
      ...g.quiz.map((q) => (Array.isArray(q)
        ? tr([esc(q[0]) + ' → <b>' + esc(q[1]) + '</b><br><small>wrong: ' + esc(q[2]) + ', ' + esc(q[3]) + '</small>', 'quiz'])
        : q.type === 'order' ? tr([esc(q.de), esc(q.en) + ' (word order)']) : tr([esc(q.prompt) + ' → <b>' + esc(q.answer) + '</b>', esc(q.en) + ' (typing)'])))
    ]);
  });

  html += '<h2>🔤 Sound lab</h2>';
  KL.data.sounds.forEach((s) => {
    s.words.forEach((w) => add('Sound ' + s.title, 'sound word', w[0], w[1], w[2], s.how));
    html += `<h3>${s.emoji} ${esc(s.title)}</h3><p>${esc(s.how)}</p>` + table(['German', 'English', 'Pronunciation'], s.words.map((w) => tr([esc(w[0]), esc(w[1]), esc(w[2])])));
  });

  html += '<h2>🎵 Songs and rhymes</h2>';
  KL.data.songs.forEach((s) => {
    s.lines.forEach((l) => add('Song ' + s.title, 'song line', l[0], l[1]));
    html += `<h3>${s.emoji} ${esc(s.title)}</h3>` + table(['German', 'English'], s.lines.map((l) => tr([esc(l[0]), esc(l[1])])));
  });

  document.getElementById('sheet').innerHTML = html;
  document.getElementById('count').textContent = total + ' items to review.';
  document.getElementById('print').onclick = () => { try { window.print(); } catch (e) { /* ignore */ } };
  document.getElementById('csv').onclick = () => {
    const q = (v) => '"' + String(v).replace(/"/g, '""') + '"';
    const csv = [['Section', 'Kind', 'German', 'English', 'Pronunciation', 'Tip', 'Correction']].concat(rows.map((r) => r.concat('')))
      .map((r) => r.map(q).join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
    a.download = 'korb-liga-review.csv';
    a.click();
  };
  window.__reviewTotal = total;
})(window.KL);
