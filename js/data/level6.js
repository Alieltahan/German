/* Stage 6: Level 2 begins. School life, shopping, daily routine and two short articles. */
(function (KL) {
  const { W, D } = KL.data;

  KL.data.addLevel(
{n:6,course:2,name:'Jugendliga',en:'Youth League',emoji:'🧢',desc:'School subjects, the bakery, my day, birthdays, 2 articles',packs:[
 {id:'sch2',title:'Schulfächer',sub:'Subjects and school things',emoji:'🎒',
  w:[
   ['Mathe','maths','➗','MAH-teh','"th" is just a "t".'],
   ['Kunst','art','🎨','koonst','"u" like in "put".'],
   ['Musik','music','🎵','moo-ZEEK','The stress is on the second part.'],
   ['der Stundenplan','the timetable','🗓️','dair SHTOON-den-plahn','"st" at the start of a part = "sht".'],
   ['die Hausaufgaben','the homework','📝','dee HOWS-owf-gah-ben','"au" = "ow". It is always plural in German.'],
   ['die Pause','the break','🥪','dee POW-zeh','"au" = "ow"; "s" between vowels = "z".']].map(W),
  dialogs:[
   D('After school 🎒',[['🧑‍🏫','Was ist dein Lieblingsfach?','What is your favourite subject?']],'Mein Lieblingsfach ist Sport.','My favourite subject is PE.',['Ich habe einen Bruder.','Gute Nacht!'])]},
 {id:'baeck',title:'Beim Bäcker',sub:'Buying bread and rolls',emoji:'🥖',
  w:[
   ['ein Brötchen','a bread roll','🥖','ine BRÖT-khen','"ö" like the "i" in "bird"; "ch" is soft.'],
   ['Ich hätte gern ein Brötchen.','I would like a roll.','🥐','ikh HET-teh gairn ine BRÖT-khen','"ä" = short "e". A polite way to order.'],
   ['Was kosten die Brezeln?','How much are the pretzels?','🥨','vahs KOS-ten dee BRAY-tseln','"w" = "v"; "z" = "ts".'],
   ['Das macht zwei Euro.','That comes to two euros.','🪙','dahs makht tsvy OY-ro','"zw" = "tsv"; "eu" = "oy".'],
   ['Sonst noch etwas?','Anything else?','🛍️','zonst nokh ET-vahs','"s" at the start = "z".'],
   ['Nein, danke. Das ist alles.','No, thank you. That is all.','✅','nine DAHN-keh dahs ist AH-les','"ei" = "eye".']].map(W),
  dialogs:[
   D('At the bakery 🥖',[['🧑‍🍳','Guten Tag! Was möchten Sie?','Hello! What would you like?']],'Ich hätte gern zwei Brötchen, bitte.','I would like two rolls, please.',['Ich heiße Max.','Es regnet heute.'])]},
 {id:'tag2',title:'Mein Tag',sub:'Telling about a normal day',emoji:'🌤️',
  w:[
   ['Ich frühstücke um halb acht.','I have breakfast at half past seven.','🥣','ikh FRÜ-shtü-keh oom hahlp ahkht','"ü": say "ee" with round lips. "halb acht" means half way to eight.'],
   ['Ich fahre mit dem Bus zur Schule.','I go to school by bus.','🚌','ikh FAH-reh mit daym booss tsoor SHOO-leh','"zur" = "tsoor".'],
   ['Nach der Schule mache ich Hausaufgaben.','After school I do homework.','📚','nahkh dair SHOO-leh MAH-kheh ikh HOWS-owf-gah-ben','"ch" in "nach" is the throat sound.'],
   ['Am Nachmittag habe ich Training.','In the afternoon I have practice.','🏀','ahm NAHKH-mit-tahk HAH-beh ikh TRAY-ning','"tr" is strong.'],
   ['Um acht Uhr gehe ich ins Bett.','At eight o\'clock I go to bed.','🛏️','oom ahkht oor GAY-eh ikh ins bet','"ge" = "gay".'],
   ['Am Wochenende schlafe ich lange.','At the weekend I sleep late.','😴','ahm VOKH-en-en-deh SHLAH-feh ikh LAHNG-eh','"sch" = "sh".']].map(W),
  dialogs:[
   D('Your day 🌤️',[['🧒','Wann stehst du auf?','When do you get up?']],'Ich stehe um sieben Uhr auf.','I get up at seven.',['Ich bin sieben Jahre alt.','Ich habe Hunger.'])]},
 {id:'feier',title:'Geburtstag feiern',sub:'Parties and presents',emoji:'🎂',
  w:[
   ['Ich habe heute Geburtstag.','Today is my birthday.','🎂','ikh HAH-beh HOY-teh geh-BOORTS-tahk','"eu" = "oy"; "g" at the end = "k".'],
   ['Herzlichen Glückwunsch!','Congratulations!','🎉','HERTS-likh-en GLÜK-voonsh','"z" = "ts"; "w" = "v".'],
   ['das Geschenk','the present','🎁','dahs geh-SHENK','"sch" = "sh".'],
   ['Ich lade dich ein.','I am inviting you.','✉️','ikh LAH-deh dikh ine','"einladen" splits: the "ein" goes to the end.'],
   ['Wir feiern am Samstag.','We are celebrating on Saturday.','🎈','veer FY-ern ahm ZAHMS-tahk','"ei" = "eye"; "s" at the start = "z".'],
   ['Vielen Dank für das Geschenk!','Thank you very much for the present!','🙏','FEE-len dahnk für dahs geh-SHENK','"v" in "vielen" = "f".']].map(W),
  dialogs:[
   D('An invitation 🎈',[['🧒','Kommst du zu meiner Party?','Are you coming to my party?']],'Ja, gern! Danke für die Einladung.','Yes, gladly! Thanks for the invitation.',['Das macht zwei Euro.','Die Ampel ist rot.'])]},
 {id:'art6a',title:'Artikel: Der Schulweg',sub:'Article 1 · School in Germany',emoji:'🏫',
  story:{title:'Der Schulweg',lines:[
   ['In Deutschland gehen viele Kinder zu Fuß zur Schule.','In Germany many children walk to school.'],
   ['Andere fahren mit dem Fahrrad oder mit dem Bus.','Others ride a bike or take the bus.'],
   ['Die Schule beginnt oft um acht Uhr.','School often starts at eight o\'clock.'],
   ['Am Vormittag lernen die Kinder Mathe, Deutsch und Englisch.','In the morning the children learn maths, German and English.'],
   ['Am Nachmittag haben viele Kinder Hobbys, zum Beispiel Sport oder Musik.','In the afternoon many children have hobbies, for example sport or music.'],
   ['In den meisten Bundesländern dauert die Grundschule vier Jahre.','In most federal states primary school lasts four years.']],
   qs:[['Wie kommen viele Kinder zur Schule?','Zu Fuß','Mit dem Flugzeug','Mit dem Schiff'],
       ['Wann beginnt die Schule oft?','Um acht Uhr','Um zwölf Uhr','Um sechs Uhr'],
       ['Wie lange dauert die Grundschule in den meisten Bundesländern?','Vier Jahre','Zehn Jahre','Ein Jahr']]}},
 {id:'art6b',title:'Artikel: Basketball in Deutschland',sub:'Article 2 · Sport',emoji:'🏀',
  story:{title:'Basketball in Deutschland',lines:[
   ['Basketball ist in Deutschland sehr beliebt.','Basketball is very popular in Germany.'],
   ['Viele Kinder spielen in einem Verein.','Many children play in a club.'],
   ['Ein bekannter Verein ist Alba Berlin.','A well-known club is Alba Berlin.'],
   ['Dirk Nowitzki kommt aus Deutschland.','Dirk Nowitzki comes from Germany.'],
   ['Er hat viele Jahre in den USA gespielt.','He played in the USA for many years.'],
   ['Im Jahr 2023 wurde Deutschland Weltmeister.','In 2023 Germany became world champion.']],
   qs:[['Wo ist Basketball sehr beliebt?','In Deutschland','Nur im Weltall','Nirgends'],
       ['Wer kommt aus Deutschland?','Dirk Nowitzki','Peppa Wutz','Der Weihnachtsmann'],
       ['Was wurde Deutschland 2023?','Weltmeister','Letzter','Meister im Tennis']]}}
]}
  );
})(window.KL);
