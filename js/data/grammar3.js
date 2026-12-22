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
        ['Which sentence is WRONG?', 'Wenn es regnet, ich bleibe zu Hause.', 'Wenn es regnet, bleibe ich zu Hause.', 'Ich bleibe zu Hause, wenn es regnet.']] }
  );
})(window.KL);
