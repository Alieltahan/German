(function (KL) {
  const { W, D } = KL.data;

  KL.data.addLevel(
{n:4,name:'Profi',en:'Pro',emoji:'⭐',desc:'Past tense, game words, directions, opinions, weather, a story',packs:[
 {id:'past',title:'Was ist passiert?',sub:'Past tense basics',emoji:'⏪',
  w:[
   ['Ich habe gespielt.','I played.','🏀','ikh HAH-beh geh-SHPEELT','"ge-" at the start means "past".'],
   ['Ich bin gelaufen.','I ran.','🏃','ikh bin geh-LOW-fen','"au" = "ow".'],
   ['Ich habe gegessen.','I ate.','🍽️','ikh HAH-beh geh-GES-sen','Double "s" is short.'],
   ['Wir haben gewonnen!','We won!','🏆','veer HAH-ben geh-VON-nen','"w" = "v".'],
   ['Er hat geworfen.','He threw.','🤾','air hat geh-VOR-fen','"er" = "air".'],
   ['Sie hat gelacht.','She laughed.','😂','zee hat geh-LAKHT','"ch" = dragon 🐉.']].map(W),
  dialogs:[
   D('Yesterday ⏪',[['🧑‍🏫','Was hast du gestern gemacht?','What did you do yesterday?']],'Ich habe Basketball gespielt.','I played basketball.',['Ich bin sieben.','Ich heiße Max.']),
   D('The result 🏆',[['🧒','Wer hat gewonnen?','Who won?']],'Wir haben gewonnen!','We won!',['Gute Nacht!','Es regnet.'])]},
 {id:'bb',title:'Basketball',sub:'Words from the court',emoji:'🏟️',
  w:[
   ['die Mannschaft','team','👥','MAHN-shahft','"sch" = "shh".','mannschaft.svg'],
   ['der Trainer','coach','🧑‍🏫','TRAY-ner','Like English "trainer".','trainer.svg'],
   ['der Spieler','player','🏃','SHPEE-ler','"sp" at the start = "shp".'],
   ['die Punkte','points','🎯','POONK-teh','"u" = "oo" as in "book".','anzeigetafel.svg'],
   ['der Sieg','win','🏆','zeek','"S" = "z"; "g" at the end sounds like "k".'],
   ['die Halle','hall','🏟️','HAL-leh','Short "a" as in "hat".','halle.svg'],
   ['der Wurf','throw (shot)','🏀','voorf','"W" = "v".','wurf.svg']].map(W),
  dialogs:[
   D('Training 🏟️',[['🧑‍🏫','Wer ist dein Trainer?','Who is your coach?']],'Mein Trainer heißt Tom.','My coach is called Tom.',['Ich bin müde.','Auf Wiedersehen!'])]},
 {id:'dir',title:'Wo ist die Halle?',sub:'Directions',emoji:'🧭',
  w:[
   ['links','left','👈','links','Just like it looks.'],
   ['rechts','right','👉','rekhts','"ch" = hissing cat 🐱.'],
   ['geradeaus','straight ahead','⬆️','geh-RAH-deh-ows','"au" = "ow".'],
   ['zurück','back','↩️','tsoo-RÜK','"ü" with kiss lips 😗'],
   ['hier','here','📍','heer','"ie" = "ee".'],
   ['dort','there','📌','dort','Short "o".'],
   ['Wo ist die Halle?','Where is the hall?','🏟️','voh ist dee HAL-leh','"W" = "v".']].map(W),
  dialogs:[
   D('Lost! 🧭',[['🧒','Wo ist die Halle?','Where is the hall?']],'Links, dann geradeaus.','Left, then straight ahead.',['Ich bin müde.','Ja, bitte.'])]},
 {id:'opin',title:'Meine Meinung',sub:'What I think',emoji:'💭',
  w:[
   ['Das gefällt mir.','I like that.','👍','dahs geh-FELT meer','"ä" is a short "e".'],
   ['Das finde ich super!','I think that is great!','🤩','dahs FIN-deh ikh ZOO-per','"ich" = hissing cat 🐱.'],
   ['Das ist langweilig.','That is boring.','🥱','dahs ist LAHNG-vy-likh','"w" = "v", "ei" = "eye".'],
   ['Das ist lustig.','That is funny.','😂','dahs ist LOOS-tikh','"u" as in "book".'],
   ['Das ist schwer.','That is hard.','😓','dahs ist shvair','"schw" = "shv".'],
   ['Das ist leicht.','That is easy.','😎','dahs ist lykht','"ei" = "eye"; "ch" = hissing cat 🐱.']].map(W),
  dialogs:[
   D('After the game 🏀',[['🧑‍🏫','Wie war das Spiel?','How was the game?']],'Das Spiel war super!','The game was great!',['Ich habe Hunger.','Tschüss!'])]},
 {id:'wet',title:'Das Wetter',sub:'Weather',emoji:'🌦️',
  w:[
   ['Es regnet.','It is raining.','🌧️','es RAYG-net','"eg" = "ayg".'],
   ['Die Sonne scheint.','The sun is shining.','☀️','dee ZON-neh shynt','"sch" = "shh", "ei" = "eye".'],
   ['Es ist kalt.','It is cold.','🥶','es ist kahlt','Short "a" as in "father", then "lt".'],
   ['Es ist warm.','It is warm.','🥵','es ist varm','"w" = "v".'],
   ['Es schneit.','It is snowing.','❄️','es shnyt','"schn" = "shn".'],
   ['Es ist windig.','It is windy.','💨','es ist VIN-dikh','"w" = "v"; "ig" = "ikh".']].map(W),
  dialogs:[
   D('Outside 🌤️',[['🧒','Wie ist das Wetter?','How is the weather?']],'Es ist warm.','It is warm.',['Ich mag Pizza.','Gute Nacht!'])]},
 {id:'st4',title:'Lesen: Das Spiel',sub:'A short story',emoji:'📖',
  story:{title:'Das Spiel',lines:[
   ['Heute ist Samstag.','Today is Saturday.'],
   ['Ich habe ein Spiel.','I have a game.'],
   ['Wir spielen in der Halle.','We play in the hall.'],
   ['Ich werfe den Ball.','I throw the ball.'],
   ['Korb! Wir haben gewonnen!','Basket! We won!']],
   qs:[['Welcher Tag ist heute?','Samstag','Montag','Sonntag'],
       ['Wo spielen sie?','In der Halle','In der Schule','Im Garten'],
       ['Haben sie gewonnen?','Ja, sie haben gewonnen.','Nein, sie haben verloren.','Das weiß man nicht.']]}},
 {id:'jobs',title:'Berufe',sub:'What do you want to be?',emoji:'👷',
  w:[
   ['der Arzt','doctor','🧑‍⚕️','artst','"z" = "ts" at the end: "artst".'],
   ['der Koch','cook','🧑‍🍳','kokh','"ch" after "o" = the gargling dragon 🐉.'],
   ['der Pilot','pilot','🧑‍✈️','pee-LOHT','Stress the end.'],
   ['der Polizist','police officer','👮','po-lee-TSIST','"z" = "ts"; stress the end.'],
   ['der Feuerwehrmann','firefighter','🧑‍🚒','FOY-er-vair-mahn','"eu" = "oy"; "w" = "v".'],
   ['der Basketballspieler','basketball player','⛹️','BAHS-ket-bal-shpee-ler','"sp" = "shp".']].map(W),
  dialogs:[
   D('Big dreams 🌟',[['🧑‍🏫','Was möchtest du werden?','What do you want to become?']],'Ich möchte Basketballspieler werden.','I want to become a basketball player.',['Ich bin sieben.','Gute Nacht!'])]},
 {id:'rest',title:'Im Restaurant',sub:'Ordering food',emoji:'🍽️',
  w:[
   ['Die Speisekarte, bitte.','The menu, please.','📋','dee SHPY-zeh-kar-teh BIT-teh','"sp" = "shp"; "ei" = "eye".'],
   ['Ich hätte gern eine Pizza.','I would like a pizza.','🍕','ikh HET-teh gairn EYE-neh PIT-sah','"ä" = short "e"; "ei" = "eye".'],
   ['Die Rechnung, bitte.','The bill, please.','🧾','dee REKH-noong BIT-teh','"ch" = the hissing cat 🐱.'],
   ['Das schmeckt gut!','That tastes good!','😋','dahs shmekt goot','"schm" = "shm".'],
   ['Guten Appetit!','Enjoy your meal!','🍽️','GOO-ten ah-peh-TEET','Stress the end.'],
   ['Noch ein Wasser, bitte.','One more water, please.','💧','nokh ine VAS-ser BIT-teh','"w" = "v".']].map(W),
  dialogs:[
   D('Ordering 🍕',[['🧑‍🍳','Was möchtest du essen?','What would you like to eat?']],'Ich hätte gern eine Pizza.','I would like a pizza.',['Ich bin müde.','Auf Wiedersehen!']),
   D('Before eating 🍽️',[['🧑‍🍳','Guten Appetit!','Enjoy your meal!']],'Danke, gleichfalls!','Thanks, you too!',['Gute Nacht!','Ich heiße Max.'])]},
 {id:'clock',title:'Die Uhr',sub:'Telling the time',emoji:'⏰',
  w:[
   ['Wie spät ist es?','What time is it?','⏰','vee shpayt ist es','"sp" = "shp"; "ä" = long "ay".'],
   ['Es ist ein Uhr.','It is one o’clock.','🕐','es ist ine oor','"Uhr" = "oor".'],
   ['Es ist drei Uhr.','It is three o’clock.','🕒','es ist dry oor','"drei" rhymes with "dry".'],
   ['Es ist halb vier.','It is half past three.','🕞','es ist hahlp feer','"halb vier" means half way to four.'],
   ['Um wie viel Uhr?','At what time?','❓','oom vee feel oor','"v" in "viel" sounds like "f".'],
   ['Um vier Uhr beginnt das Spiel.','The game starts at four o’clock.','🏀','oom feer oor beh-GINT dahs shpeel','Stress "beGINT".']].map(W),
  dialogs:[
   D('What time? ⏰',[['🧒','Wie spät ist es?','What time is it?']],'Es ist drei Uhr.','It is three o’clock.',['Es ist Montag.','Ich bin sieben.']),
   D('Game time 🏀',[['🧒','Um wie viel Uhr beginnt das Spiel?','What time does the game start?']],'Um vier Uhr.','At four o’clock.',['Ich habe Hunger.','Gute Nacht!'])]}
]}
  );
})(window.KL);
