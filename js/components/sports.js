/* Sports: every ball in the shop is its own game. A sport has a scene (the HTML inside the court),
   default colours, a cheer word and the flight of the ball for a right and a wrong answer.
   Coordinates are the ball's top-left corner inside the 200 px high court; the ball starts at (22, 142). */
(function (KL) {
  const T = (x, y, s) => `translate(${x - 22}px,${y - 142}px)${s ? ' scale(' + s + ')' : ''}`;
  const f = (list) => list.map(([t, offset]) => ({ transform: t, offset }));

  KL.ui.sports = {
    basketball: {
      name: 'Basketball', cheer: 'Korb!', colors: null,
      html: '<div class="board"></div><div class="net"></div><div class="hoop"></div>'
    },
    volley: {
      name: 'Volleyball', cheer: 'Punkt!', colors: ['#fbeac0', '#f1cf85', '#c9a048'],
      html: '<div class="vnet"><i class="p l"></i><i class="p r"></i><i class="mesh"></i></div><div class="vline"></div>',
      flight: (ok, W) => f(ok
        ? [[T(22, 142), 0], [T(W * 0.3, 36), 0.35], [T(W * 0.54 + 20, 22), 0.55], [T(W * 0.54 + 100, 60), 0.75], [T(W - 90, 142), 1]]
        : [[T(22, 142), 0], [T(W * 0.3, 70), 0.4], [T(W * 0.54 - 46, 100), 0.65], [T(W * 0.54 - 96, 142), 1]])
    },
    soccer: {
      name: 'Soccer', cheer: 'Tor!', colors: ['#c9efae', '#7fcb62', '#4f9a3c'],
      html: '<div class="sbox"></div><div class="sspot"></div><div class="goal"></div>',
      flight: (ok, W) => f(ok
        ? [[T(22, 142), 0], [T(W * 0.4, 92), 0.4], [T(W - 90, 116), 0.75], [T(W - 52, 130), 1]]
        : [[T(22, 142), 0], [T(W * 0.4, 40), 0.4], [T(W - 80, 0), 0.75], [T(W + 10, -30), 1]])
    },
    tennis: {
      name: 'Tennis', cheer: 'Punkt!', colors: ['#bfe0ff', '#6fb0e8', '#3f82bd'],
      html: '<div class="tlines"></div><div class="tnet"><i class="p l"></i><i class="p r"></i><i class="mesh"></i></div>',
      flight: (ok, W) => f(ok
        ? [[T(22, 142), 0], [T(W * 0.25, 70), 0.3], [T(W * 0.5 - 10, 78), 0.5], [T(W * 0.5 + 90, 84), 0.7], [T(W - 90, 142), 1]]
        : [[T(22, 142), 0], [T(W * 0.3, 100), 0.4], [T(W * 0.5 - 46, 126), 0.62], [T(W * 0.5 - 106, 142), 1]])
    },
    softball: {
      name: 'Softball', cheer: 'Treffer!', colors: ['#d8efb4', '#93d072', '#5f9c46'],
      html: '<div class="dirt"></div><div class="mitt">🧤</div>',
      flight: (ok, W) => f(ok
        ? [[T(22, 142), 0], [T(W * 0.45, 70), 0.45], [T(W - 84, 92), 0.8], [T(W - 64, 96), 1]]
        : [[T(22, 142), 0], [T(W * 0.45, 100), 0.5], [T(W - 120, 150), 0.8], [T(W - 92, 142), 1]])
    },
    globe: {
      name: 'Space ball', cheer: 'Treffer!', colors: ['#3a3f8f', '#1b1f55', '#10133a'],
      html: '<div class="portal"></div>',
      flight: (ok, W) => f(ok
        ? [[T(22, 142), 0], [T(W * 0.45, 30), 0.5], [T(W - 84, 50, 0.6), 0.8], [T(W - 71, 49, 0.15), 1]]
        : [[T(22, 142), 0], [T(W * 0.45, 30), 0.5], [T(W - 130, 5), 0.8], [T(W - 110, -60), 1]])
    },
    star: {
      name: 'Star ball', cheer: 'Treffer!', colors: ['#ffd6e8', '#f59fc8', '#c9639a'],
      html: '<div class="bucket"></div>',
      flight: (ok, W) => f(ok
        ? [[T(22, 142), 0], [T(W * 0.4, 20), 0.45], [T(W - 81, 60), 0.75], [T(W - 81, 125), 1]]
        : [[T(22, 142), 0], [T(W * 0.4, 30), 0.5], [T(W - 150, 100), 0.8], [T(W - 130, 142), 1]])
    }
  };

  /* which sport the equipped ball plays */
  KL.ui.currentSport = function () {
    const sh = KL.core.store.shop();
    const b = KL.data.shop.balls.find((x) => x.id === sh.ball);
    return b && KL.ui.sports[b.sport] ? b.sport : 'basketball';
  };
  KL.ui.cheer = () => KL.ui.sports[KL.ui.currentSport()].cheer;
})(window.KL);
