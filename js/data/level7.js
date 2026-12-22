/* Stage 7: the city, health, making plans and two articles about Germany. */
(function (KL) {
  const { W, D } = KL.data;

  KL.data.addLevel(
{n:7,course:2,name:'Bundesliga',en:'Pro League',emoji:'🏟️',desc:'In the city, at the doctor, making plans, messages, 2 articles',packs:[
 {id:'stadt2',title:'In der Stadt',sub:'Getting around',emoji:'🚉',
  w:[
   ['die U-Bahn','the underground','🚇','dee OO-bahn','The "h" is silent. It only makes the "a" long.'],
   ['die Straßenbahn','the tram','🚋','dee SHTRAH-sen-bahn','"ß" = sharp "ss"; "st" = "sht".'],
   ['die Ampel','the traffic light','🚦','dee AHM-pel','Say every letter clearly.'],
   ['der Stadtplan','the city map','🗺️','dair SHTAHT-plahn','"st" = "sht"; "dt" is just a "t".'],
   ['Wo ist die Haltestelle?','Where is the stop?','🚏','voh ist dee HAHL-teh-shtel-leh','"w" = "v"; "st" = "sht".'],
   ['Ich muss umsteigen.','I have to change trains.','🔄','ikh mooss OOM-shty-gen','"ei" = "eye"; "st" = "sht".']].map(W),
  dialogs:[
   D('At the station 🚉',[['🧒','Entschuldigung, wo ist der Bahnhof?','Excuse me, where is the train station?']],'Gehen Sie geradeaus, dann links.','Go straight on, then left.',['Ich hätte gern ein Brötchen.','Ich bin sieben.'])]},
 {id:'arzt2',title:'Beim Arzt',sub:'Feeling ill',emoji:'🩺',
  w:[
   ['Ich habe Kopfschmerzen.','I have a headache.','🤕','ikh HAH-beh KOPF-shmer-tsen','"pf": say p and f together; "z" = "ts".'],
   ['Mir tut der Bauch weh.','My tummy hurts.','🤢','meer toot dair bowkh vay','"au" = "ow"; "w" = "v".'],
   ['Ich bin krank.','I am ill.','🤒','ikh bin krahnk','Say the "k" hard.'],
   ['Ich habe Fieber.','I have a fever.','🌡️','ikh HAH-beh FEE-ber','"ie" = "ee".'],
   ['Du musst viel trinken und schlafen.','You must drink and sleep a lot.','🛌','doo moost feel TRIN-ken oont SHLAH-fen','"v" in "viel" = "f".'],
   ['Gute Besserung!','Get well soon!','💐','GOO-teh BES-ser-oong','"u" = "oo".']].map(W),
  dialogs:[
   D('At the doctor 🩺',[['👩‍⚕️','Was fehlt dir?','What is wrong with you?']],'Ich habe Bauchschmerzen.','I have a tummy ache.',['Ich bin ein Hund.','Ich spiele Basketball.'])]},
 {id:'treff',title:'Verabredung',sub:'Making plans with a friend',emoji:'🤝',
  w:[
   ['Hast du Lust, Basketball zu spielen?','Do you feel like playing basketball?','🏀','hahst doo loost BAHS-ket-bal tsoo SHPEE-len','"zu" = "tsoo"; "sp" = "shp".'],
   ['Wann treffen wir uns?','When shall we meet?','🤝','vahn TREF-en veer oons','"w" = "v".'],
   ['Um drei Uhr im Park.','At three o\'clock in the park.','🌳','oom dry oor im park','"ei" = "eye".'],
   ['Ich habe leider keine Zeit.','Unfortunately I have no time.','⏰','ikh HAH-beh LY-der KY-neh tsite','"z" = "ts"; "ei" = "eye".'],
   ['Das ist eine gute Idee!','That is a good idea!','💡','dahs ist EYE-neh GOO-teh ee-DAY','The stress is on the last part of "Idee".'],
   ['Bis später!','See you later!','👋','biss SHPAY-ter','"sp" = "shp"; "ä" = "ay".']].map(W),
  dialogs:[
   D('Making plans 🤝',[['🧒','Hast du morgen Zeit?','Do you have time tomorrow?']],'Ja, gern! Wann denn?','Yes, gladly! When?',['Ich heiße Tim.','Das Wetter ist schön.'])]},
 {id:'handy',title:'Handy & Nachrichten',sub:'Phones and messages',emoji:'📱',
  w:[
   ['das Handy','the mobile phone','📱','dahs HEN-dee','It looks English, but only Germans call a phone a "Handy".'],
   ['die Nachricht','the message','💬','dee NAHKH-rikht','Two different "ch" sounds: throat first, then the soft one.'],
   ['Ich schreibe dir eine Nachricht.','I am writing you a message.','✍️','ikh SHRY-beh deer EYE-neh NAHKH-rikht','"sch" = "sh"; "ei" = "eye".'],
   ['Ruf mich bitte an!','Please call me!','📞','roof mikh BIT-teh ahn','"anrufen" splits: the "an" goes to the end.'],
   ['Kannst du mir helfen?','Can you help me?','🤲','kahnst doo meer HEL-fen','"mir" sounds like "meer".'],
   ['Mein Handy ist kaputt.','My phone is broken.','🔧','mine HEN-dee ist kah-POOT','The stress is on the second part of "kaputt".']].map(W),
  dialogs:[
   D('Keeping in touch 📱',[['🧒','Schreibst du mir heute Abend?','Will you write to me tonight?']],'Ja, ich schreibe dir um sechs Uhr.','Yes, I will write to you at six.',['Ich esse einen Apfel.','Das ist mein Hund.'])]},
 {id:'art7a',title:'Artikel: Deutschland',sub:'Article 3 · Geography',emoji:'🗺️',
  story:{title:'Deutschland',lines:[
   ['Deutschland liegt in Europa.','Germany is in Europe.'],
   ['Die Hauptstadt heißt Berlin.','The capital is called Berlin.'],
   ['Im Norden gibt es die Nordsee und die Ostsee.','In the north there are the North Sea and the Baltic Sea.'],
   ['Im Süden liegen die Alpen.','In the south lie the Alps.'],
   ['Der höchste Berg ist die Zugspitze.','The highest mountain is the Zugspitze.'],
   ['Der Rhein ist ein großer Fluss.','The Rhine is a big river.'],
   ['In Deutschland leben mehr als achtzig Millionen Menschen.','More than eighty million people live in Germany.']],
   qs:[['Wie heißt die Hauptstadt?','Berlin','München','Hamburg'],
       ['Was liegt im Süden?','Die Alpen','Die Ostsee','Die Nordsee'],
       ['Was ist der Rhein?','Ein Fluss','Ein Berg','Eine Stadt']]}},
 {id:'art7b',title:'Artikel: Feste im Jahr',sub:'Article 4 · Traditions',emoji:'🎄',
  story:{title:'Feste im Jahr',lines:[
   ['Im Dezember feiern viele Familien Weihnachten.','In December many families celebrate Christmas.'],
   ['Vorher gibt es einen Adventskalender mit vierundzwanzig Türchen.','Before that there is an advent calendar with twenty-four little doors.'],
   ['Am sechsten Dezember kommt der Nikolaus.','On the sixth of December Saint Nicholas comes.'],
   ['Die Kinder stellen Stiefel vor die Tür.','The children put boots outside the door.'],
   ['Im November gehen die Kinder mit Laternen durch die Straßen.','In November the children walk through the streets with lanterns.'],
   ['Im Frühling suchen die Kinder zu Ostern bunte Eier.','In spring the children look for coloured eggs at Easter.']],
   qs:[['Wann kommt der Nikolaus?','Am sechsten Dezember','Im Sommer','An Ostern'],
       ['Was suchen die Kinder zu Ostern?','Bunte Eier','Stiefel','Laternen'],
       ['Was hat ein Adventskalender?','Türchen','Räder','Flügel']]}}
]}
  );
})(window.KL);
