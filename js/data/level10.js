/* Stage 10: getting around, money, town, travel and nature. Words from the Goethe-Institut A2 word list. */
(function (KL) {
  const { W, D } = KL.data;

  KL.data.addLevel(
{n:10,course:2,name:'Europameister',en:'European Champion',emoji:'🥇',desc:'Getting around, money, town, trips, nature, 2 listening stories',packs:[
 {id:'weg2',title:'Unterwegs',sub:'Stations and streets',emoji:'🛤️',
  w:[
   ['der Eingang','the entrance','🚪','dair INE-gahng','"ein" = in. Many: die Eingänge.'],
   ['der Ausgang','the exit','🏃','dair OWS-gahng','"aus" = out. Look for this sign! Many: die Ausgänge.'],
   ['die Brücke','the bridge','🌉','dee BRÜK-keh','"ü": say "ee" with round lips. Many: die Brücken.'],
   ['die Kreuzung','the crossroads','➕','dee KROY-tsoong','"eu" = "oy"; "z" = "ts". Many: die Kreuzungen.'],
   ['das Gleis','the platform (track)','🛤️','dahs glice','"ei" = "eye". Many: die Gleise.'],
   ['der Fahrplan','the timetable (bus, train)','🕒','dair FAHR-plahn','fahren (to go) + der Plan.'],
   ['die Autobahn','the motorway','🛣️','dee OW-toh-bahn','"au" = "ow". Many: die Autobahnen.'],
   ['das Motorrad','the motorbike','🏍️','dahs MOH-tor-raht','"d" at the end = "t". Many: die Motorräder.']].map(W),
  dialogs:[
   D('At the station 🛤️',[['👩','Wo fährt der Zug nach Berlin ab?','Where does the train to Berlin leave from?']],'Von Gleis drei.','From platform three.',['Von meiner Tante.','Mit viel Zucker.'])]},
 {id:'geld2',title:'Geld und Einkaufen',sub:'Shopping words',emoji:'💶',
  w:[
   ['das Geld','money','💶','dahs gelt','"d" at the end = "t".'],
   ['der Preis','the price','🏷️','dair price','It also means "prize". Many: die Preise.'],
   ['das Geschäft','the shop','🏪','dahs geh-SHEFT','Many: die Geschäfte.'],
   ['die Kasse','the checkout','🛒','dee KAHS-seh','You pay here. Many: die Kassen.'],
   ['die Bank','the bank','🏦','dee bahnk','It also means "bench" in the park!'],
   ['das Taschengeld','pocket money','🐷','dahs TAH-shen-gelt','die Tasche (pocket) + das Geld (money).'],
   ['das Paket','the parcel','📦','dahs pah-KAYT','Stress the end. Many: die Pakete.'],
   ['der Flohmarkt','the flea market','🧸','dair FLOH-markt','der Floh (flea) + der Markt (market).']].map(W),
  dialogs:[
   D('Pocket money 🐷',[['👧','Was kaufst du mit deinem Taschengeld?','What are you buying with your pocket money?']],'Ich kaufe einen neuen Basketball.','I am buying a new basketball.',['Ich kaufe einen Montag.','Gute Nacht!'])]},
 {id:'stadt3',title:'Mehr Orte',sub:'More places in town',emoji:'🏰',
  w:[
   ['die Bäckerei','the bakery','🥨','dee bek-eh-RYE','Stress the end; "ei" = "eye". Many: die Bäckereien.'],
   ['die Apotheke','the pharmacy','💊','dee ah-poh-TAY-keh','Look for the red letter A.'],
   ['das Rathaus','the town hall','🏛️','dahs RAHT-hows','Nothing to do with rats! Many: die Rathäuser.'],
   ['das Schloss','the castle','🏰','dahs shlos','It also means "lock". Many: die Schlösser.'],
   ['die Post','the post office','📮','dee post','Short "o".'],
   ['das Theater','the theatre','🎭','dahs tay-AH-ter','"th" = "t". Many: die Theater (no change).'],
   ['der Kiosk','the kiosk','🗞️','dair KEE-osk','A small shop for drinks and newspapers.'],
   ['das Dorf','the village','🏘️','dahs dorf','Many: die Dörfer.']].map(W),
  dialogs:[
   D('Asking the way 🏰',[['👨‍🦳','Entschuldigung, wo ist die Post?','Excuse me, where is the post office?']],'Neben dem Rathaus.','Next to the town hall.',['Im Müsli.','Um halb neun.'])]},
 {id:'reise2',title:'Auf Reisen',sub:'Trips and travel',emoji:'🧳',
  w:[
   ['der Ausflug','the day trip','🧺','dair OWS-flook','"g" at the end = "k". Many: die Ausflüge.'],
   ['das Gepäck','the luggage','🧳','dahs geh-PEK','Always singular.'],
   ['der Ausweis','the ID card','🪪','dair OWS-vice','"w" = "v". Many: die Ausweise.'],
   ['das Ausland','abroad','🌍','dahs OWS-lahnt','aus (out) + das Land (country).'],
   ['die Grenze','the border','🚧','dee GREN-tseh','"z" = "ts". Many: die Grenzen.'],
   ['die Jugendherberge','the youth hostel','🛏️','dee YOO-gent-hair-bair-geh','A cheap place to sleep on class trips.'],
   ['die Postkarte','the postcard','🏞️','dee POST-kar-teh','Many: die Postkarten.'],
   ['die Briefmarke','the stamp','✉️','dee BREEF-mar-keh','der Brief (letter) + die Marke. Many: die Briefmarken.']].map(W),
  dialogs:[
   D('Class trip 🛏️',[['👩','Wo schlaft ihr auf der Reise?','Where do you all sleep on the trip?']],'In einer Jugendherberge.','In a youth hostel.',['In einer Briefmarke.','Ich bin satt.'])]},
 {id:'tun4',title:'Einsteigen, bitte!',sub:'Travel and shopping verbs',emoji:'🚌',
  w:[
   ['einsteigen','to get on','🚌','INE-shty-gen','It splits: Ich steige ein.'],
   ['aussteigen','to get off','🚏','OWS-shty-gen','It splits: Ich steige aus.'],
   ['bezahlen','to pay','💳','beh-TSAH-len','ich bezahle, er bezahlt'],
   ['verkaufen','to sell','🏷️','fer-KOW-fen','"v" = "f". Opposite: kaufen (to buy).'],
   ['bestellen','to order','📝','beh-SHTEL-len','Ich bestelle eine Pizza.'],
   ['mitnehmen','to take along','🎒','MIT-nay-men','It splits: Ich nehme den Ball mit.'],
   ['zurückkommen','to come back','🔙','tsoo-RÜK-kom-men','It splits: Ich komme um fünf zurück.'],
   ['besichtigen','to visit (a sight)','📸','beh-ZIKH-ti-gen','For places, not people: Wir besichtigen das Schloss.']].map(W),
  dialogs:[
   D('On the bus 🚌',[['👦','Wo müssen wir aussteigen?','Where do we have to get off?']],'An der nächsten Haltestelle.','At the next stop.',['In der nächsten Suppe.','Im Januar.'])]},
 {id:'umwelt2',title:'Unsere Umwelt',sub:'Nature and the planet',emoji:'🌱',
  w:[
   ['die Umwelt','the environment','♻️','dee OOM-velt','um (around) + die Welt (world).'],
   ['die Welt','the world','🌍','dee velt','"w" = "v". Many: die Welten.'],
   ['der Regen','the rain','🌧️','dair RAY-gen','The verb: Es regnet.'],
   ['das Feuer','the fire','🔥','dahs FOY-er','"eu" = "oy".'],
   ['das Holz','the wood','🪵','dahs holts','"z" = "ts".'],
   ['die Pflanze','the plant','🌱','dee PFLAHN-tseh','Say "p" and "f" together. Many: die Pflanzen.'],
   ['die Wiese','the meadow','🌼','dee VEE-zeh','"w" = "v"; "s" = "z". Many: die Wiesen.'],
   ['der Müll','the rubbish','🗑️','dair mül','"ü": say "ee" with round lips. Always singular.']].map(W),
  dialogs:[
   D('Help the planet ♻️',[['🧑‍🏫','Was machst du für die Umwelt?','What do you do for the environment?']],'Ich werfe den Müll in den Mülleimer.','I throw the rubbish in the bin.',['Ich werfe den Müll auf die Wiese.','Ich heiße Anna.'])]},
 {id:'wo2',title:'Wo genau?',sub:'Place words',emoji:'📍',
  w:[
   ['oben','up, at the top','⬆️','OH-ben','Opposite: unten.'],
   ['unten','down, at the bottom','⬇️','OON-ten','Opposite: oben.'],
   ['vorn','at the front','▶️','forn','"v" = "f". Opposite: hinten.'],
   ['hinten','at the back','◀️','HIN-ten','Opposite: vorn.'],
   ['drinnen','indoors','🏠','DRIN-nen','Opposite: draußen.'],
   ['draußen','outdoors','🌳','DROW-sen','"au" = "ow"; "ß" = "ss".'],
   ['neben','next to','👫','NAY-ben','Er sitzt neben mir.'],
   ['zwischen','between','↔️','TSVISH-en','"z" = "ts"; "w" = "v".']].map(W),
  dialogs:[
   D('Hide and seek 📍',[['👧','Bist du oben oder unten?','Are you upstairs or downstairs?']],'Ich bin oben, neben dem Schrank.','I am upstairs, next to the cupboard.',['Ich bin gestern.','Ich bin lecker.'])]},
 {id:'wiewort3',title:'Offen oder geschlossen?',sub:'Describing places',emoji:'🚪',
  w:[
   ['offen','open','🔓','OF-fen','Short "o".'],
   ['geschlossen','closed','🔒','geh-SHLOS-sen','You see it on shop doors.'],
   ['frei','free','🟢','fry','Ist der Platz frei? (Is this seat free?)'],
   ['besetzt','taken, busy','🔴','beh-ZETST','For seats, toilets and phone lines.'],
   ['bequem','comfortable','🛋️','beh-KVAYM','"qu" = "kv".'],
   ['modern','modern','🏙️','moh-DAIRN','Stress the end.'],
   ['hübsch','pretty','🌸','hüpsh','"b" sounds like "p" here.'],
   ['hässlich','ugly','👹','HES-likh','Soft "ch". Nice for monsters, rude for people!']].map(W),
  dialogs:[
   D('On the train 🟢',[['👵','Ist der Platz hier frei?','Is this seat free?']],'Ja, bitte, setzen Sie sich!','Yes, please sit down!',['Ja, der Platz ist sauer.','Nein, danke, ich bin satt.'])]},
 {id:'hoer10a',title:'Hören: Am Bahnhof',sub:'Listening story 3 · A trip',emoji:'🚉',
  story:{title:'Am Bahnhof',listen:true,lines:[
   ['Heute macht die Klasse einen Ausflug.','Today the class is going on a day trip.'],
   ['Alle treffen sich um acht Uhr am Bahnhof.','Everyone meets at the station at eight o\'clock.'],
   ['Der Zug fährt von Gleis fünf.','The train leaves from platform five.'],
   ['Aber wo ist Tim? Er kommt zu spät!','But where is Tim? He is late!'],
   ['Tim rennt schnell und steigt als Letzter ein.','Tim runs fast and gets on last.'],
   ['Dann besichtigen sie zusammen ein altes Schloss.','Then they visit an old castle together.']],
   qs:[['Wann treffen sich alle?','Um acht Uhr','Um fünf Uhr','Um drei Uhr'],
       ['Von welchem Gleis fährt der Zug?','Von Gleis fünf','Von Gleis zwei','Von Gleis acht'],
       ['Was besichtigen sie?','Ein Schloss','Ein Museum','Eine Kirche']]}},
 {id:'hoer10b',title:'Hören: Auf dem Flohmarkt',sub:'Listening story 4 · Shopping',emoji:'🧸',
  story:{title:'Auf dem Flohmarkt',listen:true,lines:[
   ['Mia und ihr Bruder verkaufen heute alte Spielsachen.','Mia and her brother are selling old toys today.'],
   ['Der Flohmarkt ist auf der Wiese neben dem Rathaus.','The flea market is on the meadow next to the town hall.'],
   ['Eine Frau kauft den Teddy für zwei Euro.','A woman buys the teddy for two euros.'],
   ['Ein Junge möchte das Puzzle haben.','A boy would like to have the puzzle.'],
   ['Am Ende haben sie zwölf Euro.','At the end they have twelve euros.'],
   ['Mit dem Geld kaufen sie einen neuen Ball.','With the money they buy a new ball.']],
   qs:[['Was kauft die Frau?','Den Teddy','Das Puzzle','Den Ball'],
       ['Wie viel Geld haben sie am Ende?','Zwölf Euro','Zwei Euro','Zwanzig Euro'],
       ['Was kaufen sie mit dem Geld?','Einen neuen Ball','Ein Eis','Eine Gitarre']]}}
]}
  );
})(window.KL);
