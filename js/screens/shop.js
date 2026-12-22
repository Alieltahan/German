/* Reward shop screen: spend stars on balls and court colours. */
(function (KL) {
  const { esc } = KL.core.utils;
  const store = KL.core.store;

  /* put the chosen court colours on the page (called at start and after a change) */
  KL.ui.applyTheme = function () {
    const sh = store.shop();
    const own = KL.data.shop.courts.find((x) => x.id === sh.court);
    const sc = KL.ui.sports[KL.ui.currentSport()].colors;
    const def = KL.data.shop.defaults;
    const c = own || (sc ? { a: sc[0], b: sc[1], c: sc[2] } : def);
    const r = document.documentElement.style;
    r.setProperty('--court-a', c.a);
    r.setProperty('--court-b', c.b);
    r.setProperty('--court-c', c.c);
    const logo = document.getElementById('logoball');
    if (logo) logo.textContent = KL.ui.ballEmoji();
  };
  KL.ui.ballEmoji = () => {
    const sh = store.shop();
    const b = KL.data.shop.balls.find((x) => x.id === sh.ball);
    return b ? b.emoji : '🏀';
  };

  /* the equipped ball replaces the basketball emoji in the text of the current screen
     (anything marked data-keep-ball stays a basketball, e.g. the basketball card in the shop) */
  KL.ui.skinBalls = function () {
    const e = KL.ui.ballEmoji();
    const logo = document.getElementById('logoball');
    if (logo) logo.textContent = e;
    if (e === '🏀') return;
    const walker = document.createTreeWalker(document.getElementById('app'), NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) if (walker.currentNode.nodeValue.indexOf('🏀') >= 0) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      if (n.parentElement && n.parentElement.closest('[data-keep-ball]')) return;
      n.nodeValue = n.nodeValue.split('🏀').join(e);
    });
  };

  KL.screens.shop = function () {
    const sh = store.shop();
    const item = (kind, it) => {
      const own = sh.own.indexOf(it.id) >= 0;
      const on = sh[kind] === it.id;
      const can = store.balance() >= it.cost;
      return `<div class="shopitem ${on ? 'on' : ''}"><span class="e">${it.emoji}</span><b>${esc(it.name)}</b>${it.note ? `<small>${esc(it.note)}</small>` : ''}
        ${own ? `<button class="btn small ${on ? '' : 'ghost'}" data-act="equip" data-kind="${kind}" data-id="${it.id}">${on ? '✅ In use' : 'Use'}</button>`
    : `<button class="btn small ${can ? 'alt' : 'ghost'}" data-act="buy" data-kind="${kind}" data-id="${it.id}" data-cost="${it.cost}" ${can ? '' : 'aria-disabled="true"'}>⭐ ${it.cost}</button>`}</div>`;
    };
    KL.nav.mount().innerHTML = `${KL.ui.backButton('Map')}
  <h1>🛍️ Reward shop</h1>
  <p class="sub">Spend the stars you win. You have <b>⭐ ${store.balance()}</b> to spend.</p>
  <h2 class="section-title" data-keep-ball>🏀 Balls</h2>
  <div class="shopgrid"><div class="shopitem ${!sh.ball ? 'on' : ''}"><span class="e" data-keep-ball>🏀</span><b>Basketball</b>
    <button class="btn small ${!sh.ball ? '' : 'ghost'}" data-act="equip" data-kind="ball" data-id="">${!sh.ball ? '✅ In use' : 'Use'}</button></div>
    ${KL.data.shop.balls.map((x) => item('ball', x)).join('')}</div>
  <h2 class="section-title">🎨 Courts</h2>
  <div class="shopgrid"><div class="shopitem ${!sh.court ? 'on' : ''}"><span class="e">🟠</span><b>Street court</b>
    <button class="btn small ${!sh.court ? '' : 'ghost'}" data-act="equip" data-kind="court" data-id="">${!sh.court ? '✅ In use' : 'Use'}</button></div>
    ${KL.data.shop.courts.map((x) => item('court', x)).join('')}</div>
  ${KL.ui.courtHtml()}
  <div class="row"><button class="btn ghost small" id="try">🏀 Try a shot</button></div>`;
    document.getElementById('try').onclick = () => { const b = document.getElementById('ball'); b.getAnimations().forEach((a) => a.cancel()); KL.ui.shoot(true); };
    document.getElementById('b').onclick = () => KL.nav.go('home');
    document.querySelectorAll('.shopitem .btn').forEach((b) => {
      b.onclick = () => {
        if (b.dataset.act === 'buy') {
          if (!store.buy(b.dataset.id, +b.dataset.cost)) return;
          store.equip(b.dataset.kind, b.dataset.id);
        } else store.equip(b.dataset.kind, b.dataset.id);
        KL.ui.applyTheme();
        KL.nav.go('shop');
      };
    });
  };
})(window.KL);
