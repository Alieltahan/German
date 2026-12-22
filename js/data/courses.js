/* The three courses (levels) of the game. Stages 1-5 form Level 1, stages 6-16 Level 2, stages 17-27 Level 3. */
(function (KL) {
  KL.data.courses = [
    { n: 1, name: 'Grundlagen', en: 'Foundations', emoji: '🏀', desc: 'Words, greetings, family, school, simple sentences and short stories. Covers a good part of beginner German (A1).' },
    { n: 2, name: 'Weiter', en: 'Going deeper', emoji: '🚀', desc: 'Longer sentences, real-life situations, articles to read and stories to listen to. Follows the Goethe-Institut A2 word and grammar lists (Fit in Deutsch 2).' },
    { n: 3, name: 'Meisterklasse', en: 'Master class', emoji: '👑', desc: 'The long road to B1: work, travel, news, nature and society, with longer stories and articles. Follows the Goethe-Institut B1 word list. This level takes years, so there is no hurry.' }
  ];
})(window.KL);
