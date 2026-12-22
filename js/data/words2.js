/* More A2 words for Level 2: 12 packs of 8 words, chosen from the Goethe-Institut A2 word list (Fit in Deutsch 2).
   They are placed before the articles of their stage. "Many:" in a tip is the plural. */
(function (KL) {
  const { W, D } = KL.data;

  function addPacks(n, packs) {
    const list = KL.data.levels.find((L) => L.n === n).packs;
    const at = list.findIndex((p) => p.story);
    list.splice(at < 0 ? list.length : at, 0, ...packs);
  }

  addPacks(6, [
 {id:'tisch2',title:'Am Tisch',sub:'Plates, cups and cutlery',emoji:'🍽️',
  w:[
   ['der Teller','the plate','🍽️','dair TEL-er','Many: die Teller (no change).'],
   ['die Tasse','the cup','☕','dee TAHS-seh','Many: die Tassen.'],
   ['das Glas','the glass','🥛','dahs glahs','Long "a". Many: die Gläser.'],
   ['die Gabel','the fork','🍴','dee GAH-bel','Many: die Gabeln.'],
   ['das Messer','the knife','🔪','dahs MES-ser','Many: die Messer (no change).'],
   ['der Löffel','the spoon','🥄','dair LÖF-fel','"ö": say "e" with round lips. Many: die Löffel.'],
   ['die Flasche','the bottle','🍼','dee FLAH-sheh','"sch" = "sh". Many: die Flaschen.'],
   ['der Kühlschrank','the fridge','🧊','dair KÜL-shrahnk','"ü": say "ee" with round lips. Many: die Kühlschränke.']].map(W),
  dialogs:[
   D('Setting the table 🍽️',[['👩','Was brauchen wir für die Suppe?','What do we need for the soup?']],'Wir brauchen Teller und Löffel.','We need plates and spoons.',['Der Zug kommt um drei.','Ich habe Fieber.'])]},
 {id:'essen2',title:'Noch mehr Essen',sub:'More food and drink',emoji:'🍝',
  w:[
   ['die Suppe','the soup','🍲','dee ZOOP-peh','"s" at the start = "z". Many: die Suppen.'],
   ['der Salat','the salad','🥗','dair zah-LAHT','The stress is on the second part. Many: die Salate.'],
   ['das Fleisch','the meat','🥩','dahs flysh','"ei" = "eye"; "sch" = "sh".'],
   ['das Würstchen','the little sausage','🌭','dahs VÜRST-khen','"w" = "v". Many: die Würstchen (no change).'],
   ['die Butter','the butter','🧈','dee BOOT-ter','Short "u" like in "put".'],
   ['die Nudeln','the pasta','🍝','dee NOO-deln','Long "u". One of them is "die Nudel".'],
   ['die Schokolade','the chocolate','🍫','dee shoh-koh-LAH-deh','The stress is on "la".'],
   ['der Saft','the juice','🧃','dair zahft','"s" at the start = "z". Many: die Säfte.']].map(W),
  dialogs:[
   D('Lunch time 🍝',[['👨','Möchtest du Suppe oder Nudeln?','Would you like soup or pasta?']],'Nudeln, bitte! Und einen Saft.','Pasta, please! And a juice.',['Ich gehe ins Bett.','Mein Onkel heißt Paul.'])]},
 {id:'rucks',title:'Im Rucksack',sub:'Things for school',emoji:'✏️',
  w:[
   ['der Rucksack','the backpack','🎒','dair ROOK-zahk','The "s" inside = "z". Many: die Rucksäcke.'],
   ['der Bleistift','the pencil','✏️','dair BLY-shtift','"ei" = "eye"; "st" = "sht". Many: die Bleistifte.'],
   ['der Kugelschreiber','the ballpoint pen','🖊️','dair KOO-gel-shry-ber','People also say "der Kuli" for short.'],
   ['die Schere','the scissors','✂️','dee SHAY-reh','In German it is just one: die Schere. Many: die Scheren.'],
   ['das Papier','the paper','📄','dahs pah-PEER','"ie" = "ee". The stress is on the second part.'],
   ['das Wörterbuch','the dictionary','📖','dahs VÖR-ter-bookh','"Wörter" (words) + "Buch" (book). Many: die Wörterbücher.'],
   ['der Computer','the computer','💻','dair kom-PYOO-ter','Almost like in English. Many: die Computer.'],
   ['die Landkarte','the map','🗺️','dee LAHNT-kar-teh','"d" at the end of "Land" = "t". Many: die Landkarten.']].map(W),
  dialogs:[
   D('In class ✏️',[['🧒','Hast du einen Bleistift für mich?','Do you have a pencil for me?']],'Ja, hier ist einer.','Yes, here is one.',['Nein, ich bin neun.','Wir fahren ans Meer.'])]},
 {id:'fam2',title:'Familie und Nachbarn',sub:'More people around me',emoji:'👪',
  w:[
   ['die Eltern','the parents','👫','dee EL-tern','This word is always plural.'],
   ['die Großeltern','the grandparents','👵👴','dee GROHS-el-tern','"groß" + "Eltern". Always plural.'],
   ['der Onkel','the uncle','👨','dair ON-kel','Many: die Onkel (no change).'],
   ['die Tante','the aunt','👩','dee TAHN-teh','Many: die Tanten.'],
   ['der Cousin','the cousin (boy)','👦','dair koo-ZENG','A French word: the "n" is said through the nose. Many: die Cousins.'],
   ['die Cousine','the cousin (girl)','👧','dee koo-ZEE-neh','Many: die Cousinen.'],
   ['der Nachbar','the neighbour','🏘️','dair NAHKH-bar','"ch" = the throat sound. Many: die Nachbarn.'],
   ['das Kind','the child','🧒','dahs kint','"d" at the end = "t". Many: die Kinder.']].map(W),
  dialogs:[
   D('My family 👪',[['🧒','Wer ist das auf dem Foto?','Who is that in the photo?']],'Das ist meine Tante.','That is my aunt.',['Das ist ein Kühlschrank.','Das macht drei Euro.'])]}
  ]);

  addPacks(7, [
 {id:'orte2',title:'Orte in der Stadt',sub:'Places to go',emoji:'🏛️',
  w:[
   ['der Supermarkt','the supermarket','🛒','dair ZOO-per-markt','"s" at the start = "z". Many: die Supermärkte.'],
   ['das Schwimmbad','the swimming pool','🏊','dahs SHVIM-baht','"schw" = "shv"; "d" at the end = "t". Many: die Schwimmbäder.'],
   ['das Kino','the cinema','🎬','dahs KEE-noh','Many: die Kinos.'],
   ['das Krankenhaus','the hospital','🏥','dahs KRAHN-ken-hows','"krank" (ill) + "Haus". Many: die Krankenhäuser.'],
   ['die Bibliothek','the library','📚','dee bib-lee-oh-TAYK','"th" = "t". Many: die Bibliotheken.'],
   ['der Spielplatz','the playground','🛝','dair SHPEEL-plahts','"sp" = "shp"; "tz" = "ts". Many: die Spielplätze.'],
   ['das Museum','the museum','🏛️','dahs moo-ZAY-oom','Many: die Museen.'],
   ['die Kirche','the church','⛪','dee KEER-kheh','Soft "ch". Many: die Kirchen.']].map(W),
  dialogs:[
   D('What shall we do? 🎬',[['🧒','Gehen wir ins Kino oder ins Schwimmbad?','Shall we go to the cinema or to the pool?']],'Lieber ins Schwimmbad!','I would rather go to the pool!',['Meine Suppe ist heiß.','Er trägt eine Brille.'])]},
 {id:'natur2',title:'In der Natur',sub:'Sky, forest and beach',emoji:'🌲',
  w:[
   ['der Wald','the forest','🌲','dair vahlt','"w" = "v"; "d" at the end = "t". Many: die Wälder.'],
   ['die Blume','the flower','🌼','dee BLOO-meh','Many: die Blumen.'],
   ['der Himmel','the sky','🌤️','dair HIM-mel','It also means "heaven".'],
   ['der Mond','the moon','🌙','dair mohnt','Long "o"; "d" at the end = "t".'],
   ['die Wolke','the cloud','☁️','dee VOL-keh','"w" = "v". Many: die Wolken.'],
   ['der Schnee','the snow','❄️','dair shnay','"sch" = "sh"; "ee" = "ay".'],
   ['die Insel','the island','🏝️','dee IN-zel','"s" before a vowel = "z". Many: die Inseln.'],
   ['der Strand','the beach','🏖️','dair shtrahnt','"st" = "sht"; "d" at the end = "t". Many: die Strände.']].map(W),
  dialogs:[
   D('Look up! 🌙',[['👵','Was siehst du am Himmel?','What do you see in the sky?']],'Ich sehe den Mond und eine Wolke.','I see the moon and a cloud.',['Ich brauche eine Gabel.','Ich bin im Supermarkt.'])]},
 {id:'koerper3',title:'Von Kopf bis Fuß',sub:'More body words',emoji:'👂',
  w:[
   ['das Ohr','the ear','👂','dahs ohr','The "h" is silent. Many: die Ohren.'],
   ['der Zahn','the tooth','🦷','dair tsahn','"z" = "ts". Many: die Zähne.'],
   ['die Zahnspange','the braces','😬','dee TSAHN-shpahng-eh','"Zahn" (tooth) + "Spange" (clip).'],
   ['die Haare','the hair','💇','dee HAH-reh','German uses the plural: Meine Haare sind kurz.'],
   ['das Gesicht','the face','🙂','dahs geh-ZIKHT','Soft "ch". Many: die Gesichter.'],
   ['der Finger','the finger','☝️','dair FING-er','"ng" as in "singer", no hard "g". Many: die Finger.'],
   ['der Hals','the neck, the throat','🦒','dair hahls','One word for both! "Halsschmerzen" is a sore throat.'],
   ['das Herz','the heart','❤️','dahs hairts','"z" = "ts". Many: die Herzen.']].map(W),
  dialogs:[
   D('At the dentist 🦷',[['👩‍⚕️','Wo tut es weh?','Where does it hurt?']],'Hier, dieser Zahn tut weh.','Here, this tooth hurts.',['Hier ist das Kino.','Heute ist Freitag.'])]},
 {id:'gegen2',title:'Gegenteile',sub:'Four pairs of opposites',emoji:'↔️',
  w:[
   ['laut','loud','🔊','lowt','"au" = "ow". Opposite: leise.'],
   ['leise','quiet','🤫','LY-zeh','"ei" = "eye"; "s" = "z". Opposite: laut.'],
   ['sauber','clean','✨','ZOW-ber','"s" at the start = "z". Opposite: schmutzig.'],
   ['schmutzig','dirty','🐖','SHMOO-tsikh','"tz" = "ts". Opposite: sauber.'],
   ['nass','wet','💦','nahs','Short "a". Opposite: trocken.'],
   ['trocken','dry','🏜️','TROK-en','Short "o". Opposite: nass.'],
   ['voll','full','🔋','fol','"v" = "f". Opposite: leer.'],
   ['leer','empty','🪫','layr','"ee" = "ay". Opposite: voll.']].map(W),
  dialogs:[
   D('After the game 🏀',[['👩','Warum ist dein Trikot so schmutzig?','Why is your jersey so dirty?']],'Es hat geregnet und der Platz war nass.','It rained and the court was wet.',['Mein Glas ist leer.','Die Musik ist zu laut.'])]}
  ]);

  addPacks(8, [
 {id:'tun1',title:'Suchen und finden',sub:'Useful verbs 1',emoji:'🔍',
  w:[
   ['suchen','to look for','🔍','ZOO-khen','"ch" = the throat sound. Ich suche meinen Ball.'],
   ['finden','to find','🥳','FIN-den','Ich finde den Ball. Past: gefunden.'],
   ['verlieren','to lose','😩','fer-LEE-ren','"v" = "f". Past: verloren. For games too!'],
   ['öffnen','to open','🔓','ÖF-nen','"ö": say "e" with round lips. Ich öffne die Tür.'],
   ['schließen','to close','🔒','SHLEE-sen','"ß" = sharp "ss". Ich schließe das Fenster.'],
   ['warten','to wait','⏳','VAR-ten','"w" = "v". Warte bitte!'],
   ['bringen','to bring','📦','BRING-en','Past: gebracht. Ich bringe den Ball.'],
   ['zeigen','to show','👉','TSY-gen','"z" = "ts"; "ei" = "eye". Zeig mal!']].map(W),
  dialogs:[
   D('Where is it? 🔍',[['👩','Was suchst du?','What are you looking for?']],'Ich suche meine Schuhe.','I am looking for my shoes.',['Ich bin zehn Jahre alt.','Ja, sehr gern!'])]},
 {id:'tun2',title:'Kochen, bauen, wandern',sub:'Useful verbs 2',emoji:'🧱',
  w:[
   ['kochen','to cook','🧑‍🍳','KOKH-en','"ch" = the throat sound. Papa kocht Nudeln.'],
   ['bauen','to build','🧱','BOW-en','"au" = "ow" as in "cow". Ich baue ein Haus.'],
   ['zeichnen','to draw','🖍️','TSYKH-nen','"z" = "ts"; soft "ch". Ich zeichne einen Hund.'],
   ['reparieren','to repair','🔧','reh-pah-REE-ren','"ie" = "ee". Oma repariert das Fahrrad.'],
   ['reiten','to ride a horse','🏇','RY-ten','Only for animals. For a bike, say "fahren".'],
   ['wandern','to hike','🥾','VAHN-dern','"w" = "v". Wir wandern im Wald.'],
   ['aufräumen','to tidy up','🧹','OWF-roy-men','"äu" = "oy". It splits: Ich räume mein Zimmer auf.'],
   ['einkaufen','to go shopping','🛍️','INE-kow-fen','It splits: Wir kaufen heute ein.']].map(W),
  dialogs:[
   D('Saturday 🧹',[['👨','Kannst du bitte dein Zimmer aufräumen?','Can you tidy your room, please?']],'Ja, ich räume es gleich auf.','Yes, I will tidy it in a moment.',['Nein, das ist mein Onkel.','Ja, der Mond ist schön.'])]},
 {id:'wieoft',title:'Wie oft? Wann?',sub:'Always, sometimes, never',emoji:'🔁',
  w:[
   ['immer','always','♾️','IM-mer','Ich spiele immer am Montag.'],
   ['oft','often','🔁','oft','Short "o". Ich lese oft.'],
   ['manchmal','sometimes','🎲','MAHNKH-mahl','Soft "ch". Manchmal regnet es.'],
   ['nie','never','🚫','nee','"ie" = "ee". Ich bin nie zu spät!'],
   ['jetzt','now','⏰','yetst','"j" = "y". Jetzt spielen wir.'],
   ['bald','soon','🔜','bahlt','"d" at the end = "t". Bald ist Sommer.'],
   ['zuerst','first (of all)','1️⃣','tsoo-AIRST','"z" = "ts". Zuerst esse ich, dann spiele ich.'],
   ['übermorgen','the day after tomorrow','⏭️','Ü-ber-mor-gen','"über" (over) + "morgen" (tomorrow).']].map(W),
  dialogs:[
   D('How often? 🔁',[['🧑‍🏫','Wie oft trainierst du?','How often do you practise?']],'Ich trainiere zweimal pro Woche.','I practise twice a week.',['Ich trainiere mit dem Löffel.','Am Strand ist es warm.'])]},
 {id:'wiewort',title:'Wie ist das?',sub:'Describing things and people',emoji:'🤩',
  w:[
   ['einfach','easy, simple','😌','INE-fahkh','"ei" = "eye"; "ch" = the throat sound.'],
   ['schwierig','difficult','🧩','SHVEE-rikh','"schw" = "shv"; "ig" at the end = "ikh".'],
   ['gefährlich','dangerous','⚠️','geh-FAIR-likh','Soft "ch" at the end.'],
   ['vorsichtig','careful','🦺','FOR-zikh-tikh','"v" = "f". Sei vorsichtig! = Be careful!'],
   ['wichtig','important','❗','VIKH-tikh','"w" = "v". Two soft "ch" sounds.'],
   ['spannend','exciting','🤩','SHPAHN-nent','"sp" = "shp"; "d" at the end = "t".'],
   ['pünktlich','on time','⏱️','PÜNKT-likh','"Punkt" (dot) is hiding inside!'],
   ['berühmt','famous','🌟','beh-RÜMT','The "h" is silent; long "ü".']].map(W),
  dialogs:[
   D('The match 🤩',[['🧒','Wie war das Spiel?','How was the game?']],'Es war sehr spannend!','It was very exciting!',['Es war ein Bleistift.','Es ist Viertel nach zwei.'])]}
  ]);
})(window.KL);
