/* Grammar mini-lessons, one or two per level.
   examples: [german, english]   quiz: [prompt, right answer, wrong 1, wrong 2] */
(function (KL) {
  KL.data.grammar = [
    { id: 'sein', level: 1, emoji: '🧩', title: 'Ich bin, du bist',
      intro: 'The little word "sein" means "to be". It changes with the person: ich bin (I am), du bist (you are), er / sie / es ist (he / she / it is).',
      examples: [['Ich bin Max.', 'I am Max.'], ['Du bist müde.', 'You are tired.'], ['Er ist stark.', 'He is strong.'], ['Sie ist froh.', 'She is happy.']],
      quiz: [['Ich ___ sieben.', 'bin', 'bist', 'ist'], ['Du ___ müde.', 'bist', 'bin', 'ist'], ['Er ___ stark.', 'ist', 'bin', 'bist']] },

    { id: 'artikel', level: 2, emoji: '🔵', title: 'der, die, das',
      intro: 'Every German noun has a gender: der, die or das. All three mean "the". Learn the article together with the noun, every time. The gender does not follow boy or girl: das Mädchen (the girl) uses "das"!',
      examples: [['der Hund', 'the dog'], ['die Katze', 'the cat'], ['das Haus', 'the house'], ['der Ball', 'the ball']],
      quiz: [['___ Katze', 'die', 'der', 'das'], ['___ Haus', 'das', 'der', 'die'], ['___ Hund', 'der', 'die', 'das'], ['___ Schule', 'die', 'der', 'das']] },

    { id: 'haben', level: 2, emoji: '🎒', title: 'Ich habe, du hast',
      intro: 'The verb "haben" means "to have". It changes with the person: ich habe, du hast, er / sie / es hat. In German you "have" hunger and thirst: Ich habe Hunger.',
      examples: [['Ich habe einen Ball.', 'I have a ball.'], ['Du hast Hunger.', 'You are hungry.'], ['Sie hat eine Schwester.', 'She has a sister.']],
      quiz: [['Ich ___ Hunger.', 'habe', 'hast', 'hat'], ['Du ___ einen Ball.', 'hast', 'habe', 'hat'], ['Sie ___ eine Schwester.', 'hat', 'habe', 'hast']] },

    { id: 'mein', level: 3, emoji: '👦', title: 'mein, meine',
      intro: 'Both mean "my". Use "mein" with der and das words, and "meine" with die words: mein Ball (der), mein Haus (das), meine Schwester (die).',
      examples: [['Das ist mein Ball.', 'That is my ball.'], ['Das ist mein Haus.', 'That is my house.'], ['Das ist meine Schwester.', 'That is my sister.']],
      quiz: [['Das ist ___ Ball.', 'mein', 'meine', 'meiner'], ['Das ist ___ Schwester.', 'meine', 'mein', 'meiner'], ['Das ist ___ Haus.', 'mein', 'meine', 'meiner']] },

    { id: 'plural', level: 3, emoji: '👥', title: 'More than one',
      intro: 'Most German plurals change the end of the word, and sometimes the vowel gets two dots (ä, ö, ü). In the plural the article is always "die". Learn the plural together with each noun.',
      examples: [['der Hund → die Hunde', 'dog → dogs'], ['die Katze → die Katzen', 'cat → cats'], ['der Ball → die Bälle', 'ball → balls'], ['das Buch → die Bücher', 'book → books']],
      quiz: [['die Katze → die ___', 'Katzen', 'Katzes', 'Katzs'], ['der Ball → die ___', 'Bälle', 'Balle', 'Balls'], ['das Buch → die ___', 'Bücher', 'Bucher', 'Buchs']] },

    { id: 'verb2', level: 3, emoji: '2️⃣', title: 'The verb comes second',
      intro: 'In a German statement the verb always stands in second place. If you start with another word, such as "heute" (today), the verb stays second and "ich" moves behind it.',
      examples: [['Ich spiele Basketball.', 'I play basketball.'], ['Heute spiele ich Basketball.', 'Today I play basketball.'], ['Am Samstag spiele ich in der Halle.', 'On Saturday I play in the hall.']],
      quiz: [['Which sentence is right?', 'Morgen spiele ich Basketball.', 'Morgen ich spiele Basketball.', 'Spiele morgen ich Basketball.'],
        ['Which sentence is right?', 'Heute esse ich Pizza.', 'Heute ich esse Pizza.', 'Esse heute ich Pizza.'],
        ['Which sentence is right?', 'Am Samstag trainiere ich.', 'Am Samstag ich trainiere.', 'Trainiere am Samstag ich.']] },

    { id: 'moechte', level: 3, emoji: '🍦', title: 'Ich möchte…',
      intro: '"Ich möchte" means "I would like" and is polite. It changes: ich möchte, du möchtest, er / sie möchte. A second verb goes to the very end, unchanged: Ich möchte Basketball spielen.',
      examples: [['Ich möchte ein Eis.', 'I would like an ice cream.'], ['Du möchtest Pizza.', 'You would like pizza.'], ['Er möchte Trainer werden.', 'He would like to become a coach.']],
      quiz: [['Ich ___ ein Eis.', 'möchte', 'möchtest', 'möchten'], ['Du ___ Pizza.', 'möchtest', 'möchte', 'möchten'], ['Sie möchte Basketball ___.', 'spielen', 'spiele', 'spielt']] },

    { id: 'perfekt', level: 4, emoji: '⏪', title: 'Talking about the past',
      intro: 'To say what happened, use "haben" plus a past form. Most verbs use haben: ich habe gespielt. Verbs of moving use "sein": ich bin gelaufen, er ist gegangen.',
      examples: [['Ich habe gespielt.', 'I played.'], ['Wir haben gewonnen.', 'We won.'], ['Ich bin gelaufen.', 'I ran.'], ['Er ist gegangen.', 'He went.']],
      quiz: [['Ich ___ gespielt.', 'habe', 'bin', 'ist'], ['Ich ___ gelaufen.', 'bin', 'habe', 'hat'], ['Wir ___ gewonnen.', 'haben', 'sind', 'seid']] },

    { id: 'weil', level: 5, emoji: '💡', title: 'weil = because',
      intro: '"Weil" means "because". After "weil", the verb jumps to the very END of the little sentence.',
      examples: [['Ich spiele gern, weil es Spaß macht.', 'I like playing because it is fun.'], ['Ich bin müde, weil ich viel gespielt habe.', 'I am tired because I played a lot.']],
      quiz: [['Which sentence is right?', 'Ich lerne Deutsch, weil es Spaß macht.', 'Ich lerne Deutsch, weil es macht Spaß.', 'Ich lerne Deutsch, weil macht es Spaß.'],
        ['Which sentence is right?', 'Ich bin froh, weil wir gewonnen haben.', 'Ich bin froh, weil wir haben gewonnen.', 'Ich bin froh, weil haben wir gewonnen.']] }
  ];
})(window.KL);
