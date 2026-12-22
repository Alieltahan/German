/* Stage 11: media, feelings, talking, learning, letters, time words. Words from the Goethe-Institut A2 word list. */
(function (KL) {
  const { W, D } = KL.data;

  KL.data.addLevel(
{n:11,course:2,name:'Weltmeister',en:'World Champion',emoji:'🌐',desc:'Media, feelings, talking and learning, time words, 2 listening stories',packs:[
 {id:'medien2',title:'Medien',sub:'Films, radio and pictures',emoji:'🎬',
  w:[
   ['das Internet','the internet','🌐','dahs IN-ter-net','Like in English.'],
   ['das Radio','the radio','📻','dahs RAH-dee-oh','Many: die Radios.'],
   ['der Film','the film','🎬','dair film','Many: die Filme.'],
   ['die Zeitung','the newspaper','📰','dee TSY-toong','"z" = "ts"; "ei" = "eye". Many: die Zeitungen.'],
   ['die Kamera','the camera','📷','dee KAH-meh-rah','Many: die Kameras.'],
   ['das Bild','the picture','🖼️','dahs bilt','"d" at the end = "t". Many: die Bilder.'],
   ['das Poster','the poster','🏀','dahs POH-ster','Many: die Poster (no change).'],
   ['die Nummer','the number','🔢','dee NOOM-mer','Many: die Nummern.']].map(W),
  dialogs:[
   D('Film night 🎬',[['👦','Wie findest du den Film?','What do you think of the film?']],'Er ist sehr spannend!','It is very exciting!',['Er ist sehr nass!','Er wohnt in Berlin.'])]},
 {id:'fuehl2',title:'Wie geht es ihm?',sub:'Feelings and character',emoji:'😌',
  w:[
   ['zufrieden','content, happy with it','😌','tsoo-FREE-den','"z" = "ts"; "ie" = "ee".'],
   ['wach','awake','👀','vakh','"w" = "v"; rough "ch". Opposite: müde.'],
   ['ruhig','calm, quiet','🧘','ROO-ikh','Soft "ch" sound at the end.'],
   ['fleißig','hard-working','🐝','FLY-sikh','"ei" = "eye"; "ß" = "ss".'],
   ['faul','lazy','🦥','fowl','"au" = "ow". Fruit can be "faul" too: rotten!'],
   ['frech','cheeky','😜','frekh','Soft "ch".'],
   ['erkältet','having a cold','🤧','air-KEL-tet','Ich bin erkältet.'],
   ['verletzt','injured','🤕','fer-LETST','"v" = "f".']].map(W),
  dialogs:[
   D('Before the match 🤕',[['🧑‍🏫','Warum spielt Tom heute nicht?','Why is Tom not playing today?']],'Er ist am Fuß verletzt.','He has injured his foot.',['Er ist ein Poster.','Er ist sehr offen.'])]},
 {id:'reden2',title:'Reden und zuhören',sub:'Talking verbs',emoji:'💬',
  w:[
   ['erzählen','to tell','📖','air-TSAY-len','"z" = "ts". Opa erzählt eine Geschichte.'],
   ['erklären','to explain','👩‍🏫','air-KLAY-ren','ich erkläre, er erklärt'],
   ['verstehen','to understand','💡','fer-SHTAY-en','Ich verstehe das nicht. (Very useful!)'],
   ['antworten','to answer','🙋','AHNT-vor-ten','ich antworte, er antwortet'],
   ['zuhören','to listen','👂','TSOO-hö-ren','It splits: Ich höre zu.'],
   ['wiederholen','to repeat','🔁','vee-der-HOH-len','Können Sie das wiederholen?'],
   ['buchstabieren','to spell','🔤','bookh-shtah-BEE-ren','der Buchstabe = the letter'],
   ['versprechen','to promise','🤝','fer-SHPREKH-en','ich verspreche, er verspricht']].map(W),
  dialogs:[
   D('In class 🔁',[['🧑‍🏫','Hast du alles verstanden?','Did you understand everything?']],'Nein, können Sie das bitte wiederholen?','No, could you repeat that, please?',['Nein, ich bin acht Uhr.','Ja, mit Marmelade.'])]},
 {id:'lernen2',title:'Lernen wie ein Profi',sub:'Learning verbs',emoji:'🧠',
  w:[
   ['wissen','to know (a fact)','🧠','VIS-sen','ich weiß, du weißt, er weiß'],
   ['üben','to practise','🏋️','Ü-ben','"ü": say "ee" with round lips. Übung macht den Meister!'],
   ['vergleichen','to compare','⚖️','fer-GLY-khen','"v" = "f"; soft "ch".'],
   ['korrigieren','to correct','✅','ko-ree-GEE-ren','Hard "g".'],
   ['wählen','to choose','🗳️','VAY-len','"w" = "v". ich wähle, er wählt'],
   ['raten','to guess','🤔','RAH-ten','ich rate, er rät. Nothing to do with rats!'],
   ['notieren','to note down','📝','noh-TEE-ren','ich notiere, er notiert'],
   ['unterschreiben','to sign','✍️','oon-ter-SHRY-ben','You write your name at the bottom.']].map(W),
  dialogs:[
   D('Guess! 🤔',[['👧','Wie alt ist mein Opa? Rate mal!','How old is my grandpa? Guess!']],'Vielleicht siebzig?','Maybe seventy?',['Vielleicht grün?','Vielleicht im Bus?'])]},
 {id:'brief2',title:'Fragen und Antworten',sub:'Letters, names and topics',emoji:'✉️',
  w:[
   ['der Brief','the letter','✉️','dair breef','"ie" = "ee". Many: die Briefe.'],
   ['der Zettel','the note (piece of paper)','🗒️','dair TSET-tel','"z" = "ts". Many: die Zettel (no change).'],
   ['das Gespräch','the conversation','💬','dahs geh-SHPREKH','Long "ä". Many: die Gespräche.'],
   ['das Thema','the topic','📌','dahs TAY-mah','"th" = "t". Many: die Themen.'],
   ['die Frage','the question','❓','dee FRAH-geh','Many: die Fragen.'],
   ['die Antwort','the answer','💡','dee AHNT-vort','"w" = "v". Many: die Antworten.'],
   ['der Vorname','the first name','🙂','dair FOR-nah-meh','"v" = "f". Many: die Vornamen.'],
   ['der Familienname','the surname','👪','dair fah-MEE-lee-en-nah-meh','You can also say "der Nachname".']].map(W),
  dialogs:[
   D('Signing up 📝',[['👩','Wie ist dein Familienname?','What is your surname?']],'Mein Familienname ist Becker.','My surname is Becker.',['Mein Thema ist kaputt.','Ich komme mit dem Zug.'])]},
 {id:'zeit3',title:'Wann genau?',sub:'More time words',emoji:'⏳',
  w:[
   ['früher','earlier, in the past','🦕','FRÜ-er','Früher war Opa auch Spieler.'],
   ['gleich','in a moment','⏳','glykh','"ei" = "eye". It can also mean "the same".'],
   ['sofort','right away','⚡','zoh-FORT','Stress the end.'],
   ['endlich','at last','🎉','ENT-likh','"d" sounds like "t" here.'],
   ['plötzlich','suddenly','💥','PLÖTS-likh','"ö": say "e" with round lips.'],
   ['vorgestern','the day before yesterday','⏮️','FOR-ges-tern','vor (before) + gestern (yesterday).'],
   ['damals','back then','📜','DAH-mahls','For a time long ago.'],
   ['zuletzt','last (of all)','🏁','tsoo-LETST','Opposite: zuerst.']].map(W),
  dialogs:[
   D('Hurry up! ⏳',[['👩','Komm bitte, wir müssen gehen!','Come on please, we have to go!']],'Ja, ich komme gleich!','Yes, I am coming in a moment!',['Ja, ich komme gestern!','Ja, ich bin damals!'])]},
 {id:'klein2',title:'Alle, keiner, etwas',sub:'Small but important words',emoji:'🔎',
  w:[
   ['jemand','someone','🧍','YAY-mahnt','"j" = "y"; "d" at the end = "t".'],
   ['niemand','no one','🚫','NEE-mahnt','Opposite: jemand.'],
   ['etwas','something','🎁','ET-vahs','"w" = "v".'],
   ['nichts','nothing','🕳️','nikhts','Not the same as "nicht" (not)!'],
   ['jeder','everyone, each','🙌','YAY-der','die words: jede. das words: jedes.'],
   ['beide','both','✌️','BY-deh','"ei" = "eye".'],
   ['wenig','little, not much','🤏','VAY-nikh','Opposite: viel.'],
   ['zusammen','together','🤝','tsoo-ZAHM-men','"z" = "ts"; "s" = "z".']].map(W),
  dialogs:[
   D('A sound 🧍',[['👧','Ist da jemand?','Is someone there?']],'Nein, da ist niemand.','No, there is no one there.',['Nein, da ist lecker.','Ja, ich bin nichts Uhr.'])]},
 {id:'freund2',title:'Gute Freunde',sub:'Verbs for being a friend',emoji:'🤗',
  w:[
   ['teilen','to share','🍕','TY-len','"ei" = "eye". Wir teilen die Pizza.'],
   ['schenken','to give (a present)','🎁','SHEN-ken','Das Geschenk = the present.'],
   ['leihen','to lend, to borrow','📚','LY-en','Leihst du mir dein Buch?'],
   ['gratulieren','to congratulate','🎂','grah-too-LEE-ren','Ich gratuliere dir!'],
   ['streiten','to argue','😠','SHTRY-ten','ich streite, er streitet'],
   ['trösten','to comfort','🫂','TRÖS-ten','"ö": say "e" with round lips.'],
   ['einpacken','to pack, to wrap','📦','INE-pahk-ken','It splits: Ich packe das Geschenk ein.'],
   ['auspacken','to unpack, to unwrap','🎀','OWS-pahk-ken','It splits: Ich packe das Geschenk aus.']].map(W),
  dialogs:[
   D('A sad friend 🫂',[['👦','Anna weint. Was machen wir?','Anna is crying. What shall we do?']],'Wir trösten sie.','We comfort her.',['Wir packen sie ein.','Wir verkaufen das Dach.'])]},
 {id:'hoer11a',title:'Hören: Radio Korb-Liga',sub:'Listening story 5 · Sports news',emoji:'📻',
  story:{title:'Radio Korb-Liga',listen:true,lines:[
   ['Guten Abend, liebe Kinder! Hier ist Radio Korb-Liga.','Good evening, dear children! This is Radio Korb-Liga.'],
   ['Heute haben die Adler gegen die Löwen gespielt.','Today the Eagles played against the Lions.'],
   ['Zuerst waren die Löwen besser.','At first the Lions were better.'],
   ['Dann hat Nummer sieben plötzlich drei Körbe geworfen.','Then number seven suddenly scored three baskets.'],
   ['Am Ende haben die Adler mit zwei Punkten gewonnen.','In the end the Eagles won by two points.'],
   ['Das nächste Spiel ist am Freitag um fünf Uhr.','The next game is on Friday at five o\'clock.']],
   qs:[['Wer hat gewonnen?','Die Adler','Die Löwen','Niemand'],
       ['Wer hat drei Körbe geworfen?','Nummer sieben','Nummer zwei','Der Trainer'],
       ['Wann ist das nächste Spiel?','Am Freitag','Am Sonntag','Morgen']]}},
 {id:'hoer11b',title:'Hören: Ein Brief von Opa',sub:'Listening story 6 · Long ago',emoji:'👴',
  story:{title:'Ein Brief von Opa',listen:true,lines:[
   ['Lieber Max, heute erzähle ich dir etwas von früher.','Dear Max, today I will tell you something about the past.'],
   ['Damals hatten wir kein Internet und kein Handy.','Back then we had no internet and no mobile phone.'],
   ['Wir haben jeden Tag draußen gespielt.','We played outside every day.'],
   ['Unser Korb war ein alter Eimer an der Wand.','Our basket was an old bucket on the wall.'],
   ['Dein Vater hat auch gern Basketball gespielt.','Your father also liked playing basketball.'],
   ['Ich freue mich auf deine Antwort! Dein Opa','I look forward to your answer! Your Grandpa']],
   qs:[['Wer hat den Brief geschrieben?','Opa','Max','Der Lehrer'],
       ['Was hatten sie damals nicht?','Internet','Einen Ball','Freunde'],
       ['Was war der Korb?','Ein alter Eimer','Ein Fenster','Ein Hut']]}}
]}
  );
})(window.KL);
