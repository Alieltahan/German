/* More grammar: extra exercises for the first nine lessons and thirteen new lessons.
   A quiz item is one of:
     [prompt, right, wrong1, wrong2]            choose (a prompt asking "Which sentence is WRONG?" has the wrong sentence as the right pick)
     { type: 'order', de, en }                  tap the words in the right order
     { type: 'type', prompt, answer, en }       type the missing word
   A practice round picks six random items, so no two rounds are the same. */
(function (KL) {
  const G = KL.data.grammar;
  const more = (id, items) => G.find((g) => g.id === id).quiz.push(...items);
  const O = (de, en) => ({ type: 'order', de, en });
  const T = (prompt, answer, en) => ({ type: 'type', prompt, answer, en });
  const M = (t) => ({ t, c: 'm' });
  const F = (t) => ({ t, c: 'f' });
  const N = (t) => ({ t, c: 'n' });

  /* ---- extra practice for the lessons that already exist ---- */
  more('sein', [['Wir ___ Freunde.', 'sind', 'seid', 'bin'], T('Ich ___ Max. (sein)', 'bin', 'I am Max.'), O('Ich bin sieben Jahre alt.', 'I am seven years old.'),
    ['Which sentence is WRONG?', 'Du bin müde.', 'Du bist müde.', 'Ich bin müde.']]);
  more('artikel', [['___ Mädchen', 'das', 'die', 'der'], ['___ Tisch', 'der', 'die', 'das'], ['___ Buch', 'das', 'der', 'die'], T('___ Schule (the)', 'die', 'the school'), O('Der Hund ist groß.', 'The dog is big.')]);
  more('haben', [['Wir ___ einen Ball.', 'haben', 'habt', 'hat'], T('Er ___ Durst. (haben)', 'hat', 'He is thirsty.'), O('Ich habe einen Ball.', 'I have a ball.')]);
  more('mein', [['Das ist ___ Mama.', 'meine', 'mein', 'meiner'], ['Das sind ___ Bälle.', 'meine', 'mein', 'meiner'], T('Das ist ___ Buch. (my)', 'mein', 'That is my book.'), O('Das ist meine Katze.', 'That is my cat.')]);
  more('plural', [['die Schule → die ___', 'Schulen', 'Schules', 'Schüle'], ['Which is the plural of "das Haus"?', 'die Häuser', 'die Hause', 'die Haus'], T('der Hund → die ___', 'Hunde', 'dogs'), O('Die Katzen sind klein.', 'The cats are small.')]);
  more('verb2', [O('Am Sonntag schlafe ich lange.', 'On Sunday I sleep late.'), T('Heute ___ ich Pizza. (essen)', 'esse', 'Today I eat pizza.'),
    ['Which sentence is WRONG?', 'Morgen ich lerne Deutsch.', 'Morgen lerne ich Deutsch.', 'Ich lerne morgen Deutsch.']]);
  more('moechte', [['Er ___ ein Eis.', 'möchte', 'möchtest', 'möchten'], T('Wir ___ Pizza. (möchten)', 'möchten', 'We would like pizza.'), O('Ich möchte ein Eis essen.', 'I would like to eat an ice cream.')]);
  more('perfekt', [['Er hat Basketball ___.', 'gespielt', 'gespielen', 'spielt'], T('Wir haben ein Spiel ___. (gewinnen)', 'gewonnen', 'We won a game.'), O('Ich habe Pizza gegessen.', 'I ate pizza.'),
    ['Which sentence is WRONG?', 'Ich habe nach Hause gegangen.', 'Ich bin nach Hause gegangen.', 'Ich habe Pizza gegessen.']]);
  more('weil', [O('Ich lerne gern, weil Deutsch Spaß macht.', 'I like learning because German is fun.'),
    ['Which sentence is right?', 'Ich bleibe hier, weil es regnet.', 'Ich bleibe hier, weil regnet es.', 'Ich bleibe hier, weil es regnen.'],
    ['Which sentence is WRONG?', 'Er lacht, weil er hat Spaß.', 'Er lacht, weil er Spaß hat.', 'Wir freuen uns, weil wir gewonnen haben.']]);

  /* ---- new lessons ---- */
  G.push(
    /* level 1 */
    { id: 'fragen', level: 1, emoji: '❓', title: 'Questions: wie, wer, was, wo',
      intro: 'Question words all start with W. They go at the very front, and the verb comes right after them.',
      table: { head: ['Question word', 'Means', 'Example', 'Answer with'], rows: [['Wie?', 'how', 'Wie heißt du?', 'a name: Ich heiße Max.'], ['Wer?', 'who', 'Wer ist das?', 'a person: Das ist Anna.'], ['Was?', 'what', 'Was ist das?', 'a thing: Das ist ein Ball.'], ['Wo?', 'where', 'Wo ist der Ball?', 'a place: In der Halle.'], ['Wie alt?', 'how old', 'Wie alt bist du?', 'a number: Ich bin sieben.']] },
      rule: 'Question word first, verb second: Wie heißt du? Wo wohnst du? Wer ist das?',
      trap: '"Wie heißt du?" literally means "How are you called?", and the answer is "Ich heiße Max" (I am called Max). Do not say "Was ist dein Name" at first, just copy the examples.',
      examples: [['Wie heißt du?', 'What is your name?'], ['Wer ist das?', 'Who is that?'], ['Was ist das?', 'What is that?'], ['Wo ist der Ball?', 'Where is the ball?'], ['Wie alt bist du?', 'How old are you?']],
      quiz: [['___ heißt du?', 'Wie', 'Wer', 'Wo'], ['___ ist das? Das ist Anna.', 'Wer', 'Was', 'Wo'], ['___ ist der Ball? In der Halle.', 'Wo', 'Wie', 'Wer'], ['Wie alt ___ du?', 'bist', 'bin', 'ist'],
        O('Wie heißt du?', 'What is your name?'), T('___ ist das? Das ist ein Ball. (Wer / Was)', 'Was', 'What is that? That is a ball.')] },

    { id: 'imperativ', level: 1, emoji: '📣', title: 'Commands: Wirf! Fang! Lauf!',
      intro: 'To tell one person to do something, take the verb and drop the -en ending. That short word is the command. It is how a coach talks!',
      table: { head: ['Verb', 'Command', 'Means'], rows: [['laufen', 'Lauf!', 'Run!'], ['springen', 'Spring!', 'Jump!'], ['fangen', 'Fang!', 'Catch!'], ['werfen', 'Wirf!', 'Throw!'], ['spielen', 'Spiel!', 'Play!']] },
      rule: 'Most verbs just lose the -en. A few change their vowel: werfen → Wirf!, lesen → Lies!, nehmen → Nimm!. Add "bitte" to be polite: Wirf bitte den Ball!',
      trap: 'To an adult you do not know, use the polite form with Sie: Werfen Sie den Ball!',
      examples: [['Lauf!', 'Run!'], ['Spring hoch!', 'Jump high!'], ['Fang den Ball!', 'Catch the ball!'], ['Wirf bitte den Ball!', 'Please throw the ball!']],
      quiz: [['The command for "laufen":', 'Lauf!', 'Läuft!', 'Laufen!'], ['The command for "werfen":', 'Wirf!', 'Werf!', 'Wirft!'], ['___ den Ball! (fangen)', 'Fang', 'Fängst', 'Fangen'],
        ['Which sentence is WRONG?', 'Wirf den Ball bitte du!', 'Wirf bitte den Ball!', 'Bitte wirf den Ball!'], O('Spring bitte hoch!', 'Please jump high!'), T('___ den Ball! (werfen)', 'Wirf', 'Throw the ball!')] },

    /* level 2 */
    { id: 'ein', level: 2, emoji: '🆕', title: 'ein / eine and der / die / das',
      intro: 'Use "ein" or "eine" (a / an) when something is new. Use "der", "die" or "das" (the) when both of you already know which one.',
      table: { head: [M('der word'), F('die word'), N('das word')], rows: [['new (a)', 'ein Ball', 'eine Katze', 'ein Haus'], ['known (the)', 'der Ball', 'die Katze', 'das Haus']] },
      rule: 'First mention: Das ist ein Ball. Next mention: Der Ball ist rot. "eine" is for die words, "ein" for der and das words.',
      trap: 'After "haben" or "sehen", "ein" becomes "einen" for der words: Ich habe einen Ball. Just copy those examples for now.',
      examples: [['Das ist ein Ball. Der Ball ist rot.', 'That is a ball. The ball is red.'], ['Das ist eine Katze. Die Katze ist klein.', 'That is a cat. The cat is small.'], ['Das ist ein Haus.', 'That is a house.']],
      quiz: [['Das ist ein Ball. ___ Ball ist rot.', 'Der', 'Die', 'Das'], ['Das ist eine Katze. ___ Katze ist klein.', 'Die', 'Der', 'Das'], ['Das ist ___ Schule.', 'eine', 'ein', 'einen'],
        ['Which sentence is WRONG?', 'Das ist ein Schule.', 'Das ist eine Schule.', 'Das ist ein Haus.'], T('Das ist ___ Haus. (a)', 'ein', 'That is a house.'), O('Das ist eine Katze.', 'That is a cat.')] },

    { id: 'kein', level: 2, emoji: '🚫', title: 'nicht and kein',
      intro: 'German has two ways to say "no" inside a sentence. "kein / keine" goes with a noun ("no, not a"). "nicht" goes with verbs and describing words ("not").',
      table: { head: ['Use', 'German', 'Means'], rows: [['kein + das word', 'Ich habe kein Buch.', 'I have no book.'], ['keine + die word', 'Ich habe keine Schwester.', 'I have no sister.'], ['nicht + describing word', 'Ich bin nicht müde.', 'I am not tired.'], ['nicht + verb', 'Ich spiele nicht.', 'I am not playing.']] },
      rule: '"kein" is simply "ein" with a k in front: ein → kein, eine → keine. Use it where English says "not a" or "no".',
      trap: 'Never say "nicht ein". Say "kein". With der words after "haben", it is "keinen": Ich habe keinen Bruder.',
      examples: [['Ich habe kein Buch.', 'I have no book.'], ['Ich habe keine Schwester.', 'I have no sister.'], ['Ich bin nicht müde.', 'I am not tired.'], ['Ich habe keinen Hunger.', 'I am not hungry.']],
      quiz: [['Ich habe ___ Schwester.', 'keine', 'kein', 'nicht'], ['Ich habe ___ Buch.', 'kein', 'keine', 'nicht'], ['Ich bin ___ müde.', 'nicht', 'kein', 'keine'],
        ['Which sentence is WRONG?', 'Ich habe nicht Hunger.', 'Ich habe keinen Hunger.', 'Ich bin nicht hungrig.'], T('Ich habe ___ Katze. (no)', 'keine', 'I have no cat.'), O('Ich bin nicht müde.', 'I am not tired.')] },

    /* level 3 */
    { id: 'verben', level: 3, emoji: '🔧', title: 'Verb endings',
      intro: 'A German verb changes its ending for each person. Take the verb (spielen), remove -en to get the stem (spiel), and add the ending for the person.',
      table: { head: ['Who', 'Ending', 'spielen', 'Means'], rows: [['ich', '-e', 'spiele', 'I play'], ['du', '-st', 'spielst', 'you play'], ['er / sie / es', '-t', 'spielt', 'he / she / it plays'], ['wir', '-en', 'spielen', 'we play'], ['ihr', '-t', 'spielt', 'you (all) play'], ['sie / Sie', '-en', 'spielen', 'they / you (polite) play']] },
      rule: 'The same endings work for hundreds of verbs: hören (to listen), lachen (to laugh), machen (to do), lernen (to learn).',
      trap: 'A few very common verbs also change their vowel, like essen → du isst, er isst, and schlafen → du schläfst, er schläft. Learn them as you meet them.',
      examples: [['Ich höre Musik.', 'I listen to music.'], ['Du lernst Deutsch.', 'You learn German.'], ['Er lacht gern.', 'He likes laughing.'], ['Wir spielen draußen.', 'We play outside.']],
      quiz: [['Du ___ Basketball. (spielen)', 'spielst', 'spiele', 'spielt'], ['Wir ___ Fußball. (spielen)', 'spielen', 'spielt', 'spielst'], ['Er ___ gern. (lachen)', 'lacht', 'lachst', 'lache'], ['Ihr ___ gut. (spielen)', 'spielt', 'spielst', 'spielen'],
        T('Ich ___ Musik. (hören)', 'höre', 'I listen to music.'), O('Sie spielt gern Basketball.', 'She likes playing basketball.'), ['Which sentence is WRONG?', 'Er spielst Fußball.', 'Er spielt Fußball.', 'Du spielst Fußball.']] },

    { id: 'jaNein', level: 3, emoji: '🙋', title: 'Yes or no questions',
      intro: 'For a question with the answer "ja" or "nein", put the verb at the very front. There is no "do" in German.',
      table: { head: ['Statement', 'Question'], rows: [['Du spielst Basketball.', 'Spielst du Basketball?'], ['Er hat einen Ball.', 'Hat er einen Ball?'], ['Du bist müde.', 'Bist du müde?'], ['Sie möchte ein Eis.', 'Möchte sie ein Eis?']] },
      rule: 'Swap the verb and the person: du spielst → spielst du? Answer: Ja, ich spiele. or Nein, ich spiele nicht.',
      trap: 'Do not translate "Do you play?" word for word. German just says "Play you?": Spielst du?',
      examples: [['Spielst du Basketball?', 'Do you play basketball?'], ['Bist du müde?', 'Are you tired?'], ['Hat er einen Ball?', 'Does he have a ball?'], ['Ja, ich bin müde.', 'Yes, I am tired.']],
      quiz: [['___ du müde?', 'Bist', 'Bin', 'Ist'], ['___ er einen Ball?', 'Hat', 'Hast', 'Habe'], ['___ sie Pizza? (möchten)', 'Möchte', 'Möchtest', 'Möchten'], ['"Bist du müde?" – "Ja, ich ___ müde."', 'bin', 'bist', 'ist'],
        O('Spielst du gern Basketball?', 'Do you like playing basketball?'), T('___ du müde? (sein)', 'Bist', 'Are you tired?')] },

    { id: 'trennbar', level: 3, emoji: '🧲', title: 'Verbs that split',
      intro: 'Some verbs have a little word in front (auf-, an-, mit-, ein-). In a statement the little word jumps to the very end of the sentence.',
      table: { head: ['Verb', 'Sentence', 'Means'], rows: [['aufstehen', 'Ich stehe um sieben Uhr auf.', 'I get up at seven.'], ['mitkommen', 'Kommst du mit?', 'Are you coming along?'], ['einkaufen', 'Wir kaufen heute ein.', 'We shop today.'], ['anziehen', 'Ich ziehe mein Trikot an.', 'I put on my jersey.'], ['anrufen', 'Ich rufe Oma an.', 'I call grandma.']] },
      rule: 'The main part stays in place 2, the little word goes to the end: stehe … auf, kaufen … ein.',
      trap: 'After "möchte" or "kann" the verb stays in one piece: Ich möchte früh aufstehen.',
      examples: [['Ich stehe früh auf.', 'I get up early.'], ['Kommst du mit?', 'Are you coming along?'], ['Wir kaufen ein.', 'We go shopping.'], ['Ich ziehe mein Trikot an.', 'I put on my jersey.']],
      quiz: [['Ich stehe um sieben Uhr ___.', 'auf', 'an', 'mit'], ['Wir kaufen heute ___.', 'ein', 'auf', 'an'], ['Ich ziehe mein Trikot ___.', 'an', 'auf', 'mit'], ['Which sentence is right?', 'Ich stehe früh auf.', 'Ich aufstehe früh.', 'Ich stehe auf früh.'],
        O('Kommst du mit?', 'Are you coming along?'), T('Ich rufe Oma ___. (anrufen)', 'an', 'I call grandma.')] },

    /* level 4 */
    { id: 'war', level: 4, emoji: '📅', title: 'war and hatte',
      intro: 'For "was" and "had", Germans use a short past form of sein and haben. It is the easiest past tense, and people use it all the time.',
      table: { head: ['Who', 'sein (was / were)', 'haben (had)'], rows: [['ich', 'war', 'hatte'], ['du', 'warst', 'hattest'], ['er / sie / es', 'war', 'hatte'], ['wir', 'waren', 'hatten'], ['ihr', 'wart', 'hattet'], ['sie / Sie', 'waren', 'hatten']] },
      rule: 'Use it for "was / were" and "had": Gestern war ich müde. Ich hatte Hunger.',
      trap: 'For other verbs, people usually use haben + past word (ich habe gespielt), like in the "past" lesson. Only sein and haben use this short form in speech.',
      examples: [['Gestern war ich müde.', 'Yesterday I was tired.'], ['Du warst in der Halle.', 'You were in the hall.'], ['Wir hatten Hunger.', 'We were hungry.'], ['Er hatte einen Ball.', 'He had a ball.']],
      quiz: [['Gestern ___ ich müde.', 'war', 'bin', 'habe'], ['Du ___ gestern in der Halle.', 'warst', 'war', 'waren'], ['Wir ___ Hunger.', 'hatten', 'hatte', 'hattest'], ['Gestern ___ er Durst.', 'hatte', 'hat', 'hattest'],
        T('Gestern ___ wir im Park. (sein)', 'waren', 'Yesterday we were in the park.'), O('Gestern war ich müde.', 'Yesterday I was tired.'), ['Which sentence is WRONG?', 'Ich warst müde.', 'Du warst müde.', 'Ich war müde.']] },

    { id: 'modal', level: 4, emoji: '💪', title: 'can, must, want',
      intro: 'Three helper verbs tell what you can, must or want to do. The second verb goes to the very end and stays unchanged.',
      table: { head: ['Who', 'können (can)', 'müssen (must)', 'wollen (want)'], rows: [['ich', 'kann', 'muss', 'will'], ['du', 'kannst', 'musst', 'willst'], ['er / sie / es', 'kann', 'muss', 'will'], ['wir', 'können', 'müssen', 'wollen']] },
      rule: 'Helper verb in place 2, the other verb at the end: Ich kann gut schwimmen. Wir müssen trainieren.',
      trap: 'ich and er have no ending: ich kann, er kann (not "kannt"). "wollen" is stronger than "möchte" (I want vs I would like).',
      examples: [['Ich kann gut schwimmen.', 'I can swim well.'], ['Du musst lernen.', 'You must learn.'], ['Er will gewinnen.', 'He wants to win.'], ['Wir wollen spielen.', 'We want to play.']],
      quiz: [['Ich ___ schwimmen.', 'kann', 'kannst', 'können'], ['Du ___ jetzt lernen.', 'musst', 'muss', 'müssen'], ['Er ___ Basketball spielen.', 'will', 'willst', 'wollen'], ['Wir ___ gewinnen.', 'wollen', 'will', 'wollt'],
        O('Ich kann gut Basketball spielen.', 'I can play basketball well.'), T('Du ___ Hausaufgaben machen. (müssen)', 'musst', 'You must do homework.'), ['Which sentence is WRONG?', 'Ich kann schwimmt.', 'Ich kann schwimmen.', 'Er kann schwimmen.']] },

    { id: 'steigerung', level: 4, emoji: '📈', title: 'Bigger, faster, best',
      intro: 'To compare, add -er to the describing word (schnell → schneller). To say "the most", use "am" and add -sten (am schnellsten). "than" is "als".',
      table: { head: ['Word', 'More (-er)', 'The most (am …-sten)'], rows: [['schnell (fast)', 'schneller', 'am schnellsten'], ['stark (strong)', 'stärker', 'am stärksten'], ['groß (big, tall)', 'größer', 'am größten'], ['gut (good)', 'besser', 'am besten']] },
      rule: 'Short words often get two dots: stark → stärker, groß → größer. For "than" always use "als": Max ist schneller als Tim.',
      trap: 'Three words are irregular: gut – besser – am besten, viel – mehr – am meisten, gern – lieber – am liebsten.',
      examples: [['Max ist schneller als Tim.', 'Max is faster than Tim.'], ['Mein Bruder ist größer als ich.', 'My brother is taller than me.'], ['Das Spiel ist am besten.', 'The game is the best.']],
      quiz: [['Max ist ___ als Tim. (schnell)', 'schneller', 'schnellste', 'schnell'], ['Tim ist ___ als Max. (groß)', 'größer', 'großer', 'größe'], ['Er ist am ___. (stark)', 'stärksten', 'stärker', 'stark'], ['Das Spiel ist ___ als das Training. (gut)', 'besser', 'guter', 'gutter'],
        O('Mein Bruder ist größer als ich.', 'My brother is taller than me.'), T('Anna ist ___ als Tom. (stark)', 'stärker', 'Anna is stronger than Tom.'), ['Which sentence is WRONG?', 'Er ist schneller wie ich.', 'Er ist schneller als ich.', 'Sie ist größer als er.']] },

    /* level 5 */
    { id: 'konj', level: 5, emoji: '🔗', title: 'und, aber, oder, denn',
      intro: 'These four little words join two sentences. After them the next sentence stays completely normal: person first, verb second.',
      table: { head: ['Word', 'Means', 'Example'], rows: [['und', 'and', 'Ich spiele und er schläft.'], ['aber', 'but', 'Ich bin müde, aber ich spiele.'], ['oder', 'or', 'Spielst du oder lernst du?'], ['denn', 'because', 'Ich bin froh, denn wir haben gewonnen.']] },
      rule: 'After und / aber / oder / denn the word order does not change. The verb stays in place 2 of the new sentence.',
      trap: '"denn" and "weil" both mean "because", but after "denn" the verb stays second (denn wir haben gewonnen), while after "weil" it goes to the end (weil wir gewonnen haben).',
      examples: [['Ich bin müde, aber ich spiele weiter.', 'I am tired, but I keep playing.'], ['Spielst du Basketball oder Fußball?', 'Do you play basketball or soccer?'], ['Ich bleibe zu Hause, denn es regnet.', 'I stay at home because it rains.']],
      quiz: [['Ich bin müde, ___ ich spiele noch.', 'aber', 'denn', 'oder'], ['Ich bleibe zu Hause, ___ es regnet.', 'denn', 'aber', 'oder'], ['Spielst du Basketball ___ Fußball?', 'oder', 'aber', 'denn'], ['Which sentence is right?', 'Ich lache, denn es ist lustig.', 'Ich lache, denn es lustig ist.', 'Ich lache, denn ist es lustig.'],
        O('Ich bin müde, aber ich spiele weiter.', 'I am tired, but I keep playing.'), T('Ich esse Pizza, ___ ich Hunger habe. (use denn)', 'denn', 'I eat pizza because I am hungry.')] },

    { id: 'reflexiv', level: 5, emoji: '🪞', title: 'Mirror verbs: sich freuen',
      intro: 'Some German verbs need a little "mirror word" because the action is about yourself: sich freuen (to be happy / to look forward), sich treffen (to meet), sich waschen (to wash). English often leaves it out.',
      table: { head: ['Who', 'Mirror word', 'Example'], rows: [['ich', 'mich', 'Ich freue mich.'], ['du', 'dich', 'Du freust dich.'], ['er / sie / es', 'sich', 'Er freut sich.'], ['wir', 'uns', 'Wir freuen uns.'], ['ihr', 'euch', 'Ihr freut euch.'], ['sie / Sie', 'sich', 'Sie freuen sich.']] },
      rule: 'The mirror word matches the person: ich → mich, du → dich, wir → uns. For he, she, it and they it is always "sich".',
      trap: '"sich freuen auf" means to look forward to something coming: Ich freue mich auf das Spiel.',
      examples: [['Ich freue mich auf das Spiel.', 'I am looking forward to the game.'], ['Wir treffen uns um drei Uhr.', 'We meet at three o\'clock.'], ['Er wäscht sich die Hände.', 'He washes his hands.']],
      quiz: [['Ich freue ___ auf das Spiel.', 'mich', 'dich', 'sich'], ['Du freust ___ auch.', 'dich', 'mich', 'sich'], ['Wir treffen ___ um drei.', 'uns', 'euch', 'sich'], ['Er wäscht ___ die Hände.', 'sich', 'mich', 'uns'],
        T('Sie freut ___ auf die Ferien.', 'sich', 'She is looking forward to the holidays.'), O('Wir freuen uns auf das Wochenende.', 'We are looking forward to the weekend.')] },

    { id: 'adjektive', level: 5, emoji: '🎨', title: 'Describing words before a noun',
      intro: 'After "sein" a describing word stays as it is: Der Ball ist rot. But right before a noun it gets an ending, and the ending depends on the gender again.',
      table: { head: [M('der word'), F('die word'), N('das word')], rows: [['a', 'ein roter Ball', 'eine rote Mütze', 'ein rotes Trikot'], ['the', 'der rote Ball', 'die rote Mütze', 'das rote Trikot']] },
      rule: 'After "ein": -er for der words, -e for die words, -es for das words. After der / die / das: always -e. Think of the endings as a tiny copy of der, die, das.',
      trap: 'These endings are for the "this is …" sentences. They change again in other places, for example after "haben": Ich habe einen roten Ball. Copy those examples for now.',
      examples: [['Das ist ein roter Ball.', 'That is a red ball.'], ['Das ist eine rote Mütze.', 'That is a red cap.'], ['Das ist ein blaues Trikot.', 'That is a blue jersey.'], ['Der Ball ist rot.', 'The ball is red.']],
      quiz: [['Das ist ein ___ Ball. (rot)', 'roter', 'rote', 'rotes'], ['Das ist eine ___ Mütze. (rot)', 'rote', 'roter', 'rotes'], ['Das ist ein ___ Trikot. (blau)', 'blaues', 'blauer', 'blaue'], ['Der Ball ist ___.', 'rot', 'roter', 'rotes'],
        ['Das ist der ___ Ball. (rot)', 'rote', 'roter', 'rotes'], T('Das ist eine ___ Katze. (klein)', 'kleine', 'That is a small cat.'), O('Das ist ein großer Korb.', 'That is a big basket.')] }
  );

  /* keep the lessons in level order (new ones go after the old ones of the same level) */
  G.sort((a, b) => a.level - b.level);
})(window.KL);
