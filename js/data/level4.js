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
       ['Haben sie gewonnen?','Ja, sie haben gewonnen.','Nein, sie haben verloren.','Das weiß man nicht.']]}}
]}
  );
})(window.KL);
