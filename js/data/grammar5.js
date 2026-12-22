/* Grammar for stages 13-16: completes the grammar list of the Goethe-Institut A2 (Fit in Deutsch 2). Item formats: see grammar2.js. */
(function (KL) {
  const O = (de, en) => ({ type: 'order', de, en });
  const T = (prompt, answer, en) => ({ type: 'type', prompt, answer, en });
  const M = (t) => ({ t, c: 'm' });
  const F = (t) => ({ t, c: 'f' });
  const N = (t) => ({ t, c: 'n' });

  KL.data.grammar.push(
    { id: 'ortw', level: 13, emoji: '🗺️', title: 'aus, bei, nach, zu, von',
      intro: 'Where from? Where? Where to? These five little words tell you. After aus, bei, nach, zu and von the word "the" is always dem or der.',
      table: { head: ['Word', 'Use it for', 'Example'], rows: [['aus', 'coming from, out of', 'aus Deutschland, aus der Schule'], ['bei', 'at someone\'s place', 'bei Oma, beim Arzt'], ['nach', 'to a city or country', 'nach Berlin, nach Hause'], ['zu', 'to a person or place', 'zu Oma, zum Training, zur Schule'], ['von', 'from', 'von Hamburg nach Berlin']] },
      rule: 'Short forms: bei dem = beim, zu dem = zum, zu der = zur, von dem = vom.',
      trap: '"nach Hause" means going home. "zu Hause" means being at home.',
      examples: [['Ich komme aus der Schule.', 'I am coming from school.'], ['Wir fahren nach Berlin.', 'We are going to Berlin.'], ['Ich bin bei Oma.', 'I am at Grandma\'s.'], ['Ich gehe zum Training.', 'I am going to practice.']],
      quiz: [['Wir fahren ___ Berlin.', 'nach', 'zu', 'bei'], ['Ich bin ___ Arzt.', 'beim', 'nach', 'zur'], ['Luca ist Italiener. Er kommt ___ Italien.', 'aus', 'nach', 'bei'], ['Ich gehe ___ Training.', 'zum', 'nach', 'zur'],
        T('Ich gehe jetzt ___ Hause. (going home)', 'nach', 'I am going home now.'), T('Ich bin schon ___ Hause. (at home)', 'zu', 'I am already at home.'), O('Der Zug fährt von Hamburg nach Berlin.', 'The train goes from Hamburg to Berlin.'),
        ['Which sentence is WRONG?', 'Ich gehe nach Oma.', 'Ich gehe zu Oma.', 'Ich fahre nach Köln.']] },

    { id: 'fuerohne', level: 13, emoji: '🎯', title: 'für, ohne, gegen, durch, um',
      intro: 'Another team of little words: für (for), ohne (without), gegen (against), durch (through) and um (around). After them "der" always becomes "den".',
      table: { head: ['Word', M('der Ball'), F('die Schule'), N('das Haus')], rows: [['für', 'für den Ball', 'für die Schule', 'für das Haus'], ['ohne', 'ohne den Ball', 'ohne die Schule', 'ohne das Haus'], ['um', 'um den Ball', 'um die Schule', 'um das Haus']] },
      rule: 'für, ohne, gegen, durch, um + den / die / das. With people: für mich, für dich, ohne ihn.',
      trap: 'mit is on the other team: mit dem Ball, but ohne den Ball.',
      examples: [['Das Geschenk ist für dich.', 'The present is for you.'], ['Ohne den Ball können wir nicht spielen.', 'We cannot play without the ball.'], ['Wir spielen gegen die Löwen.', 'We are playing against the Lions.'], ['Wir laufen durch den Park.', 'We run through the park.']],
      quiz: [['Das Geschenk ist für ___. (you)', 'dich', 'dir', 'du'], ['Ohne ___ Ball können wir nicht spielen.', 'den', 'dem', 'der'], ['Wir laufen durch ___ Park.', 'den', 'dem', 'das'], ['Wir spielen ___ die Löwen. (against)', 'gegen', 'ohne', 'durch'],
        T('Der Brief ist für ___. (me)', 'mich', 'The letter is for me.'), T('Pizza ___ Käse, bitte. (without)', 'ohne', 'Pizza without cheese, please.'), O('Wir laufen um das Haus.', 'We run around the house.'),
        ['Which sentence is WRONG?', 'Das ist für dir.', 'Das ist für dich.', 'Das ist von dir.']] },

    { id: 'lieber', level: 14, emoji: '🥇', title: 'gern, lieber, am liebsten',
      intro: 'You can say what you like, what you like more and what you like most. Three common words change completely, a bit like good, better, best.',
      table: { head: ['+', '++', '+++'], rows: [['gern (like)', 'lieber (rather)', 'am liebsten (most of all)'], ['gut (good)', 'besser (better)', 'am besten (best)'], ['viel (much)', 'mehr (more)', 'am meisten (most)']] },
      rule: 'Verb + gern / lieber / am liebsten: Ich spiele lieber Basketball.',
      trap: 'To compare two things say "als", never "wie": Ich mag Äpfel lieber als Birnen.',
      examples: [['Ich trinke gern Milch.', 'I like drinking milk.'], ['Ich trinke lieber Saft.', 'I prefer drinking juice.'], ['Am liebsten trinke ich Kakao.', 'I like drinking hot chocolate most of all.'], ['Mia trifft besser als ich.', 'Mia shoots better than me.']],
      quiz: [['Ich trinke gern Milch, aber ___ Saft.', 'lieber', 'gerner', 'liebsten'], ['Mia trifft besser ___ ich.', 'als', 'wie', 'wenn'], ['Wer hat ___ Punkte? (more)', 'mehr', 'vieler', 'viel'],
        T('Am ___ spiele ich Basketball. (most of all)', 'liebsten', 'I like playing basketball most of all.'), T('Dieses Trikot gefällt mir am ___. (best)', 'besten', 'I like this jersey best.'), O('Ich spiele lieber draußen.', 'I prefer playing outside.'), O('Am liebsten esse ich Pizza.', 'I like eating pizza most of all.'),
        ['Which sentence is WRONG?', 'Ich bin größer wie Tom.', 'Ich bin größer als Tom.', 'Ich bin so groß wie Tom.']] },

    { id: 'ihrform', level: 14, emoji: '📢', title: 'Kommt! Geht! Setzen Sie sich!',
      intro: 'You know "Komm!" for one friend. When you call several friends, add a "t": Kommt! When you speak politely to a grown-up, use the full verb + Sie: Kommen Sie!',
      table: { head: ['One friend', 'Several friends', 'Polite'], rows: [['Komm!', 'Kommt!', 'Kommen Sie!'], ['Geh!', 'Geht!', 'Gehen Sie!'], ['Lies!', 'Lest!', 'Lesen Sie!'], ['Hör zu!', 'Hört zu!', 'Hören Sie zu!'], ['Sei leise!', 'Seid leise!', 'Seien Sie leise!']] },
      rule: 'du: no ending. ihr: + t. Sie: whole verb + Sie.',
      trap: 'Some verbs change their vowel only for one friend: Lies! Nimm! Iss! But: Lest! Nehmt! Esst!',
      examples: [['Kommt bitte alle her!', 'Come here please, everyone!'], ['Hört gut zu!', 'Listen carefully, all of you!'], ['Gehen Sie hier rechts!', 'Go right here! (polite)'], ['Nimm den Ball!', 'Take the ball!']],
      quiz: [['Tom und Mia, ___ her!', 'kommt', 'komm', 'kommst'], ['Frau Müller, ___ Sie bitte hier rechts!', 'gehen', 'geh', 'geht'], ['Max, ___ den Ball!', 'nimm', 'nehmt', 'nehme'], ['Kinder, ___ leise!', 'seid', 'sei', 'sind'],
        T('Kinder, ___ gut zu! (hören)', 'hört', 'Children, listen carefully!'), O('Kommt bitte alle her!', 'Come here please, everyone!'), O('Lest den Text!', 'Read the text, all of you!'),
        ['Which sentence is WRONG?', 'Max, kommt her!', 'Max, komm her!', 'Max und Mia, kommt her!']] },

    { id: 'euer', level: 15, emoji: '👨‍👩‍👧', title: 'euer, Ihr: your, all of you',
      intro: 'English has one word for "your". German has three: "dein" for one friend, "euer" for several friends, and "Ihr" (with a big I) for a grown-up you call "Sie".',
      table: { head: ['You are…', M('der Ball'), F('die Halle'), N('das Team')], rows: [['one friend (du)', 'dein Ball', 'deine Halle', 'dein Team'], ['several friends (ihr)', 'euer Ball', 'eure Halle', 'euer Team'], ['a polite grown-up (Sie)', 'Ihr Ball', 'Ihre Halle', 'Ihr Team']] },
      rule: 'die words get an -e: deine, eure, Ihre. "euer" loses an e first: eure, not "euere".',
      trap: '"ihr" with a small i is her or their. "Ihr" with a big I is the polite your.',
      examples: [['Ist das euer Ball?', 'Is that your ball? (to several friends)'], ['Wo ist eure Halle?', 'Where is your hall? (to several friends)'], ['Ist das Ihre Tasche, Frau Müller?', 'Is that your bag, Ms Müller?'], ['Euer Team ist super!', 'Your team is great!']],
      quiz: [['Tom und Mia, ist das ___ Ball?', 'euer', 'dein', 'eure'], ['Kinder, wo ist ___ Tasche?', 'eure', 'euer', 'dein'], ['Herr Becker, ist das ___ Auto?', 'Ihr', 'euer', 'dein'], ['Max, wo ist ___ Trikot?', 'dein', 'euer', 'Ihr'],
        T('Tom und Mia, ___ Team ist super! (your)', 'euer', 'Tom and Mia, your team is great!'), O('Wo ist eure Halle?', 'Where is your hall?'), O('Euer Trainer ist nett.', 'Your coach is nice.'),
        ['Which sentence is WRONG?', 'Frau Müller, ist das dein Hund?', 'Frau Müller, ist das Ihr Hund?', 'Max, ist das dein Hund?']] },

    { id: 'wem', level: 15, emoji: '🔦', title: 'Wer? Wen? Wem?',
      intro: 'English says "who" for everything. German asks more exactly. The endings are the same as in der, den, dem!',
      table: { head: ['Question', 'Asks for', 'Example'], rows: [['Wer?', 'who does it (der)', 'Wer spielt? Der Junge.'], ['Wen?', 'the target (den)', 'Wen siehst du? Den Jungen.'], ['Wem?', 'who gets it (dem)', 'Wem hilfst du? Dem Jungen.'], ['Mit wem?', 'with whom', 'Mit wem spielst du? Mit Tom.']] },
      rule: 'wer = der, wen = den, wem = dem. Look at the last letter!',
      trap: '"Wer" looks like English "where", but it means "who". And "wo" looks like "who", but it means "where"!',
      examples: [['Wer hat den Ball?', 'Who has the ball?'], ['Wen siehst du?', 'Who do you see?'], ['Wem gehört das Trikot?', 'Who does the jersey belong to?'], ['Mit wem gehst du zum Training?', 'Who are you going to practice with?']],
      quiz: [['___ hat den Ball?', 'Wer', 'Wen', 'Wem'], ['___ siehst du?', 'Wen', 'Wer', 'Wem'], ['___ hilfst du?', 'Wem', 'Wen', 'Wer'],
        T('Mit ___ spielst du? (whom)', 'wem', 'Who are you playing with?'), T('___ gehört das Trikot? (to whom)', 'Wem', 'Who does the jersey belong to?'), O('Mit wem gehst du ins Kino?', 'Who are you going to the cinema with?'), O('Wen lädst du ein?', 'Who are you inviting?'),
        ['Which sentence is WRONG?', 'Mit wer spielst du?', 'Mit wem spielst du?', 'Wer spielt mit?']] },

    { id: 'wortbau', level: 16, emoji: '🧱', title: 'Word building: -er, -in, -ung, un-, -los',
      intro: 'German loves building words like toy bricks. Learn five bricks and you can guess hundreds of new words!',
      table: { head: ['Brick', 'What it does', 'Example'], rows: [['-er', 'a person who does it', 'spielen → der Spieler'], ['-in', 'a woman or girl', 'der Lehrer → die Lehrerin'], ['-ung', 'a thing from a verb', 'wohnen → die Wohnung'], ['un-', 'the opposite', 'glücklich → unglücklich'], ['-los', 'without', 'die Arbeit → arbeitslos']] },
      rule: 'Words with -ung and -in are always "die". Joined words take the article of the LAST part: der Sport + die Halle = die Sporthalle.',
      trap: 'Not every word that ends in -er is a person: der Teller is a plate!',
      examples: [['Die Trainerin ist nett.', 'The (woman) coach is nice.'], ['Unsere Wohnung ist klein.', 'Our flat is small.'], ['Er ist unglücklich.', 'He is unhappy.'], ['Das Konzert ist kostenlos.', 'The concert is free.']],
      quiz: [['Eine Frau, die unterrichtet, ist eine ___.', 'Lehrerin', 'Lehrer', 'Lehrung'], ['Das Gegenteil von „glücklich“ ist ___.', 'unglücklich', 'neinglücklich', 'ohneglücklich'], ['Jemand, der spielt, ist ein ___.', 'Spieler', 'Spielung', 'Spielin'], ['___ Wohnung ist groß. (the)', 'Die', 'Der', 'Das'],
        T('Ohne Kosten heißt ___.', 'kostenlos', 'Without cost is called free.'), T('Das Gegenteil von „möglich“ ist ___.', 'unmöglich', 'The opposite of possible is impossible.'), O('Die Trainerin ist sehr freundlich.', 'The (woman) coach is very friendly.'),
        ['Which sentence is WRONG?', 'Der Wohnung ist klein.', 'Die Wohnung ist klein.', 'Die Zeitung ist neu.']] },

    { id: 'kam', level: 16, emoji: '📖', title: 'Story past: kam, sagte, ging',
      intro: 'In books and stories, German uses a short past tense. You do not need to say it often, but it is great to recognise it when you read.',
      table: { head: ['Verb', 'Story past', 'Meaning'], rows: [['kommen', 'er kam', 'he came'], ['sagen', 'sie sagte', 'she said'], ['gehen', 'er ging', 'he went'], ['sehen', 'sie sah', 'she saw'], ['spielen', 'er spielte', 'he played'], ['geben', 'es gab', 'there was']] },
      rule: 'Regular verbs add -te: spielte, sagte, machte. The rebels change their middle: kam, ging, sah, gab.',
      trap: 'ich and er have the same form, and there is no "t" at the end: ich kam, er kam (not "er kamt").',
      examples: [['Max kam zu spät.', 'Max came too late.'], ['Dann sagte sie: „Hallo!“', 'Then she said: "Hello!"'], ['Er ging in die Halle.', 'He went into the hall.'], ['Es gab ein großes Fest.', 'There was a big party.']],
      quiz: [['Max ___ zu spät. (came)', 'kam', 'kamt', 'kommte'], ['Dann ___ sie: „Hallo!“ (said)', 'sagte', 'sag', 'gesagt'], ['Er ___ in die Halle. (went)', 'ging', 'gehte', 'gegangen'],
        T('Es ___ ein großes Fest. (there was)', 'gab', 'There was a big party.'), T('Sie ___ jeden Tag Basketball. (spielen)', 'spielte', 'She played basketball every day.'), O('Der Trainer kam in die Halle.', 'The coach came into the hall.'), O('Max sah den Ball.', 'Max saw the ball.'),
        ['Which sentence is WRONG?', 'Er gehte nach Hause.', 'Er ging nach Hause.', 'Er kam nach Hause.']] }
  );
})(window.KL);
