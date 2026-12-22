/* Stage 9: home, breakfast, clothes, classroom, people and fun. Words from the Goethe-Institut A2 word list
   (Fit in Deutsch 2). "Many:" in a tip is the plural. listen:true = a story he hears before he may read it. */
(function (KL) {
  const { W, D } = KL.data;

  KL.data.addLevel(
{n:9,course:2,name:'EuroLeague',en:'EuroLeague',emoji:'🌟',desc:'Home, breakfast, clothes, people, fun and games, 2 listening stories',packs:[
 {id:'wohn2',title:'Unsere Wohnung',sub:'Parts of a home',emoji:'🏢',
  w:[
   ['die Wohnung','the flat','🏢','dee VOH-noong','"w" = "v". Many: die Wohnungen.'],
   ['der Keller','the cellar','🕸️','dair KEL-er','Many: die Keller (no change).'],
   ['das Dach','the roof','🏠','dahs dakh','"ch" is rough here. Many: die Dächer.'],
   ['die Treppe','the stairs','🪜','dee TREP-peh','One word for the whole staircase. Many: die Treppen.'],
   ['der Balkon','the balcony','🌇','dair bal-KONG','Many Germans say "bal-KOHN". Both are fine.'],
   ['der Schrank','the cupboard','🗄️','dair shrahnk','"sch" = "sh". Many: die Schränke.'],
   ['der Teppich','the carpet','🟫','dair TEP-pikh','Soft "ch" at the end. Many: die Teppiche.'],
   ['der Schlüssel','the key','🔑','dair SHLÜS-sel','"ü": say "ee" with round lips. Many: die Schlüssel (no change).']].map(W),
  dialogs:[
   D('At the front door 🔑',[['👨','Wo ist der Schlüssel?','Where is the key?']],'Er liegt auf der Treppe.','It is lying on the stairs.',['Ich habe Hunger.','Heute ist Montag.'])]},
 {id:'frueh2',title:'Das Frühstück',sub:'On the breakfast table',emoji:'🥣',
  w:[
   ['das Frühstück','breakfast','🍳','dahs FRÜ-shtük','Both "ü" need round lips; "st" = "sht".'],
   ['die Marmelade','the jam','🍓','dee mar-meh-LAH-deh','It means any jam, not only orange. Stress "la".'],
   ['der Joghurt','the yoghurt','🥛','dair YOH-goort','"j" = "y".'],
   ['das Müsli','the muesli','🥣','dahs MÜS-lee','"ü": say "ee" with round lips.'],
   ['der Zucker','the sugar','🍬','dair TSOOK-er','"z" = "ts".'],
   ['das Salz','the salt','🧂','dahs zahlts','"s" at the start = "z"; "z" at the end = "ts".'],
   ['der Reis','the rice','🍚','dair rice','It sounds just like English "rice"!'],
   ['die Torte','the cream cake','🎂','dee TOR-teh','Many: die Torten.']].map(W),
  dialogs:[
   D('Breakfast 🥣',[['👩','Was isst du zum Frühstück?','What do you eat for breakfast?']],'Ich esse Müsli mit Joghurt.','I eat muesli with yoghurt.',['Ich schlafe im Keller.','Der Bus ist gelb.'])]},
 {id:'kleid2',title:'Im Kleiderschrank',sub:'More clothes',emoji:'👗',
  w:[
   ['das Kleid','the dress','👗','dahs klite','"ei" = "eye"; "d" at the end = "t". Many: die Kleider.'],
   ['das Hemd','the shirt','👔','dahs hemt','"d" at the end = "t". Many: die Hemden.'],
   ['der Pullover','the jumper','🧶','dair poo-LOH-ver','Many: die Pullover (no change).'],
   ['der Mantel','the coat','🧥','dair MAHN-tel','Many: die Mäntel.'],
   ['die Jeans','the jeans','👖','dee jeenz','Like in English.'],
   ['die Bluse','the blouse','👚','dee BLOO-zeh','The "s" = "z". Many: die Blusen.'],
   ['der Ring','the ring','💍','dair ring','Many: die Ringe.'],
   ['der Ohrring','the earring','✨','dair OHR-ring','das Ohr (ear) + der Ring. Many: die Ohrringe.']].map(W),
  dialogs:[
   D('It is cold outside ❄️',[['👩','Es ist kalt. Was ziehst du an?','It is cold. What are you putting on?']],'Ich ziehe den Mantel an.','I am putting on the coat.',['Ich trinke den Pullover.','Um halb acht.'])]},
 {id:'klasse2',title:'In der Klasse',sub:'Lessons and learning',emoji:'🏫',
  w:[
   ['die Klasse','the class','🏫','dee KLAHS-seh','Many: die Klassen.'],
   ['der Unterricht','the lessons','🧑‍🏫','dair OON-ter-rikht','Stress the first part.'],
   ['der Radiergummi','the rubber (eraser)','🧽','dair rah-DEER-goo-mee','Many: die Radiergummis.'],
   ['der Taschenrechner','the calculator','🧮','dair TAH-shen-rekh-ner','die Tasche (pocket) + rechnen (to calculate).'],
   ['das Wort','the word','🔤','dahs vort','"w" = "v". Many: die Wörter.'],
   ['die Sprache','the language','🗣️','dee SHPRAH-kheh','"sp" = "shp"; rough "ch". Many: die Sprachen.'],
   ['der Fehler','the mistake','❌','dair FAY-ler','Many: die Fehler (no change).'],
   ['das Zeugnis','the school report','📄','dahs TSOYK-nis','"z" = "ts"; "eu" = "oy". Many: die Zeugnisse.']].map(W),
  dialogs:[
   D('A mistake ❌',[['🧒','Oh nein, ich habe einen Fehler gemacht!','Oh no, I made a mistake!']],'Kein Problem. Hier ist ein Radiergummi.','No problem. Here is a rubber.',['Der Mantel ist blau.','Ich esse gern Reis.'])]},
 {id:'leute2',title:'Leute',sub:'Who is that?',emoji:'👥',
  w:[
   ['der Mann','the man','👨','dair mahn','Many: die Männer.'],
   ['die Frau','the woman','👩','dee frow','"au" = "ow". Many: die Frauen.'],
   ['die Leute','people','👥','dee LOY-teh','"eu" = "oy". This word is always plural.'],
   ['der Gast','the guest','🛎️','dair gahst','Many: die Gäste.'],
   ['der Mitschüler','the classmate (boy)','🎒','dair MIT-shü-ler','A girl: die Mitschülerin.'],
   ['die Ärztin','the doctor (woman)','👩‍⚕️','dee ERTS-tin','A man: der Arzt.'],
   ['der Musiker','the musician','🎻','dair MOO-zee-ker','A woman: die Musikerin.'],
   ['der Tourist','the tourist','📸','dair too-RIST','A woman: die Touristin.']].map(W),
  dialogs:[
   D('At the party 👥',[['🧒','Wer ist die Frau dort?','Who is the woman there?']],'Das ist unsere Ärztin.','That is our doctor.',['Das ist ein Teppich.','Ja, sehr lecker!'])]},
 {id:'spass2',title:'Spiel und Spaß',sub:'Games, music and the circus',emoji:'🎪',
  w:[
   ['das Puzzle','the jigsaw puzzle','🧩','dahs POO-zel','Many: die Puzzles.'],
   ['das Rätsel','the riddle','🕵️','dahs RET-sel','Long "ä". Many: die Rätsel (no change).'],
   ['der Witz','the joke','😂','dair vits','"w" = "v"; "tz" = "ts". Many: die Witze.'],
   ['der Zirkus','the circus','🎪','dair TSEER-koos','"z" = "ts".'],
   ['das Zelt','the tent','⛺','dahs tselt','"z" = "ts". Many: die Zelte.'],
   ['die Gitarre','the guitar','🎸','dee gee-TAH-reh','Hard "g". Many: die Gitarren.'],
   ['das Klavier','the piano','🎹','dahs klah-VEER','"v" = "v" in this word. Many: die Klaviere.'],
   ['das Quiz','the quiz','❓','dahs kvis','"qu" = "kv".']].map(W),
  dialogs:[
   D('Music 🎸',[['👧','Spielst du ein Instrument?','Do you play an instrument?']],'Ja, ich spiele Gitarre.','Yes, I play the guitar.',['Nein, ich bin ein Zelt.','Das kostet zwei Euro.'])]},
 {id:'tun3',title:'Jeden Tag',sub:'Everyday verbs',emoji:'🚿',
  w:[
   ['duschen','to have a shower','🚿','DOO-shen','ich dusche, er duscht'],
   ['sitzen','to sit','🪑','ZIT-sen','ich sitze, er sitzt'],
   ['tragen','to carry, to wear','🛍️','TRAH-gen','ich trage, er trägt'],
   ['schneiden','to cut','✂️','SHNY-den','ich schneide, er schneidet'],
   ['telefonieren','to talk on the phone','📞','tay-leh-foh-NEE-ren','ich telefoniere, er telefoniert'],
   ['fernsehen','to watch TV','📺','FAIRN-zay-en','It splits: Ich sehe fern.'],
   ['klingeln','to ring','🔔','KLING-eln','Das Telefon klingelt.'],
   ['wecken','to wake someone up','⏰','VEK-ken','Mama weckt mich um sieben Uhr.']].map(W),
  dialogs:[
   D('In the evening 📺',[['👦','Was machst du am Abend?','What do you do in the evening?']],'Zuerst dusche ich, dann sehe ich fern.','First I have a shower, then I watch TV.',['Der Zucker ist süß.','Sie ist meine Tante.'])]},
 {id:'wiewort2',title:'Jung, neu, süß',sub:'More describing words',emoji:'🍋',
  w:[
   ['jung','young','👶','yoong','"j" = "y". Opposite: alt.'],
   ['neu','new','🆕','noy','"eu" = "oy". Opposite: alt.'],
   ['süß','sweet','🍭','züs','"ü": say "ee" with round lips. It also means "cute".'],
   ['sauer','sour','🍋','ZOW-er','A person who is "sauer" is cross!'],
   ['dick','thick, fat','🐘','dik','Opposite: dünn. Kind for things and animals, rude for people.'],
   ['dünn','thin','📏','dün','"ü": say "ee" with round lips.'],
   ['lang','long','🦒','lahng','Opposite: kurz.'],
   ['frisch','fresh','🥬','frish','"sch" = "sh".']].map(W),
  dialogs:[
   D('Tasting 🍋',[['👨','Wie schmeckt die Zitrone?','How does the lemon taste?']],'Sie ist sehr sauer!','It is very sour!',['Sie ist sehr jung!','Sie ist im Kino.'])]},
 {id:'hoer9a',title:'Hören: Der Schlüssel ist weg',sub:'Listening story 1 · At home',emoji:'🎧',
  story:{title:'Der Schlüssel ist weg',listen:true,lines:[
   ['Papa sucht seinen Schlüssel.','Dad is looking for his key.'],
   ['Er sucht in der Küche und im Schrank.','He looks in the kitchen and in the cupboard.'],
   ['Dann sucht er unter dem Teppich.','Then he looks under the carpet.'],
   ['Max hilft und schaut in den Kühlschrank.','Max helps and looks in the fridge.'],
   ['Da liegt der Schlüssel, neben der Marmelade!','There is the key, next to the jam!'],
   ['Alle lachen, und Papa sagt: „Danke, Max!“','Everyone laughs, and Dad says: "Thank you, Max!"']],
   qs:[['Was sucht Papa?','Den Schlüssel','Den Ball','Die Lampe'],
       ['Wer hilft Papa?','Max','Oma','Der Trainer'],
       ['Wo liegt der Schlüssel?','Im Kühlschrank','Im Keller','Auf dem Dach']]}},
 {id:'hoer9b',title:'Hören: Im Zirkus',sub:'Listening story 2 · A day out',emoji:'🎪',
  story:{title:'Im Zirkus',listen:true,lines:[
   ['Am Sonntag geht Anna mit Opa in den Zirkus.','On Sunday Anna goes to the circus with Grandpa.'],
   ['Das Zelt ist groß und bunt.','The tent is big and colourful.'],
   ['Ein Mann erzählt lustige Witze.','A man tells funny jokes.'],
   ['Eine Frau spielt Klavier, und ein Hund tanzt.','A woman plays the piano, and a dog dances.'],
   ['Anna findet den Hund am besten.','Anna likes the dog best.'],
   ['Nach dem Zirkus essen sie ein Eis.','After the circus they eat an ice cream.']],
   qs:[['Mit wem geht Anna in den Zirkus?','Mit Opa','Mit Mama','Mit Tom'],
       ['Was macht der Hund?','Er tanzt','Er schläft','Er singt'],
       ['Was essen sie nach dem Zirkus?','Ein Eis','Eine Suppe','Einen Apfel']]}}
]}
  );
})(window.KL);
