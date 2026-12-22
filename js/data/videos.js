/* YouTube practice per stage. Each entry is a YouTube SEARCH (not a fixed video), so the links never break and the newest
   videos show up. "ch" is the show, channel or kind of video to look for in the results; "q" is the search text.
   A grown-up should choose the video and watch along. */
(function (KL) {
  const S = (title, why, q, ch) => ({ title, why, q, ch });
  KL.data.videos = {
    1: [S('Guten Morgen song', 'Greetings in a catchy tune.', 'Guten Morgen Lied Kinder Deutsch', 'Kinderlieder'),
        S('Count to ten', 'Numbers 1 to 10 with a beat.', 'Zahlen 1 bis 10 Lied Kinder Deutsch', 'Kinderlieder'),
        S('Colours song', 'Farben with pictures.', 'Farben Lied Kinder Deutsch lernen', 'Kinderlieder')],
    2: [S('Family song', 'Mama, Papa, Oma, Opa.', 'Meine Familie Lied Kinder Deutsch', 'Kinderlieder'),
        S('Alle meine Entchen', 'A traditional children\'s song with animals.', 'Alle meine Entchen Kinderlied', 'Kinderlieder'),
        S('Sesamstraße', 'The German Sesame Street, made for children.', 'Sesamstraße Folge deutsch', 'Sesamstraße')],
    3: [S('Days of the week', 'Montag to Sonntag in a song.', 'Wochentage Lied Kinder Deutsch', 'Kinderlieder'),
        S('Months of the year', 'Januar to Dezember.', 'Monate Lied Kinder Deutsch', 'Kinderlieder'),
        S('Peppa Wutz', 'Peppa Pig in German: slow, simple talk.', 'Peppa Wutz deutsch Folge', 'Peppa Wutz')],
    4: [S('The weather', 'Sonne, Regen, Wind.', 'Wetter Lied Kinder Deutsch', 'Kinderlieder'),
        S('Telling the time', 'Wie spät ist es?', 'Uhrzeit lernen Kinder Deutsch', 'Lernvideo'),
        S('Die Sendung mit der Maus', 'Short, friendly explanations for children.', 'Die Sendung mit der Maus Sachgeschichte', 'Die Maus')],
    5: [S('logo! children\'s news', 'Real news explained for kids, in clear German.', 'logo Kindernachrichten ZDF', 'logo!'),
        S('Easy German for beginners', 'Real people on the street speak slowly with subtitles.', 'Easy German Anfänger Straßeninterview', 'Easy German'),
        S('Learn German with Anja', 'A teacher who explains in simple German and English.', 'Learn German with Anja A1', 'Learn German with Anja')],
    6: [S('Easy German: daily life', 'Street interviews about everyday topics, with subtitles.', 'Easy German Alltag Straßeninterview', 'Easy German'),
        S('Checker Tobi', 'A kids\' show that explains how things work.', 'Checker Tobi Folge', 'KiKA'),
        S('Basketball in German', 'Basketball highlights with German commentary.', 'Basketball Highlights deutsch Kommentar', 'Basketball')],
    7: [S('Löwenzahn', 'A classic nature and science show for kids.', 'Löwenzahn Folge', 'ZDF'),
        S('Wissen macht Ah!', 'Fun facts for children.', 'Wissen macht Ah Folge', 'KiKA'),
        S('Germany explained', 'Geography and culture of Germany.', 'Deutschland erklärt Kinder Geografie', 'Lernvideo')],
    8: [S('Langsam gesprochene Nachrichten', 'News read slowly by Deutsche Welle. Hard: listen for words he knows.', 'Langsam gesprochene Nachrichten', 'DW'),
        S('Easy German: opinions', 'People give their opinion and explain why.', 'Easy German Meinung Straßeninterview', 'Easy German'),
        S('logo! news for kids', 'Keep up with real news in simple German.', 'logo Kindernachrichten aktuell', 'logo!')]
  };
  KL.data.ytUrl = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
})(window.KL);
