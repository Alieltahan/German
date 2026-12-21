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
   D('Paying 💶',[['🧑‍🍳','Das macht zwei Euro.','That is two euros.']],'Hier, bitte.','Here you go.',['Wie heißt du?','Guten Morgen!'])]},
 {id:'month',title:'Die Monate',sub:'January to December',emoji:'🗓️',
  w:[
   ['Januar','January','❄️','YAH-noo-ar','"J" sounds like English "y".'],
   ['Februar','February','💝','FAY-broo-ar','Long "e" like "ay".'],
   ['März','March','🌱','mairts','"ä" = "ay"; "z" = "ts".'],
   ['April','April','🌦️','ah-PRIL','Stress the end.'],
   ['Mai','May','🌸','my','"ai" = "eye": it sounds like "my".'],
   ['Juni','June','☀️','YOO-nee','"J" = "y"; "u" = "oo".'],
   ['Juli','July','🏖️','YOO-lee','"J" = "y"; "u" = "oo".'],
   ['August','August','🌻','ow-GOOST','Stress the end; "au" = "ow".'],
   ['September','September','🍂','zep-TEM-ber','"S" at the start = "z".'],
   ['Oktober','October','🎃','ok-TOH-ber','Stress the middle.'],
   ['November','November','🌫️','no-VEM-ber','"v" here sounds like English "v".'],
   ['Dezember','December','🎄','day-TSEM-ber','"z" = "ts".']].map(W),
  dialogs:[
   D('Birthday talk 🎂',[['🧒','Wann hast du Geburtstag?','When is your birthday?']],'Im Juli.','In July.',['Ich bin sieben.','Es regnet.'])]},
 {id:'season',title:'Jahreszeiten & Zeit',sub:'Seasons, today, tomorrow',emoji:'🍂',
  w:[
   ['der Frühling','spring','🌷','FRÜÜ-ling','"ü" = "ee" with kiss lips 😗'],
   ['der Sommer','summer','☀️','ZOM-mer','"S" at the start = "z".'],
   ['der Herbst','autumn','🍂','hairpst','"b" before "s" sounds like "p".'],
   ['der Winter','winter','❄️','VIN-ter','"w" = "v".'],
   ['heute','today','📍','HOY-teh','"eu" = "oy".'],
   ['morgen','tomorrow','➡️','MOR-gen','Hard "g" like in "go".'],
   ['gestern','yesterday','⬅️','GES-tern','Hard "g" like in "go".']].map(W),
  dialogs:[
   D('Favorite season 🌞',[['🧒','Welche Jahreszeit magst du?','Which season do you like?']],'Ich mag den Sommer.','I like summer.',['Ich bin müde.','Gute Nacht!'])]},
 {id:'hobby',title:'Hobbys',sub:'What I like to do',emoji:'🎨',
  w:[
   ['Ich schwimme gern.','I like swimming.','🏊','ikh SHVIM-meh gairn','"schw" = "shv".'],
   ['Ich male gern.','I like painting.','🎨','ikh MAH-leh gairn','Long "a" in "male".'],
   ['Ich lese gern.','I like reading.','📚','ikh LAY-zeh gairn','"s" between vowels = "z".'],
   ['Ich tanze gern.','I like dancing.','💃','ikh TAHN-tseh gairn','"z" = "ts".'],
   ['Ich singe gern.','I like singing.','🎤','ikh ZING-eh gairn','"s" at the start = "z".'],
   ['Ich fahre gern Fahrrad.','I like riding my bike.','🚲','ikh FAH-reh gairn FAR-raht','"fahren" is used for riding or driving.'],
   ['Ich spiele gern Fußball.','I like playing soccer.','⚽','ikh SHPEE-leh gairn FOOS-bahl','"ß" = "ss".']].map(W),
  dialogs:[
   D('Free time 🎨',[['🧒','Was machst du gern?','What do you like to do?']],'Ich schwimme gern.','I like swimming.',['Ich bin sieben.','Gute Nacht!'])]},
 {id:'st3',title:'Lesen: Ein Samstag',sub:'A short story',emoji:'📖',
  story:{title:'Ein Samstag',lines:[
   ['Heute ist Samstag.','Today is Saturday.'],
   ['Am Morgen esse ich ein Brot.','In the morning I eat a sandwich.'],
   ['Dann gehe ich in die Halle.','Then I go to the hall.'],
   ['Ich spiele Basketball mit meinem Freund.','I play basketball with my friend.'],
   ['Am Abend bin ich müde.','In the evening I am tired.']],
   qs:[['Was isst er am Morgen?','Ein Brot','Einen Apfel','Eine Pizza'],
       ['Wohin geht er?','In die Halle','In die Schule','In den Park'],
       ['Wie ist er am Abend?','Müde','Hungrig','Glücklich']]}}
]}
  );
})(window.KL);
