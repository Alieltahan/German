/* Reward shop: things to buy with stars. Balls change the ball emoji, courts change the colours. */
(function (KL) {
  KL.data.shop = {
    balls: [
      { id: 'b_volley', sport: 'volley', note: 'a volleyball game', emoji: '🏐', name: 'Volleyball', cost: 4 },
      { id: 'b_soccer', sport: 'soccer', note: 'a soccer game with goals', emoji: '⚽', name: 'Soccer ball', cost: 8 },
      { id: 'b_tennis', sport: 'tennis', note: 'a tennis game', emoji: '🎾', name: 'Tennis ball', cost: 12 },
      { id: 'b_softball', sport: 'softball', note: 'a softball game', emoji: '🥎', name: 'Softball', cost: 16 },
      { id: 'b_globe', sport: 'globe', note: 'a space game', emoji: '🌍', name: 'Globe ball', cost: 24 },
      { id: 'b_star', sport: 'star', note: 'a star-catching game', emoji: '🌟', name: 'Star ball', cost: 30 }
    ],
    courts: [
      { id: 'c_sky', emoji: '🧊', name: 'Ice court', cost: 6, a: '#dff2ff', b: '#8cc7ee', c: '#5a9cc8' },
      { id: 'c_grass', emoji: '🌿', name: 'Park court', cost: 10, a: '#e3f5d2', b: '#8cc874', c: '#5fa04a' },
      { id: 'c_night', emoji: '🌙', name: 'Night court', cost: 18, a: '#6c7bb5', b: '#364a86', c: '#222f5c' },
      { id: 'c_berry', emoji: '🍇', name: 'Berry court', cost: 22, a: '#f2d6f5', b: '#c38ad1', c: '#9a5fae' }
    ],
    defaults: { a: '#f9d9a8', b: '#e9a95d', c: '#c98337' }
  };
})(window.KL);
