/* Parent guide: builds the suggested pace table from the game data, so it always matches the packs. */
(function (KL) {
  const { esc } = KL.core.utils;
  KL.data.finalize();

  const PER_WEEK = 2;
  const rows = [];
  let week = 1;
  KL.data.levels.forEach((L) => {
    for (let i = 0; i < L.packs.length; i += PER_WEEK) {
      const chunk = L.packs.slice(i, i + PER_WEEK);
      const names = chunk.map((p) => `${p.emoji} ${esc(p.title)}`).join('<br>');
      const a = chunk[0];
      const z = chunk[chunk.length - 1];
      const learn = (p) => `<b>${p.story ? 'Lesen' : 'Lernen'}</b> “${esc(p.title)}”`;
      const play = (p) => `<b>Spiel</b>${p.dialogs ? ' and <b>Gespräch</b>' : ''} for “${esc(p.title)}”`;
      rows.push(`<tr><td>${week}</td><td>${L.n}</td><td>${names}</td>
        <td>Daily mission, then ${learn(a)}</td>
        <td>${play(a)}${chunk.length > 1 ? `, then ${learn(z)}` : ''}</td>
        <td>${chunk.length > 1 ? `${play(z)}, plus <b>Üben</b>` : '<b>Üben</b> and a repeat of the weakest pack'}, then the daily mission</td></tr>`);
      week++;
    }
  });
  document.querySelector('#planTable tbody').innerHTML = rows.join('');
  document.getElementById('print').onclick = () => { try { window.print(); } catch (e) { /* ignore */ } };
})(window.KL);
