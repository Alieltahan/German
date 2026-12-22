/* Stage 8: opinions, a healthy life, describing people and two more articles. */
(function (KL) {
  const { W, D } = KL.data;

  KL.data.addLevel(
{n:8,course:2,name:'Champions League',en:'Champions League',emoji:'🏆',desc:'Opinions, healthy life, describing people, holidays, 2 texts to read',packs:[
 {id:'meinung2',title:'Meinung sagen',sub:'Say what you think',emoji:'🗣️',
  w:[
   ['Ich finde das toll.','I think that is great.','👍','ikh FIN-deh dahs tol','"o" is short.'],
   ['Das finde ich nicht gut.','I do not think that is good.','👎','dahs FIN-deh ikh nikht goot','"ch" is a soft hiss.'],
   ['Ich denke, dass das stimmt.','I think that is true.','🤔','ikh DEN-keh dahss dahs shtimt','"st" = "sht"; "dass" has a short, sharp "ss".'],
   ['Da hast du recht.','You are right about that.','✅','dah hahst doo rekht','"ch" is a soft hiss.'],
   ['Ich bin anderer Meinung.','I disagree (I have a different opinion).','🙅','ikh bin AHN-de-rer MY-noong','"ei" = "eye".'],
   ['Warum findest du das?','Why do you think so?','❓','VAH-room FIN-dest doo dahs','"w" = "v".']].map(W),
  dialogs:[
   D('Opinions 🗣️',[['🧒','Wie findest du Basketball?','What do you think of basketball?']],'Ich finde Basketball super!','I think basketball is great!',['Guten Abend!','Ich bin ein Hund.'])]},
 {id:'gesund',title:'Gesund leben',sub:'Healthy habits',emoji:'🍎',
  w:[
   ['Ich trinke viel Wasser.','I drink a lot of water.','💧','ikh TRIN-keh feel VAH-ser','"v" in "viel" = "f"; "w" = "v".'],
   ['Ich esse jeden Tag Obst.','I eat fruit every day.','🍎','ikh ES-seh YAY-den tahk ohpst','"j" = "y"; "b" in "Obst" sounds like "p".'],
   ['Ich putze mir die Zähne.','I brush my teeth.','🪥','ikh POOT-tseh meer dee TSAY-neh','"z" = "ts"; "ä" sounds like "ay".'],
   ['Man braucht genug Schlaf.','You need enough sleep.','😴','mahn browkht geh-NOOK shlahf','"g" at the end = "k"; "sch" = "sh".'],
   ['Sport macht fit.','Sport keeps you fit.','🏃','shport makht fit','"sp" = "shp".'],
   ['Das ist gut für den Körper.','That is good for the body.','💪','dahs ist goot für dayn KÖR-per','"ü" and "ö" need round lips.']].map(W),
  dialogs:[
   D('Healthy life 🍎',[['🧑‍🏫','Was machst du für deine Gesundheit?','What do you do for your health?']],'Ich spiele viel Basketball.','I play a lot of basketball.',['Ich habe eine Katze.','Es ist halb zwei.'])]},
 {id:'person',title:'Personen beschreiben',sub:'What does he or she look like?',emoji:'🧑',
  w:[
   ['Er hat kurze, blonde Haare.','He has short, blond hair.','👱','air haht KOOR-tseh BLON-deh HAH-reh','"u" like in "put"; "z" = "ts".'],
   ['Sie hat lange, dunkle Haare.','She has long, dark hair.','👩','zee haht LAHNG-eh DOON-kleh HAH-reh','"s" at the start = "z".'],
   ['Er trägt eine Brille.','He wears glasses.','👓','air trekt EYE-neh BRIL-leh','"ä" is like a short "e".'],
   ['Sie ist groß und sportlich.','She is tall and sporty.','🏃‍♀️','zee ist grohss oont SHPORT-likh','"ß" = "ss"; "sp" = "shp".'],
   ['Er ist freundlich und lustig.','He is friendly and funny.','😄','air ist FROYNT-likh oont LOOS-tikh','"eu" = "oy".'],
   ['Wie sieht dein Freund aus?','What does your friend look like?','🧑','vee zeet dine froynt ows','"ie" = "ee"; "au" = "ow".']].map(W),
  dialogs:[
   D('Describe someone 🧑',[['🧒','Wie sieht dein Trainer aus?','What does your coach look like?']],'Er ist groß und hat eine Brille.','He is tall and wears glasses.',['Ich bin sieben Jahre alt.','Danke, gut!'])]},
 {id:'ferien',title:'In den Ferien',sub:'Holidays and trips',emoji:'🏖️',
  w:[
   ['Wir fahren ans Meer.','We are going to the seaside.','🌊','veer FAH-ren ahns mayr','"ee" in "Meer" = "ay".'],
   ['Ich packe meinen Koffer.','I am packing my suitcase.','🧳','ikh PAHK-eh MY-nen KOF-er','"ei" = "eye".'],
   ['Wir schlafen in einem Hotel.','We are sleeping in a hotel.','🏨','veer SHLAH-fen in EYE-nem hoh-TEL','The stress is on the last part of "Hotel".'],
   ['Ich fotografiere die Berge.','I am taking photos of the mountains.','📸','ikh foh-toh-grah-FEE-reh dee BER-geh','"ie" = "ee".'],
   ['Wie lange dauert die Reise?','How long does the journey take?','⏳','vee LAHNG-eh DOW-ert dee RY-zeh','"au" = "ow"; "ei" = "eye".'],
   ['Es war wunderbar!','It was wonderful!','✨','es vahr VOON-der-bar','"w" = "v".']].map(W),
  dialogs:[
   D('After the holidays 🏖️',[['🧑‍🏫','Wo warst du in den Ferien?','Where were you in the holidays?']],'Ich war mit meiner Familie am Meer.','I was at the seaside with my family.',['Ich hätte gern ein Brötchen.','Ich habe morgen Training.'])]},
 {id:'art8a',title:'Artikel: Gesund bleiben',sub:'Article 5 · Health',emoji:'🥦',
  story:{title:'Gesund bleiben',lines:[
   ['Gesund zu leben ist gar nicht schwer.','Living healthily is not hard at all.'],
   ['Man sollte jeden Tag Obst und Gemüse essen.','You should eat fruit and vegetables every day.'],
   ['Wasser ist besser als Limonade.','Water is better than lemonade.'],
   ['Kinder brauchen auch viel Bewegung.','Children also need a lot of exercise.'],
   ['Eine Stunde am Tag draußen zu spielen ist ideal.','Playing outside for an hour a day is ideal.'],
   ['Und nicht vergessen: Man muss genug schlafen!','And do not forget: you must get enough sleep!']],
   qs:[['Was ist besser als Limonade?','Wasser','Eis','Pommes'],
       ['Was sollte man jeden Tag essen?','Obst und Gemüse','Nur Kuchen','Nur Pommes'],
       ['Wie viel Bewegung ist ideal?','Eine Stunde am Tag','Fünf Minuten im Jahr','Nie']]}},
 {id:'art8b',title:'Geschichte: Ein Tag mit Mia',sub:'Story 6 · A match day',emoji:'⭐',
  story:{title:'Ein Tag mit Mia',lines:[
   ['Mia ist neun Jahre alt und spielt Basketball.','Mia is nine years old and plays basketball.'],
   ['Jeden Dienstag und Donnerstag hat sie Training.','Every Tuesday and Thursday she has practice.'],
   ['Ihr Trainer sagt: „Wirf den Ball und spring hoch!“','Her coach says: "Throw the ball and jump high!"'],
   ['Heute hat Mia ein wichtiges Spiel, deshalb ist sie nervös.','Today Mia has an important game, so she is nervous.'],
   ['Sie trinkt Wasser und isst einen Apfel.','She drinks water and eats an apple.'],
   ['Im Spiel wirft sie den Ball in den Korb.','In the game she throws the ball into the basket.'],
   ['Ihre Mannschaft gewinnt, weil alle zusammen spielen.','Her team wins because everyone plays together.'],
   ['Mia ist glücklich und freut sich auf das nächste Spiel.','Mia is happy and looks forward to the next game.']],
   qs:[['Wie alt ist Mia?','Neun','Sieben','Zwölf'],
       ['Warum ist Mia nervös?','Sie hat ein wichtiges Spiel.','Sie hat Hunger.','Es regnet.'],
       ['Warum gewinnt die Mannschaft?','Alle spielen zusammen.','Der Trainer spielt allein.','Es gibt keinen Ball.']]}}
]}
  );
})(window.KL);
