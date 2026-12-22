/* Grammar mini-lessons, one or two per level.
   examples: [german, english]   quiz: [prompt, right answer, wrong 1, wrong 2] */
(function (KL) {
  KL.data.grammar = [
    { id: 'sein', level: 1, emoji: '🧩', title: 'Ich bin, du bist',
      intro: "\"sein\" means \"to be\". It is the most important German verb. Just like English \"I am, you are, he is\", it changes its form for each person.",
      table: {"head": ["Who", "German", "Means"], "rows": [["ich", "bin", "I am"], ["du", "bist", "you are"], ["er / sie / es", "ist", "he / she / it is"], ["wir", "sind", "we are"], ["ihr", "seid", "you (all) are"], ["sie / Sie", "sind", "they are / you (polite) are"]]},
      rule: "Say it like a song: ich bin, du bist, er ist! \"du\" is for one friend or child; \"Sie\" (capital S) is the polite \"you\" for adults you do not know.",
      examples: [['Ich bin Max.', 'I am Max.'], ['Du bist müde.', 'You are tired.'], ['Er ist stark.', 'He is strong.'], ['Sie ist froh.', 'She is happy.']],
      quiz: [['Ich ___ sieben.', 'bin', 'bist', 'ist'], ['Du ___ müde.', 'bist', 'bin', 'ist'], ['Er ___ stark.', 'ist', 'bin', 'bist']] },

    { id: 'artikel', level: 2, emoji: '🔵', title: 'der, die, das',
      intro: "English has one word for \"the\". German has three, because every noun belongs to one of three groups. These groups are called genders: masculine (der), feminine (die) and neuter (das).",
      table: {"head": [{"t": "der · masculine", "c": "m"}, {"t": "die · feminine", "c": "f"}, {"t": "das · neuter", "c": "n"}], "rows": [["der Hund (dog)", "die Katze (cat)", "das Haus (house)"], ["der Ball (ball)", "die Schule (school)", "das Buch (book)"]]},
      rule: "The gender belongs to the WORD, not to the thing. It is not about boys and girls: das Mädchen (the girl) is neuter, and der Tisch (the table) is masculine. You cannot guess it, so always learn the noun together with its article, as one word: \"der Ball\", never just \"Ball\".",
      trap: "In the plural, all three become \"die\": der Ball → die Bälle. Colour trick: 🔵 der, 🔴 die, 🟢 das. Picture each word in its colour.",
      examples: [['der Hund', 'the dog'], ['die Katze', 'the cat'], ['das Haus', 'the house'], ['der Ball', 'the ball']],
      quiz: [['___ Katze', 'die', 'der', 'das'], ['___ Haus', 'das', 'der', 'die'], ['___ Hund', 'der', 'die', 'das'], ['___ Schule', 'die', 'der', 'das']] },

    { id: 'haben', level: 2, emoji: '🎒', title: 'Ich habe, du hast',
      intro: "\"haben\" means \"to have\". Like \"sein\", it changes its form for each person.",
      table: {"head": ["Who", "German", "Means"], "rows": [["ich", "habe", "I have"], ["du", "hast", "you have"], ["er / sie / es", "hat", "he / she / it has"], ["wir", "haben", "we have"]]},
      rule: "German uses \"have\" for feelings that English says with \"am\": Ich habe Hunger (I have hunger = I am hungry), Ich habe Durst (I am thirsty).",
      trap: "Do not worry yet about \"einen Ball\" or \"eine Schwester\". After \"haben\", the little word \"ein\" changes a bit for der words (einen). Just copy the examples.",
      examples: [['Ich habe einen Ball.', 'I have a ball.'], ['Du hast Hunger.', 'You are hungry.'], ['Sie hat eine Schwester.', 'She has a sister.']],
      quiz: [['Ich ___ Hunger.', 'habe', 'hast', 'hat'], ['Du ___ einen Ball.', 'hast', 'habe', 'hat'], ['Sie ___ eine Schwester.', 'hat', 'habe', 'hast']] },

    { id: 'mein', level: 3, emoji: '👦', title: 'mein, meine',
      intro: "\"mein\" and \"meine\" both mean \"my\". Which one you use depends on the gender of the thing you are talking about, the same groups as der / die / das.",
      table: {"head": [{"t": "der word", "c": "m"}, {"t": "die word", "c": "f"}, {"t": "das word", "c": "n"}], "rows": [["the", "der Ball", "die Schwester", "das Haus"], ["my", "mein Ball", "meine Schwester", "mein Haus"]]},
      rule: "Easy trick: \"mein\" for der and das words. Add an -e for die words: die → meine (and ein → eine in the same way). For more than one thing (plural), it is always \"meine\": meine Bälle (my balls).",
      trap: "The gender is the same one as in the der / die / das lesson, so look at the article first, then pick mein or meine.",
      examples: [['Das ist mein Ball.', 'That is my ball.'], ['Das ist mein Haus.', 'That is my house.'], ['Das ist meine Schwester.', 'That is my sister.']],
      quiz: [['Das ist ___ Ball.', 'mein', 'meine', 'meiner'], ['Das ist ___ Schwester.', 'meine', 'mein', 'meiner'], ['Das ist ___ Haus.', 'mein', 'meine', 'meiner']] },

    { id: 'plural', level: 3, emoji: '👥', title: 'More than one',
      intro: "\"Plural\" means more than one. In English you add -s. German has several endings, and sometimes the vowel gets two dots (ä, ö, ü).",
      table: {"head": ["One", "More than one", "What changed"], "rows": [["der Hund", "die Hunde", "added -e"], ["die Katze", "die Katzen", "added -n"], ["der Ball", "die Bälle", "a → ä and added -e"], ["das Buch", "die Bücher", "u → ü and added -er"]]},
      rule: "In the plural the article is always \"die\", whatever the gender was. There is no simple rule for the ending, so learn the plural together with each noun, like a little song.",
      examples: [['der Hund → die Hunde', 'dog → dogs'], ['die Katze → die Katzen', 'cat → cats'], ['der Ball → die Bälle', 'ball → balls'], ['das Buch → die Bücher', 'book → books']],
      quiz: [['die Katze → die ___', 'Katzen', 'Katzes', 'Katzs'], ['der Ball → die ___', 'Bälle', 'Balle', 'Balls'], ['das Buch → die ___', 'Bücher', 'Bucher', 'Buchs']] },

    { id: 'verb2', level: 3, emoji: '2️⃣', title: 'The verb comes second',
      intro: "The verb is the action word (spielen, essen, laufen). In a German statement it always stands in place number 2. It does not matter what stands in place 1.",
      table: {"head": ["Place 1", "Place 2 (verb)", "The rest"], "rows": [["Ich", "spiele", "Basketball."], ["Heute", "spiele", "ich Basketball."], ["Am Samstag", "spiele", "ich in der Halle."]]},
      rule: "If a time word (heute, morgen, am Samstag) starts the sentence, \"ich\" jumps behind the verb. The verb never moves from place 2.",
      trap: "In English you can say \"Today I play\". In German that would be \"Heute ich spiele\", which is wrong. Say \"Heute spiele ich\".",
      examples: [['Ich spiele Basketball.', 'I play basketball.'], ['Heute spiele ich Basketball.', 'Today I play basketball.'], ['Am Samstag spiele ich in der Halle.', 'On Saturday I play in the hall.']],
      quiz: [['Which sentence is right?', 'Morgen spiele ich Basketball.', 'Morgen ich spiele Basketball.', 'Spiele morgen ich Basketball.'],
        ['Which sentence is right?', 'Heute esse ich Pizza.', 'Heute ich esse Pizza.', 'Esse heute ich Pizza.'],
        ['Which sentence is right?', 'Am Samstag trainiere ich.', 'Am Samstag ich trainiere.', 'Trainiere am Samstag ich.']] },

    { id: 'moechte', level: 3, emoji: '🍦', title: 'Ich möchte…',
      intro: "\"ich möchte\" means \"I would like\". It is the polite way to ask for something, and it is very useful at a shop, a restaurant or with a coach.",
      table: {"head": ["Who", "German", "Means"], "rows": [["ich", "möchte", "I would like"], ["du", "möchtest", "you would like"], ["er / sie / es", "möchte", "he / she / it would like"], ["wir", "möchten", "we would like"]]},
      rule: "Add a second action word and it goes to the very END of the sentence and does not change: Ich möchte Basketball spielen (I would like to play basketball).",
      examples: [['Ich möchte ein Eis.', 'I would like an ice cream.'], ['Du möchtest Pizza.', 'You would like pizza.'], ['Er möchte Trainer werden.', 'He would like to become a coach.']],
      quiz: [['Ich ___ ein Eis.', 'möchte', 'möchtest', 'möchten'], ['Du ___ Pizza.', 'möchtest', 'möchte', 'möchten'], ['Sie möchte Basketball ___.', 'spielen', 'spiele', 'spielt']] },

    { id: 'perfekt', level: 4, emoji: '⏪', title: 'Talking about the past',
      intro: "To say what happened (the past), German uses two parts: a helper verb (haben or sein) in place 2, and a \"past word\" at the very end.",
      table: {"head": ["Helper (place 2)", "Past word (at the end)", "Means"], "rows": [["Ich habe", "gespielt.", "I played."], ["Wir haben", "gewonnen.", "We won."], ["Ich bin", "gelaufen.", "I ran."], ["Er ist", "gegangen.", "He went."]]},
      rule: "Most verbs use \"haben\". Verbs about moving from one place to another (gehen, laufen, fahren) use \"sein\". The past word usually starts with ge-: spielen → gespielt, laufen → gelaufen.",
      trap: "Some past words are irregular and just need to be learned: gewonnen (won), gegangen (went).",
      examples: [['Ich habe gespielt.', 'I played.'], ['Wir haben gewonnen.', 'We won.'], ['Ich bin gelaufen.', 'I ran.'], ['Er ist gegangen.', 'He went.']],
      quiz: [['Ich ___ gespielt.', 'habe', 'bin', 'ist'], ['Ich ___ gelaufen.', 'bin', 'habe', 'hat'], ['Wir ___ gewonnen.', 'haben', 'sind', 'seid']] },

    { id: 'weil', level: 5, emoji: '💡', title: 'weil = because',
      intro: "\"weil\" means \"because\". It begins a little sentence that gives the reason.",
      table: {"head": ["First part", "weil", "Reason (verb last!)"], "rows": [["Ich lerne Deutsch,", "weil", "es Spaß macht."], ["Ich bin froh,", "weil", "wir gewonnen haben."]]},
      rule: "After \"weil\", the verb jumps to the very END of the little sentence: weil es Spaß macht (because it fun makes). Think of it as saving the best for last.",
      examples: [['Ich spiele gern, weil es Spaß macht.', 'I like playing because it is fun.'], ['Ich bin müde, weil ich viel gespielt habe.', 'I am tired because I played a lot.']],
      quiz: [['Which sentence is right?', 'Ich lerne Deutsch, weil es Spaß macht.', 'Ich lerne Deutsch, weil es macht Spaß.', 'Ich lerne Deutsch, weil macht es Spaß.'],
        ['Which sentence is right?', 'Ich bin froh, weil wir gewonnen haben.', 'Ich bin froh, weil wir haben gewonnen.', 'Ich bin froh, weil haben wir gewonnen.']] }
  ];
})(window.KL);
