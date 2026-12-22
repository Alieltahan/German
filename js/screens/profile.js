/* Player profile: name, jersey number and colour. Shown on the map. */
(function (KL) {
  const { esc } = KL.core.utils;
  const store = KL.core.store;
  const COLORS = ['#f08a24', '#e63946', '#2a9d8f', '#3a86ff', '#8338ec', '#14213d'];

  KL.ui.jersey = function () {
    const p = store.profile();
    return `<span class="jersey" style="background:${esc(p.color)}" aria-hidden="true">${esc(p.num)}</span>`;
  };

  KL.screens.profile = function () {
    const p = store.profile();
    KL.nav.mount().innerHTML = `${KL.ui.backButton('Map')}
  <h1>👤 My player</h1>
  <p class="sub">Choose a name and a jersey for your player.</p>
  <div class="profile-preview">${KL.ui.jersey()}<b id="pname">${esc(p.name || 'Spieler')}</b></div>
  <label class="plabel" for="pn">Name</label>
  <input id="pn" class="pinput" maxlength="14" value="${esc(p.name)}" placeholder="Your name" autocomplete="off">
  <label class="plabel" for="pj">Jersey number (0 to 99)</label>
  <input id="pj" class="pinput" type="number" inputmode="numeric" min="0" max="99" value="${esc(p.num)}">
  <div class="plabel">Jersey colour</div>
  <div class="pcolors">${COLORS.map((c) => `<button class="pc ${c === p.color ? 'on' : ''}" data-c="${c}" style="background:${c}" aria-label="Colour ${c}"></button>`).join('')}</div>
  <div class="row"><button class="btn" id="psave">Save ✓</button></div>`;
    document.getElementById('b').onclick = () => KL.nav.go('home');
    let color = p.color;
    document.querySelectorAll('.pc').forEach((b) => {
      b.onclick = () => { color = b.dataset.c; document.querySelectorAll('.pc').forEach((x) => x.classList.toggle('on', x === b)); };
    });
    document.getElementById('psave').onclick = () => {
      store.setProfile({ name: document.getElementById('pn').value.trim(), num: document.getElementById('pj').value, color });
      KL.nav.go('home');
    };
  };
})(window.KL);
