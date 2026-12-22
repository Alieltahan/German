/* Grammar for Level 2 (stages 6-8). Item formats are described in grammar2.js. */
(function (KL) {
  const O = (de, en) => ({ type: 'order', de, en });
  const T = (prompt, answer, en) => ({ type: 'type', prompt, answer, en });
  const M = (t) => ({ t, c: 'm' });
  const F = (t) => ({ t, c: 'f' });
  const N = (t) => ({ t, c: 'n' });

  KL.data.grammar.push(
    { id: 'akk', level: 6, emoji: '🎯', title: 'den, einen, meinen',
      intro: 'When something is had, thrown or seen, it is the target of the action. Then "der" becomes "den", and "ein" becomes "einen". Good news: die words and das words do not change at all.',
      table: { head: [M('der word'), F('die word'), N('das word')], rows: [['doer', 'der Ball', 'die Katze', 'das Haus'], ['target', 'den Ball', 'die Katze', 'das Haus'], ['a (target)', 'einen Ball', 'eine Katze', 'ein Haus'], ['my (target)', 'meinen Ball', 'meine Katze', 'mein Haus']] },
      rule: 'Only der words change: der → den, ein → einen, mein → meinen, kein → keinen.',
      trap: 'Only the target changes, never the doer: Der Junge wirft den Ball. The boy does it, so he stays "der". The ball gets thrown, so it becomes "den".',
      examples: [['Der Junge wirft den Ball.', 'The boy throws the ball.'], ['Ich habe einen Hund.', 'I have a dog.'], ['Ich sehe die Katze.', 'I see the cat.'], ['Ich mag meinen Trainer.', 'I like my coach.']],
      quiz: [['Der Junge wirft ___ Ball.', 'den', 'der', 'das'], ['Wir haben ___ Hund. (a)', 'einen', 'ein', 'eine'], ['Ich sehe ___ Katze.', 'die', 'den', 'das'], ['Ich mag ___ Trainer. (my)', 'meinen', 'mein', 'meine'],
        T('Er fängt ___ Ball. (the)', 'den', 'He catches the ball.'), T('Sie hat ___ Bruder. (a)', 'einen', 'She has a brother.'), O('Ich sehe den Hund.', 'I see the dog.'),
        ['Which sentence is WRONG?', 'Ich habe ein Hund.', 'Ich habe einen Hund.', 'Ich habe eine Katze.']] },

    { id: 'duerfen', level: 6, emoji: '🙏', title: 'May I? You should…',
      intro: 'Two more helper verbs: "dürfen" says what is allowed (may), and "sollen" says what someone wants you to do (should). The second verb goes to the end, just like with "können".',
      table: { head: ['Who', 'dürfen (may)', 'sollen (should)'], rows: [['ich', 'darf', 'soll'], ['du', 'darfst', 'sollst'], ['er / sie / es', 'darf', 'soll'], ['wir', 'dürfen', 'sollen'], ['ihr', 'dürft', 'sollt'], ['sie / Sie', 'dürfen', 'sollen']] },
      rule: 'Ask for permission with "Darf ich …?" at the front: Darf ich mitspielen?',
      trap: '"Du darfst nicht" means "you must not", it is forbidden. It does not mean "you do not have to".',
      examples: [['Darf ich mitspielen?', 'May I join in?'], ['Du darfst jetzt spielen.', 'You may play now.'], ['Du sollst früh schlafen.', 'You should sleep early.'], ['Hier darf man nicht rennen.', 'You must not run here.']],
      quiz: [['___ ich mitspielen?', 'Darf', 'Darfst', 'Dürfen'], ['Du ___ früh schlafen. (should)', 'sollst', 'soll', 'sollt'], ['Wir ___ hier nicht rennen. (may)', 'dürfen', 'darf', 'darfst'], ['Er ___ Hausaufgaben machen. (should)', 'soll', 'sollst', 'sollen'],
        T('Du ___ jetzt spielen. (dürfen)', 'darfst', 'You may play now.'), O('Darf ich ein Eis essen?', 'May I eat an ice cream?'),
        ['Which sentence is WRONG?', 'Ich darf spielt.', 'Ich darf spielen.', 'Du darfst spielen.']] },

    { id: 'dativ', level: 7, emoji: '🚌', title: 'mit dem Bus, in der Halle',
      intro: 'After little words like "mit" (with), and after "in" or "an" when you say WHERE something is, the gender words change: "der" and "das" become "dem", and "die" becomes "der".',
      table: { head: [M('der word'), F('die word'), N('das word')], rows: [['the', 'der Bus', 'die Halle', 'das Haus'], ['with the', 'mit dem Bus', 'mit der Katze', 'mit dem Auto'], ['in the', 'im Korb', 'in der Halle', 'im Haus']] },
      rule: 'mit + der/das word → dem. mit + die word → der. Short forms: in dem = im, an dem = am, zu dem = zum.',
      trap: '"in" has two jobs. Where you are: Ich bin in der Halle. Where you go to: Ich gehe in die Halle. For now, copy the examples.',
      examples: [['Ich fahre mit dem Bus.', 'I go by bus.'], ['Ich spiele mit der Katze.', 'I play with the cat.'], ['Der Ball ist im Korb.', 'The ball is in the basket.'], ['Wir sind in der Halle.', 'We are in the hall.']],
      quiz: [['Ich fahre mit ___ Bus.', 'dem', 'den', 'der'], ['Ich spiele mit ___ Katze.', 'der', 'dem', 'die'], ['Der Ball ist ___ Korb. (in the)', 'im', 'in', 'ins'], ['Wir sind in ___ Halle. (where?)', 'der', 'dem', 'den'],
        T('Oma fährt mit ___ Zug. (der Zug)', 'dem', 'Grandma goes by train.'), T('Wir spielen ___ Park. (in the)', 'im', 'We play in the park.'), O('Ich spiele mit dem Ball.', 'I play with the ball.'),
        ['Which sentence is WRONG?', 'Ich fahre mit der Bus.', 'Ich fahre mit dem Bus.', 'Ich fahre mit der Straßenbahn.']] },

    { id: 'dass', level: 8, emoji: '💭', title: 'dass, wenn, ob',
      intro: 'You know "weil": it sends the verb to the end. Three more words do exactly the same: "dass" (that), "wenn" (if, when) and "ob" (whether).',
      table: { head: ['Word', 'Means', 'Example'], rows: [['dass', 'that', 'Ich denke, dass Basketball Spaß macht.'], ['wenn', 'if, when', 'Ich bleibe zu Hause, wenn es regnet.'], ['ob', 'whether', 'Ich weiß nicht, ob er kommt.']] },
      rule: 'After dass, wenn and ob the verb goes to the very end. There is always a comma between the two parts.',
      trap: 'If the "wenn" part comes first, the next part starts with its verb: Wenn es regnet, bleibe ich zu Hause. Also: "dass" (that) has two s, "das" (the) has one.',
      examples: [['Ich denke, dass Basketball Spaß macht.', 'I think that basketball is fun.'], ['Ich weiß, dass du müde bist.', 'I know that you are tired.'], ['Wenn es regnet, bleibe ich zu Hause.', 'If it rains, I stay at home.'], ['Ich weiß nicht, ob er kommt.', 'I do not know whether he is coming.']],
      quiz: [['Ich denke, ___ du recht hast.', 'dass', 'das', 'ob'], ['___ es regnet, bleibe ich zu Hause. (if)', 'Wenn', 'Dass', 'Ob'], ['Ich weiß nicht, ___ er kommt. (whether)', 'ob', 'dass', 'das'],
        ['Which sentence is right?', 'Ich weiß, dass du müde bist.', 'Ich weiß, dass du bist müde.', 'Ich weiß, dass bist du müde.'],
        T('Ich glaube, ___ er heute kommt. (that)', 'dass', 'I believe that he is coming today.'), O('Ich denke, dass das Spiel super ist.', 'I think that the game is great.'),
        ['Which sentence is WRONG?', 'Wenn es regnet, ich bleibe zu Hause.', 'Wenn es regnet, bleibe ich zu Hause.', 'Ich bleibe zu Hause, wenn es regnet.']] },

    { id: 'dein', level: 6, emoji: '👕', title: 'dein, sein, ihr, unser',
      intro: 'You know "mein" (my). The words for your, his, her and our work in exactly the same way: add -e when the thing is a die word.',
      table: { head: [M('der word'), F('die word'), N('das word')], rows: [['your', 'dein Ball', 'deine Katze', 'dein Haus'], ['his', 'sein Ball', 'seine Katze', 'sein Haus'], ['her', 'ihr Ball', 'ihre Katze', 'ihr Haus'], ['our', 'unser Ball', 'unsere Katze', 'unser Haus']] },
      rule: 'Two steps. First: who owns it? (his = sein, her = ihr). Then: is the thing a die word? If yes, add -e.',
      trap: 'Look at the thing, not the owner, for the -e. Tim is a boy, but his cat is a die word: Das ist seine Katze.',
      examples: [['Ist das dein Ball?', 'Is that your ball?'], ['Das ist sein Vater.', 'That is his father.'], ['Das ist ihre Mutter.', 'That is her mother.'], ['Unser Team ist super!', 'Our team is great!']],
      quiz: [['Tim hat einen Hund. Das ist ___ Hund.', 'sein', 'seine', 'ihr'], ['Anna hat eine Katze. Das ist ___ Katze.', 'ihre', 'ihr', 'seine'], ['Wie heißt ___ Schwester? (your)', 'deine', 'dein', 'deiner'],
        T('Das ist ___ Team. (our)', 'unser', 'That is our team.'), T('Ist das ___ Ball? (your)', 'dein', 'Is that your ball?'), O('Das ist unsere Schule.', 'That is our school.'),
        ['Which sentence is WRONG?', 'Das ist sein Mutter.', 'Das ist seine Mutter.', 'Das ist ihr Vater.']] },

    { id: 'pron', level: 7, emoji: '🫵', title: 'mich or mir? dich or dir?',
      intro: 'English has one word: me. German has two. "mich" is for the target (you see me). "mir" is for the person who gets help, thanks or a present (you help me).',
      table: { head: ['Who', 'Target (sehen, fragen)', 'Gets something (helfen, geben, danken)'], rows: [['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er', 'ihn', 'ihm'], ['sie (she)', 'sie', 'ihr'], ['wir', 'uns', 'uns'], ['sie (they)', 'sie', 'ihnen']] },
      rule: 'Learn it with the verb: Ich sehe dich. Ich frage dich. But: Ich helfe dir. Ich danke dir. Ich gebe dir den Ball.',
      trap: 'You already use "dir" every day: Wie geht es dir? That is why the answer can be: Mir geht es gut.',
      examples: [['Ich sehe dich.', 'I see you.'], ['Kannst du mir helfen?', 'Can you help me?'], ['Ich danke dir.', 'I thank you.'], ['Ich frage ihn.', 'I ask him.']],
      quiz: [['Kannst du ___ helfen? (me)', 'mir', 'mich', 'ich'], ['Ich sehe ___. (you)', 'dich', 'dir', 'du'], ['Wo ist Tim? Ich sehe ___ nicht.', 'ihn', 'ihm', 'er'], ['Ich danke ___. (you)', 'dir', 'dich', 'du'],
        T('Der Trainer hilft ___. (us)', 'uns', 'The coach helps us.'), T('Wie geht es ___? (you)', 'dir', 'How are you?'), O('Ich gebe dir den Ball.', 'I give you the ball.'),
        ['Which sentence is WRONG?', 'Ich helfe dich.', 'Ich helfe dir.', 'Ich frage dich.']] },

    { id: 'indirekt', level: 8, emoji: '🕵️', title: 'Weißt du, wo …?',
      intro: 'You can hide a question inside another one: "Do you know where the ball is?" In German the hidden part behaves like a "dass" part: its verb goes to the end.',
      table: { head: ['Question', 'Hidden question'], rows: [['Wo ist der Ball?', 'Weißt du, wo der Ball ist?'], ['Wann kommt er?', 'Weißt du, wann er kommt?'], ['Wie heißt sie?', 'Weißt du, wie sie heißt?']] },
      rule: 'Start with "Weißt du," or "Ich weiß nicht,". Then the question word, and the verb at the very end.',
      trap: 'A normal question keeps the verb in second place: Wo ist der Ball? Only the hidden one sends it to the end.',
      examples: [['Weißt du, wo der Ball ist?', 'Do you know where the ball is?'], ['Ich weiß nicht, wann er kommt.', 'I do not know when he is coming.'], ['Weißt du, wie sie heißt?', 'Do you know what she is called?']],
      quiz: [['Which sentence is right?', 'Weißt du, wo der Ball ist?', 'Weißt du, wo ist der Ball?', 'Weißt du, der Ball wo ist?'], ['Ich weiß nicht, ___ Max wohnt. (where)', 'wo', 'wer', 'wann'], ['Weißt du, ___ das Spiel beginnt? (when)', 'wann', 'wo', 'wer'],
        T('Weißt du, ___ er heißt? (how)', 'wie', 'Do you know what he is called?'), O('Weißt du, wo das Training ist?', 'Do you know where the practice is?'),
        ['Which sentence is WRONG?', 'Weißt du, wann kommt er?', 'Weißt du, wann er kommt?', 'Wann kommt er?']] }
  );
})(window.KL);
