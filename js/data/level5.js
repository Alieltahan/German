(function (KL) {
  const { W, D } = KL.data;

  KL.data.addLevel(
{n:5,name:'Nationalmannschaft',en:'National Team',emoji:'🌍',desc:'Longer sentences, plans, talking about me, 2 stories',packs:[
 {id:'conn',title:'Bindewörter',sub:'and, but, because…',emoji:'🔗',
  w:[
   ['und','and','➕','oont','"d" at the end sounds like "t".'],
   ['aber','but','↔️','AH-ber','Long "a".'],
   ['weil','because','💡','vyle','"w" = "v"; "ei" = "eye".'],
   ['dann','then','➡️','dahn','Short "a".'],
   ['auch','also','🙌','owkh','"au" = "ow"; "ch" = dragon 🐉.'],
   ['oder','or','🔀','OH-der','Long "o".'],
   ['deshalb','that is why','🔗','DES-halp','"b" at the end = "p".']].map(W),
  dialogs:[
   D('Why? 🤔',[['🧑‍🏫','Magst du Basketball?','Do you like basketball?']],'Ja, weil es Spaß macht!','Yes, because it is fun!',['Nein, ich heiße Max.','Guten Abend!'])]},
 {id:'plan',title:'Pläne',sub:'Talking about the future',emoji:'🗓️',
  w:[
   ['Morgen spiele ich Basketball.','Tomorrow I play basketball.','📅','MOR-gen SHPEE-leh ikh BAHS-ket-bal','In German the verb is in second place.'],
   ['Ich werde Trainer.','I will become a coach.','🌟','ikh VER-deh TRAY-ner','"werde" = "will become".'],
   ['Am Wochenende besuche ich Oma.','At the weekend I visit grandma.','👵','ahm VOKH-en-en-deh beh-ZOO-kheh ikh OH-mah','"Wochenende" = week-end.'],
   ['Nächste Woche haben wir ein Turnier.','Next week we have a tournament.','🏆','NEKH-steh VOKH-eh HAH-ben veer ine toor-NEER','"ä" = short "e".'],
   ['Heute Abend sehen wir ein Spiel.','Tonight we watch a game.','📺','HOY-teh AH-bent ZAY-en veer ine shpeel','"eu" = "oy".'],
   ['Ich möchte nach Deutschland reisen.','I would like to travel to Germany.','✈️','ikh MÖKH-teh nahkh DOYCH-lahnt RY-zen','"eu" = "oy".']].map(W),
  dialogs:[
   D('Next weekend 🗓️',[['🧒','Was machst du am Wochenende?','What are you doing at the weekend?']],'Ich besuche meine Oma.','I am visiting my grandma.',['Ich bin sieben.','Es regnet.'])]},
 {id:'me2',title:'Das bin ich',sub:'Telling about myself',emoji:'🌟',
  w:[
   ['Ich wohne in einem Haus.','I live in a house.','🏠','ikh VOH-neh in EYE-nem hows','"w" = "v".'],
   ['Ich spreche Englisch.','I speak English.','🗣️','ikh SHPRE-kheh ENG-lish','"sp" at the start = "shp".'],
   ['Ich lerne Deutsch.','I am learning German.','📚','ikh LAIR-neh doych','"eu" = "oy".'],
   ['Mein Lieblingssport ist Basketball.','My favorite sport is basketball.','❤️','mine LEEP-lings-shport ist BAHS-ket-bal','"ie" = "ee"; "ei" in "mein" = "eye". The "b" in "Lieb-" sounds like "p".'],
   ['Mein bester Freund heißt Tom.','My best friend is called Tom.','🧑‍🤝‍🧑','mine BES-ter froynt hysst tom','"eu" = "oy".'],
   ['Ich spiele gern mit meinem Team.','I like playing with my team.','👥','ikh SHPEE-leh gairn mit MY-nem teem','"mein" = "mine".']].map(W),
  dialogs:[
   D('Getting to know you 🌍',[['🧒','Wo wohnst du?','Where do you live?']],'Ich wohne in einem Haus.','I live in a house.',['Ich bin müde.','Ich habe Hunger.']),
   D('Languages 🗣️',[['🧒','Sprichst du Deutsch?','Do you speak German?']],'Ja, ein bisschen!','Yes, a little!',['Gute Nacht!','Ich bin ein Hund.'])]},
 {id:'st5a',title:'Lesen: Max und der Ball',sub:'Story 1',emoji:'📖',
  story:{title:'Max und der Ball',lines:[
   ['Max ist sieben Jahre alt.','Max is seven years old.'],
   ['Er liebt Basketball.','He loves basketball.'],
   ['Jeden Samstag trainiert er in der Halle.','Every Saturday he trains in the hall.'],
   ['Sein Trainer heißt Tom.','His coach is called Tom.'],
   ['Heute wirft Max den Ball in den Korb.','Today Max throws the ball into the basket.'],
   ['Alle klatschen und rufen: „Super, Max!“','Everyone claps and shouts: "Great, Max!"']],
   qs:[['Wie alt ist Max?','Sieben','Zehn','Fünf'],
       ['Was liebt Max?','Basketball','Fußball','Pizza'],
       ['Wie heißt der Trainer?','Tom','Max','Ben']]}},
 {id:'st5b',title:'Lesen: Ein Tag in Berlin',sub:'Story 2',emoji:'📖',
  story:{title:'Ein Tag in Berlin',lines:[
   ['Anna wohnt in Berlin.','Anna lives in Berlin.'],
   ['Am Morgen frühstückt sie Brot mit Käse.','In the morning she has bread with cheese for breakfast.'],
   ['Dann geht sie zur Schule.','Then she goes to school.'],
   ['Nach der Schule spielt sie mit ihrer Freundin Basketball.','After school she plays basketball with her friend.'],
   ['Am Abend isst die Familie zusammen.','In the evening the family eats together.'],
   ['Dann geht Anna müde ins Bett.','Then Anna goes to bed tired.']],
   qs:[['Wo wohnt Anna?','In Berlin','In Wien','In Paris'],
       ['Was isst Anna am Morgen?','Brot mit Käse','Pizza','Eis'],
       ['Was macht Anna nach der Schule?','Sie spielt Basketball.','Sie schläft.','Sie geht schwimmen.']]}},
 {id:'travel',title:'Reisen',sub:'Trains, planes and suitcases',emoji:'✈️',
  w:[
   ['der Flughafen','airport','🛫','FLOOK-hah-fen','"g" before "h" sounds like "k".'],
   ['das Flugzeug','airplane','✈️','FLOOK-tsoyk','"z" = "ts"; "eu" = "oy".'],
   ['der Zug','train','🚆','tsook','"z" = "ts"; "g" at the end sounds like "k".'],
   ['der Bahnhof','train station','🚉','BAHN-hohf','Long "a" and long "o".'],
   ['der Koffer','suitcase','🧳','KOF-fer','Short "o" as in "dot".'],
   ['die Fahrkarte','ticket','🎫','FAR-kar-teh','Long "a" in "Fahr".'],
   ['die Ferien','holidays','🏖️','FAY-ree-en','"F" = "f"; "e" = long "ay".']].map(W),
  dialogs:[
   D('Going away ✈️',[['🧒','Wohin fährst du?','Where are you going?']],'Ich fahre nach Berlin.','I am going to Berlin.',['Ich bin müde.','Gute Nacht!']),
   D('Packing 🧳',[['🧑‍🏫','Hast du deinen Koffer?','Do you have your suitcase?']],'Ja, hier ist mein Koffer.','Yes, here is my suitcase.',['Es regnet.','Ich heiße Max.'])]},
 {id:'card',title:'Eine Karte schreiben',sub:'Words for a card or letter',emoji:'💌',
  w:[
   ['Liebe Oma,','Dear Grandma,','💌','LEE-beh OH-mah','"ie" = long "ee".'],
   ['Wie geht es dir?','How are you?','❓','vee gayt es deer','"geht" = "gayt".'],
   ['Ich vermisse dich.','I miss you.','🥺','ikh fair-MIS-seh dikh','"v" = "f" in "ver-".'],
   ['Ich habe dich lieb.','I love you. (dear)','❤️','ikh HAH-beh dikh leep','"b" at the end sounds like "p".'],
   ['Viele Grüße','Best wishes','👋','FEE-leh GRÜÜ-seh','"v" = "f"; "ü" with kiss lips 😗'],
   ['Dein Max','Yours, Max','✍️','dine maks','"ei" = "eye". Put your own name here!']].map(W),
  dialogs:[
   D('A letter 💌',[['🧒','Wie geht es dir?','How are you?']],'Mir geht es gut, danke!','I am fine, thanks!',['Ich bin sieben.','Gute Nacht!'])]},
 {id:'phone',title:'Am Telefon',sub:'Phone calls',emoji:'📞',
  w:[
   ['Hallo, hier ist Max.','Hello, this is Max.','📞','HAH-lo heer ist maks','"ie" = long "ee".'],
   ['Wer ist da?','Who is it?','❓','vair ist dah','"W" = "v".'],
   ['Kann ich bitte Tom sprechen?','Can I speak to Tom, please?','🗣️','kahn ikh BIT-teh tom SHPRE-khen','"sp" = "shp"; "ch" = the hissing cat 🐱.'],
   ['Einen Moment, bitte.','One moment, please.','⏳','EYE-nen mo-MENT BIT-teh','Stress the end of "Moment".'],
   ['Ich rufe später an.','I will call later.','🔁','ikh ROO-feh SHPAY-ter ahn','"sp" = "shp"; "ä" = long "ay".'],
   ['Auf Wiederhören!','Goodbye! (on the phone)','👋','owf VEE-der-hö-ren','"ö" = "eh" with kiss lips 😗']].map(W),
  dialogs:[
   D('Calling a friend 📞',[['🧒','Hallo, hier ist Tom.','Hello, this is Tom.']],'Hallo, Tom! Hier ist Max.','Hi Tom! This is Max.',['Auf Wiedersehen!','Ich habe Hunger.']),
   D('Asking for someone 🗣️',[['🧒','Kann ich Max sprechen?','Can I speak to Max?']],'Einen Moment, bitte.','One moment, please.',['Es regnet.','Ich bin sieben.'])]}
]}
  );
})(window.KL);
