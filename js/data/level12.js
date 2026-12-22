/* Stage 12: work, big goals, health, linking words and the home. Words from the Goethe-Institut A2 word list. */
(function (KL) {
  const { W, D } = KL.data;

  KL.data.addLevel(
{n:12,course:2,name:'Legende',en:'Legend',emoji:'🐐',desc:'Work, big goals, health, linking words, 2 listening stories',packs:[
 {id:'arbeit2',title:'Arbeit und Beruf',sub:'Work and grown-up life',emoji:'💼',
  w:[
   ['die Arbeit','work','💼','dee AR-bite','"ei" = "eye".'],
   ['der Beruf','the job, profession','👷','dair beh-ROOF','Was bist du von Beruf? Many: die Berufe.'],
   ['die Firma','the company','🏢','dee FEER-mah','Many: die Firmen.'],
   ['das Büro','the office','🖥️','dahs bü-ROH','"ü": say "ee" with round lips. Many: die Büros.'],
   ['die Maschine','the machine','⚙️','dee mah-SHEE-neh','Many: die Maschinen.'],
   ['der Chef','the boss','🧑‍💼','dair shef','It is not a cook! A woman: die Chefin.'],
   ['die Universität','the university','🎓','dee oo-nee-vair-zee-TAYT','"v" = "v" here; "s" = "z".'],
   ['der Termin','the appointment','📅','dair tair-MEEN','Stress the end. Many: die Termine.']].map(W),
  dialogs:[
   D('Parents at work 💼',[['🧒','Wo arbeitet deine Mutter?','Where does your mother work?']],'Sie arbeitet in einem Büro.','She works in an office.',['Sie arbeitet in einem Joghurt.','Sie ist sofort.'])]},
 {id:'ziel2',title:'Große Ziele',sub:'Teamwork and competitions',emoji:'🎯',
  w:[
   ['der Wettbewerb','the competition','🏆','dair VET-beh-vairp','Both "w" = "v". Many: die Wettbewerbe.'],
   ['das Ziel','the goal, the target','🎯','dahs tseel','"z" = "ts"; "ie" = "ee". Many: die Ziele.'],
   ['die Gruppe','the group','👥','dee GROOP-peh','Many: die Gruppen.'],
   ['das Projekt','the project','🧪','dahs proh-YEKT','"j" = "y". Many: die Projekte.'],
   ['das Plakat','the large poster','🪧','dahs plah-KAHT','Stress the end. Many: die Plakate.'],
   ['das Training','the practice session','🏀','dahs TRAY-ning','Like in English.'],
   ['die Leistung','the achievement','🥇','dee LY-stoong','"ei" = "eye". Many: die Leistungen.'],
   ['der Traum','the dream','💭','dair trowm','"au" = "ow". Many: die Träume.']].map(W),
  dialogs:[
   D('Big dreams 💭',[['👨','Was ist dein großer Traum?','What is your big dream?']],'Ich möchte Basketballprofi werden.','I want to become a basketball pro.',['Ich möchte ein Plakat essen.','Es ist halb elf.'])]},
 {id:'hilfe2',title:'Glück und Pech',sub:'When things go wrong',emoji:'🩹',
  w:[
   ['der Unfall','the accident','🚑','dair OON-fahl','Many: die Unfälle.'],
   ['die Hilfe','help','🆘','dee HIL-feh','In danger you shout: Hilfe!'],
   ['der Rücken','the back (body)','🐢','dair RÜK-ken','Mein Rücken tut weh.'],
   ['die Grippe','the flu','🤒','dee GRIP-peh','Much worse than a cold.'],
   ['das Pech','bad luck','🌧️','dahs pekh','Soft "ch". Opposite: das Glück.'],
   ['die Sorge','the worry','😟','dee ZOR-geh','Keine Sorge! = Don\'t worry!'],
   ['die Verspätung','the delay','🕰️','dee fer-SHPAY-toong','"v" = "f". Der Zug hat Verspätung.'],
   ['Es tut mir leid.','I am sorry.','🙇','ess toot meer lite','"ei" = "eye". Learn it as one piece.'],
   ['der Streit','the argument','😠','dair shtrite','"st" = "sht"; "ei" = "eye".']].map(W),
  dialogs:[
   D('The late train 🕰️',[['👩','Wo bleibt der Zug?','Where is the train?']],'Er hat zehn Minuten Verspätung.','It is ten minutes late.',['Er hat eine Grippe.','Er hat lange Haare.'])]},
 {id:'tun5',title:'Lachen und weinen',sub:'Verbs from the heart',emoji:'😂',
  w:[
   ['lachen','to laugh','😂','LAH-khen','Rough "ch". ich lache, er lacht'],
   ['weinen','to cry','😢','VY-nen','"w" = "v"; "ei" = "eye".'],
   ['träumen','to dream','💤','TROY-men','"äu" = "oy".'],
   ['hoffen','to hope','🤞','HOF-fen','Ich hoffe, dass wir gewinnen.'],
   ['vergessen','to forget','🫥','fer-GES-sen','ich vergesse, er vergisst'],
   ['versuchen','to try','💪','fer-ZOO-khen','Versuch es noch einmal!'],
   ['aufpassen','to pay attention, to look after','👀','OWF-pahs-sen','It splits: Pass auf!'],
   ['aufhören','to stop (doing something)','✋','OWF-hö-ren','It splits: Hör auf!']].map(W),
  dialogs:[
   D('Never give up 💪',[['🧒','Ich treffe den Korb nicht!','I am not hitting the basket!']],'Versuch es noch einmal!','Try it once more!',['Verkauf es noch einmal!','Der Chef ist im Büro.'])]},
 {id:'tun6',title:'Wir machen mit!',sub:'Project verbs',emoji:'🎨',
  w:[
   ['mitmachen','to join in','🙋','MIT-mah-khen','It splits: Ich mache mit.'],
   ['basteln','to make crafts','🎨','BAHS-teln','Germans love it: paper, glue and scissors!'],
   ['sparen','to save (money)','🐷','SHPAH-ren','"sp" = "shp".'],
   ['organisieren','to organise','🗂️','or-gah-nee-ZEE-ren','ich organisiere, er organisiert'],
   ['vorbereiten','to prepare','🧑‍🍳','FOR-beh-ry-ten','It splits: Ich bereite das Fest vor.'],
   ['gewinnen','to win','🏆','geh-VIN-nen','"w" = "v". Opposite: verlieren.'],
   ['probieren','to try, to taste','😋','proh-BEE-ren','Probier mal die Suppe!'],
   ['schaffen','to manage, to make it','✅','SHAHF-fen','Wir schaffen das! = We can do it!']].map(W),
  dialogs:[
   D('School party 🎨',[['👩‍🏫','Wer möchte beim Schulfest mitmachen?','Who wants to join in at the school party?']],'Ich! Ich bastle ein Plakat.','Me! I will make a poster.',['Ich! Ich bin geschlossen.','Nein, es ist Donnerstag.'])]},
 {id:'satz2',title:'Wörter für gute Sätze',sub:'Little words that link ideas',emoji:'🔗',
  w:[
   ['vielleicht','maybe','🤷','fee-LYKHT','"v" = "f"; stress the end.'],
   ['natürlich','of course','👌','nah-TÜR-likh','"ü": say "ee" with round lips.'],
   ['wirklich','really','😮','VEERK-likh','"w" = "v".'],
   ['leider','unfortunately','😕','LY-der','"ei" = "eye".'],
   ['hoffentlich','hopefully','🤞','HOF-fent-likh','From "hoffen" (to hope).'],
   ['trotzdem','anyway, even so','💪','TROTS-daym','Es regnet. Ich spiele trotzdem.'],
   ['außerdem','besides, also','➕','OW-ser-daym','"au" = "ow"; "ß" = "ss".'],
   ['eigentlich','actually','💡','EYE-gent-likh','"ei" = "eye".']].map(W),
  dialogs:[
   D('Rain ☔',[['👦','Es regnet. Gehen wir nach Hause?','It is raining. Are we going home?']],'Nein, wir spielen trotzdem!','No, we play anyway!',['Nein, ich bin ein Büro.','Ja, der Käse ist gut.'])]},
 {id:'wiewort4',title:'Klug und witzig',sub:'More describing words',emoji:'🦉',
  w:[
   ['klug','clever','🦉','klook','"g" at the end = "k".'],
   ['witzig','witty, funny','🤣','VIT-sikh','From "der Witz" (the joke).'],
   ['komisch','strange, odd','👽','KOH-mish','Careful: often "strange", not "comic".'],
   ['interessant','interesting','🔍','in-teh-reh-SAHNT','Stress the end.'],
   ['praktisch','practical','🧰','PRAHK-tish','"sch" = "sh".'],
   ['möglich','possible','✔️','MÖK-likh','"ö": say "e" with round lips. Opposite: unmöglich.'],
   ['verboten','forbidden','⛔','fer-BOH-ten','"v" = "f". You see it on signs.'],
   ['kostenlos','free (no cost)','🆓','KOS-ten-lohs','kosten (to cost) + los (without).']].map(W),
  dialogs:[
   D('At the zoo ⛔',[['👧','Darf ich die Löwen füttern?','May I feed the lions?']],'Nein, das ist verboten!','No, that is forbidden!',['Nein, das ist kostenlos!','Ja, der Löwe ist ein Buch.'])]},
 {id:'zuhaus3',title:'Bei uns zu Hause',sub:'Things at home',emoji:'🛋️',
  w:[
   ['das Sofa','the sofa','🛋️','dahs ZOH-fah','"s" at the start = "z". Many: die Sofas.'],
   ['der Fernseher','the television','📺','dair FAIRN-zay-er','fern (far) + sehen (to see).'],
   ['die Uhr','the clock, the watch','🕰️','dee oor','Many: die Uhren.'],
   ['der Spiegel','the mirror','🪞','dair SHPEE-gel','"sp" = "shp"; "ie" = "ee".'],
   ['das Regal','the shelf','📚','dahs reh-GAHL','Stress the end. Many: die Regale.'],
   ['die Decke','the blanket','🛏️','dee DEK-keh','It also means "ceiling"!'],
   ['die Heizung','the heating','♨️','dee HY-tsoong','"ei" = "eye"; "z" = "ts".'],
   ['die Toilette','the toilet','🚽','dee toh-ah-LET-teh','Many people also say "das Klo" at home.']].map(W),
  dialogs:[
   D('Cold evening 🛋️',[['👨','Mir ist kalt!','I am cold!']],'Hier ist eine warme Decke.','Here is a warm blanket.',['Hier ist ein kaltes Eis.','Der Spiegel ist müde.'])]},
 {id:'hoer12a',title:'Hören: Tims großer Traum',sub:'Listening story 7 · Never give up',emoji:'💪',
  story:{title:'Tims großer Traum',listen:true,lines:[
   ['Tim ist klein, aber er möchte Basketballprofi werden.','Tim is small, but he wants to become a basketball pro.'],
   ['Zuerst trifft er den Korb fast nie.','At first he almost never hits the basket.'],
   ['Manchmal ist er traurig, trotzdem übt er jeden Tag.','Sometimes he is sad, but he practises every day anyway.'],
   ['Sein Trainer sagt: „Du schaffst das!“','His coach says: "You can do it!"'],
   ['Beim Wettbewerb wirft Tim den letzten Ball.','At the competition Tim throws the last ball.'],
   ['Der Ball ist drin, und alle rufen seinen Namen!','The ball is in, and everyone shouts his name!']],
   qs:[['Was möchte Tim werden?','Basketballprofi','Arzt','Koch'],
       ['Wie oft übt Tim?','Jeden Tag','Nie','Am Wochenende'],
       ['Was passiert mit dem letzten Ball?','Er ist drin','Er ist kaputt','Er ist weg']]}},
 {id:'hoer12b',title:'Hören: Das Schulfest',sub:'Listening story 8 · A party',emoji:'🎈',
  story:{title:'Das Schulfest',listen:true,lines:[
   ['Am Samstag ist Schulfest, und jede Gruppe hat ein Projekt.','On Saturday there is a school party, and every group has a project.'],
   ['Mias Gruppe bastelt Plakate und verkauft Kuchen.','Mia\'s group makes posters and sells cake.'],
   ['Max organisiert ein Spiel mit einem kleinen Korb.','Max organises a game with a small basket.'],
   ['Leider regnet es am Nachmittag.','Unfortunately it rains in the afternoon.'],
   ['Deshalb feiern alle zusammen drinnen in der Halle.','That is why everyone celebrates together inside in the hall.'],
   ['Am Ende sagt die Lehrerin: „Das war wirklich ein tolles Fest!“','At the end the teacher says: "That was really a great party!"']],
   qs:[['Was verkauft Mias Gruppe?','Kuchen','Bälle','Bücher'],
       ['Wie ist das Wetter am Nachmittag?','Es regnet','Es schneit','Die Sonne scheint'],
       ['Wo feiern sie?','In der Halle','Im Park','Auf der Wiese']]}}
]}
  );
})(window.KL);
