(function (KL) {
  const { W, D } = KL.data;

  KL.data.addLevel(
{n:3,name:'Liga',en:'League',emoji:'🏆',desc:'Days, daily routine, questions, clothes, shopping',packs:[
 {id:'days',title:'Die Wochentage',sub:'Monday to Sunday',emoji:'📅',
  w:[
   ['Montag','Monday','Mo','MOHN-tahk','"tag" ends in a soft "k".'],
   ['Dienstag','Tuesday','Di','DEENS-tahk','"ie" = long "ee".'],
   ['Mittwoch','Wednesday','Mi','MIT-vokh','"w" = "v"; "ch" = dragon 🐉.'],
   ['Donnerstag','Thursday','Do','DON-ers-tahk','Short "o" as in "dot".'],
   ['Freitag','Friday','Fr','FRY-tahk','"ei" = "eye".'],
   ['Samstag','Saturday','Sa','ZAMS-tahk','"S" at the start = "z".'],
   ['Sonntag','Sunday','So','ZON-tahk','"S" at the start = "z".']].map(W),
  dialogs:[
   D('Planning 📅',[['🧑‍🏫','Wann ist das Spiel?','When is the game?']],'Am Samstag!','On Saturday!',['Ich bin müde.','Guten Morgen!'])]},
 {id:'rout',title:'Mein Tag',sub:'My daily routine',emoji:'⏰',
  w:[
   ['Ich stehe auf.','I get up.','🛏️','ikh SHTAY-eh owf','"st" at the start = "sht".'],
   ['Ich frühstücke.','I eat breakfast.','🥣','ikh FRÜÜ-shtü-keh','"ü" = "ee" with kiss lips 😗'],
   ['Ich gehe zur Schule.','I go to school.','🏫','ikh GAY-eh tsoor SHOO-leh','"zur" = "tsoor".'],
   ['Ich spiele Basketball.','I play basketball.','🏀','ikh SHPEE-leh BAHS-ket-bal','"sp" at the start = "shp".'],
   ['Ich esse zu Abend.','I eat dinner.','🍽️','ikh ES-seh tsoo AH-bent','"zu" = "tsoo".'],
   ['Ich gehe schlafen.','I go to sleep.','😴','ikh GAY-eh SHLAH-fen','"schl" = "shl".']].map(W),
  dialogs:[
   D('Weekend plans 🏀',[['🧒','Was machst du am Samstag?','What do you do on Saturday?']],'Ich spiele Basketball.','I play basketball.',['Ich bin sieben.','Ich heiße Max.']),
   D('Bedtime 🌙',[['🧑‍🏫','Wann gehst du schlafen?','When do you go to sleep?']],'Am Abend.','In the evening.',['Ich mag Pizza.','Guten Morgen!'])]},
 {id:'ques',title:'Fragewörter',sub:'Who? What? Where? When?',emoji:'❓',
  w:[
   ['Wer?','Who?','🧑','vair','"W" = "v".'],
   ['Was?','What?','❓','vahs','"W" = "v".'],
   ['Wo?','Where?','📍','voh','Rhymes with "go".'],
   ['Wann?','When?','⏰','vahn','"W" = "v".'],
   ['Warum?','Why?','🤔','vah-ROOM','Stress the end.'],
   ['Wie?','How?','🤷','vee','"ie" = "ee".'],
   ['Wie viele?','How many?','🔢','vee FEE-leh','"v" in "viele" sounds like "f".']].map(W),
  dialogs:[
   D('Where is it? 📍',[['🧒','Wo ist der Ball?','Where is the ball?']],'Der Ball ist im Korb.','The ball is in the basket.',['Ja, danke.','Ich bin müde.']),
   D('Who is it? 🧑',[['🧒','Wer ist das?','Who is that?']],'Das ist mein Trainer.','That is my coach.',['Es ist warm.','Gute Nacht!'])]},
 {id:'cloth',title:'Kleidung',sub:'Clothes and kit',emoji:'👕',
  w:[
   ['das T-Shirt','T-shirt','👕','TEE-shirt','Like English.'],
   ['die Hose','pants','👖','HOH-zeh','Long "o"; "s" = "z".'],
   ['die Schuhe','shoes','👟','SHOO-eh','"sch" = "shh".'],
   ['die Jacke','jacket','🧥','YAK-eh','"J" sounds like "y".'],
   ['die Mütze','cap','🧢','MÜT-tseh','"ü" with kiss lips 😗; "tz" = "ts".'],
   ['das Trikot','jersey','🎽','tree-KOH','Stress the end: tri-KOH. The first "t" is said normally, but the last "t" is silent (the word comes from French). The "r" is the light throat sound.','trikot.svg'],
   ['die Socken','socks','🧦','ZOK-en','"S" at the start = "z".']].map(W)},
 {id:'shop',title:'Im Laden',sub:'Shopping and politeness',emoji:'🛍️',
  w:[
   ['Ich möchte ein Eis, bitte.','I would like an ice cream, please.','🍦','ikh MÖKH-teh ine ice BIT-teh','"ö" = "eh" with kiss lips; "ch" = hissing cat 🐱.'],
   ['Was kostet das?','How much is it?','💶','vahs KOS-tet dahs','"W" = "v".'],
   ['Das ist teuer.','That is expensive.','💸','dahs ist TOY-er','"eu" sounds like "oy".'],
   ['Das ist billig.','That is cheap.','🏷️','dahs ist BIL-likh','"ig" at the end = "ikh".'],
   ['Hier, bitte.','Here you go.','🤲','heer BIT-teh','"ie" = "ee".'],
   ['Danke schön!','Thank you very much!','🙂','DAHN-keh shön','"ö" = "eh" with kiss lips 😗']].map(W),
  dialogs:[
   D('At the ice cream shop 🍦',[['🧑‍🍳','Was möchtest du?','What would you like?']],'Ich möchte ein Eis, bitte.','I would like an ice cream, please.',['Ich bin müde.','Auf Wiedersehen!']),
   D('Paying 💶',[['🧑‍🍳','Das macht zwei Euro.','That is two euros.']],'Hier, bitte.','Here you go.',['Wie heißt du?','Guten Morgen!'])]}
]}
  );
})(window.KL);
