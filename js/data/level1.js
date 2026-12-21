(function (KL) {
  const { W, D } = KL.data;

  KL.data.addLevel(
{n:1,name:'Straßenplatz',en:'Street Court',emoji:'🏀',desc:'Greetings, small talk, numbers, commands, colors',packs:[
 {id:'greet',title:'Hallo & Tschüss',sub:'Greetings, morning to night',emoji:'👋',
  w:[
   ['Hallo!','Hello!','👋','HAH-lo','Both "a" and "o" are clear. Say "HAH-lo" with a big smile.'],
   ['Guten Morgen!','Good morning!','🌅','GOO-ten MOR-gen','"u" is "oo" as in "moon". The "g" is hard, like in "go".'],
   ['Guten Tag!','Good day! (Hello)','☀️','GOO-ten tahk','"Tag" ends in a soft "k" sound.'],
   ['Guten Abend!','Good evening!','🌆','GOO-ten AH-bent','The "d" at the end sounds like "t".'],
   ['Gute Nacht!','Good night!','🌙','GOO-teh nakht','"ch" after "a" is the gargling dragon 🐉, like "loch".'],
   ['Tschüss!','Bye!','🖐️','chüüss','"tsch" is like "ch" in "chair". "ü" = say "ee", then kiss lips 😗'],
   ['Auf Wiedersehen!','Goodbye!','🤝','owf VEE-der-zay-en','"Auf" = "owf". "W" = "v". "ie" = long "ee".']].map(W),
  dialogs:[
   D('Morning at school 🏫',[['🧑‍🏫','Guten Morgen!','Good morning!']],'Guten Morgen!','Good morning!',['Gute Nacht!','Auf Wiedersehen!']),
   D('Time to go home 🏠',[['🧑‍🏫','Auf Wiedersehen!','Goodbye!']],'Tschüss!','Bye!',['Guten Morgen!','Hallo, Hallo, Hallo!'])]},
 {id:'how',title:'Wie geht’s?',sub:'How are you? Small talk',emoji:'💬',
  w:[
   ['Wie geht’s?','How are you?','💬','vee GAYTS','"W" = "v". "geht’s" is short for "geht es": "gayts".'],
   ['Gut, danke!','Good, thanks!','😀','goot DAHN-keh','The final "e" in "danke" is a soft "eh".'],
   ['Super!','Great!','🤩','ZOO-per','"S" at the start of a word sounds like "z".'],
   ['Nicht so gut','Not so good','😕','nikht zo goot','"ch" after "i" is the hissing cat 🐱.'],
   ['Und dir?','And you?','👉','oont deer','"d" at the end of "und" sounds like "t".'],
   ['Danke!','Thank you!','😊','DAHN-keh','Say it with a nod. "a" is a long open "ah".']].map(W),
  dialogs:[
   D('A friend meets you 👋',[['🧒','Hallo! Wie geht’s?','Hi! How are you?']],'Gut, danke! Und dir?','Good, thanks! And you?',['Ich heiße Max.','Tschüss!']),
   D('Not feeling great 😕',[['🧒','Wie geht’s?','How are you?']],'Nicht so gut.','Not so good.',['Guten Morgen!','Ich bin sieben.'])]},
 {id:'me',title:'Ich heiße…',sub:'Name, age, yes and no',emoji:'🙋',
  w:[
   ['Wie heißt du?','What is your name?','🧒','vee hysst doo','"ß" is a double "ss". "ei" sounds like "eye".'],
   ['Ich heiße…','My name is…','🙋','ikh HY-seh','"ich" is the hissing cat 🐱 sound, not "itch".'],
   ['Wie alt bist du?','How old are you?','🎂','vee alt bist doo','"du" = "doo".'],
   ['Ich bin sieben.','I am seven.','7️⃣','ikh bin ZEE-ben','"s" before a vowel sounds like "z", and "ie" is a long "ee".'],
   ['Ja','Yes','👍','yah','"J" sounds like English "y".'],
   ['Nein','No','👎','nine','"ei" = "eye", so it sounds like "nine".'],
   ['Bitte','Please / You are welcome','🙏','BIT-teh','Two meanings in one word!']].map(W),
  dialogs:[
   D('New friend 🧒',[['🧒','Wie heißt du?','What is your name?']],'Ich heiße Max.','My name is Max.',['Ich bin sieben.','Gut, danke!']),
   D('Birthday party 🎂',[['🧒','Wie alt bist du?','How old are you?']],'Ich bin sieben.','I am seven.',['Ich heiße Max.','Gute Nacht!'])]},
 {id:'num',title:'Zahlen',sub:'Numbers 11 to 100',emoji:'🔢',
  w:[
   ['elf','eleven','11','elf','Short and sharp: "elf".'],
   ['zwölf','twelve','12','tsvölf','"zw" = "tsv". "ö" = say "eh" with kiss lips 😗'],
   ['zwanzig','twenty','20','TSVAHN-tsikh','"ig" at the end sounds like "ikh".'],
   ['dreißig','thirty','30','DRY-sikh','"ß" = "ss", and "drei" is like "dry".'],
   ['fünfzig','fifty','50','FÜNF-tsikh','"ü" = "ee" with kiss lips 😗'],
   ['hundert','one hundred','100','HOON-dert','"u" = "oo" as in "book".']].map(W),
  dialogs:[
   D('Scoreboard 🏀',[['📣','Wie viele Punkte?','How many points?'],['🧒','Zwanzig!','Twenty!']],'Super! Zwanzig Punkte!','Great! Twenty points!',['Gute Nacht!','Ich heiße Max.'])]},
 {id:'cmd',title:'Kommandos',sub:'Coach says…!',emoji:'📣',
  w:[
   ['Wirf!','Throw!','🏀','virf','W sounds like English V.','wirf.svg'],
   ['Fang!','Catch!','🧤','fahng','"a" is a long, open "ah".','fang.svg'],
   ['Lauf!','Run!','🏃','lowf','"au" sounds like "ow" in "cow".'],
   ['Stopp!','Stop!','✋','shtop','At the start of a word, "st" sounds like "sht".'],
   ['Spring!','Jump!','🦘','shpring','"sp" at the start sounds like "shp".']].map(W)},
 {id:'col',title:'Farben',sub:'Colors on the court',emoji:'🎨',
  w:[
   ['rot','red','🔴','roht','The German "r" is made in the throat, a tiny gargle.'],
   ['blau','blue','🔵','blow','"au" = "ow", rhymes with "cow".'],
   ['gelb','yellow','🟡','gelp','The "b" at the end sounds like a soft "p".'],
   ['grün','green','🟢','grüün','"ü": say "ee", then round your lips like a kiss 😗'],
   ['schwarz','black','⚫','shvarts','"sch" = "shh!", "w" = "v", "z" = "ts".'],
   ['weiß','white','⚪','vice','"w" = "v", "ei" = "eye". Rhymes with "ice".']].map(W)},
 {id:'body',title:'Der Körper',sub:'Head, hands and feet',emoji:'🧍',
  w:[
   ['der Kopf','head','🙂','kopf','"pf" is a quick "p" then "f".'],
   ['die Hand','hand','✋','hahnt','"d" at the end sounds like "t".'],
   ['der Arm','arm','💪','arm','The "r" is soft and light.'],
   ['das Bein','leg','🦵','bine','"ei" = "eye": rhymes with "mine".'],
   ['der Fuß','foot','🦶','foos','"ß" = "ss", "u" = "oo".'],
   ['das Auge','eye','👁️','OW-geh','"au" = "ow" as in "cow".'],
   ['die Nase','nose','👃','NAH-zeh','"s" between vowels sounds like "z".'],
   ['der Mund','mouth','👄','moont','"u" = "oo" as in "moon".']].map(W)},
 {id:'feel',title:'Wie fühlst du dich?',sub:'Feelings',emoji:'😀',
  w:[
   ['Ich bin müde.','I am tired.','😴','ikh bin MÜÜ-deh','"ü" = "ee" with kiss lips 😗'],
   ['Ich bin froh.','I am happy.','😄','ikh bin froh','"froh" rhymes with "go".'],
   ['Ich bin traurig.','I am sad.','😢','ikh bin TROW-rikh','"au" = "ow", "ig" = "ikh".'],
   ['Ich bin hungrig.','I am hungry.','😋','ikh bin HOONG-rikh','"u" = "oo" as in "book".'],
   ['Ich bin durstig.','I am thirsty.','🥤','ikh bin DOOR-stikh','"st" here is a normal "st".'],
   ['Ich bin stark.','I am strong.','💪','ikh bin shtark','"st" at the start sounds like "sht".']].map(W),
  dialogs:[
   D('After training 🏀',[['🧑‍🏫','Bist du müde?','Are you tired?']],'Ja, ich bin müde.','Yes, I am tired.',['Ich heiße Max.','Guten Morgen!']),
   D('Lunch time 🍽️',[['🧑‍🏫','Hast du Hunger?','Are you hungry?']],'Ja, ich bin hungrig!','Yes, I am hungry!',['Nein, ich bin sieben.','Gute Nacht!'])]},
 {id:'z10',title:'Zahlen 1–10',sub:'Count to ten',emoji:'🔟',
  w:[
   ['eins','one','1️⃣','eyens','"ei" = "eye", so "eins" starts like "eye".'],
   ['zwei','two','2️⃣','tsvy','"zw" = "tsv"; "ei" = "eye".'],
   ['drei','three','3️⃣','dry','"ei" = "eye": it rhymes with "dry".'],
   ['vier','four','4️⃣','feer','"v" sounds like "f"; "ie" = "ee".'],
   ['fünf','five','5️⃣','fünf','"ü": say "ee", then round your lips like a kiss 😗'],
   ['sechs','six','6️⃣','zeks','"s" = "z"; "chs" sounds like "ks".'],
   ['sieben','seven','7️⃣','ZEE-ben','"s" = "z"; "ie" = long "ee".'],
   ['acht','eight','8️⃣','ahkht','"ch" after "a" is the gargling dragon 🐉.'],
   ['neun','nine','9️⃣','noyn','"eu" sounds like "oy" in "boy".'],
   ['zehn','ten','🔟','tsayn','"z" = "ts"; "eh" = long "ay".']].map(W),
  dialogs:[
   D('Counting balls 🏀',[['🧑‍🏫','Wie viele Bälle?','How many balls?']],'Drei Bälle.','Three balls.',['Ich heiße Max.','Gute Nacht!']),
   D('A birthday 🎂',[['🧒','Wie alt bist du?','How old are you?']],'Ich bin sieben.','I am seven.',['Es ist kalt.','Guten Morgen!'])]},
 {id:'class',title:'Im Klassenzimmer',sub:'Things the teacher says',emoji:'🧑‍🏫',
  w:[
   ['Setz dich!','Sit down!','🪑','zets dikh','"s" at the start = "z"; "ch" = the hissing cat 🐱.'],
   ['Steh auf!','Stand up!','🧍','shtay owf','"st" at the start = "sht".'],
   ['Komm her!','Come here!','👋','kom hair','Short "o" as in "dot".'],
   ['Hör zu!','Listen!','👂','hör tsoo','"ö" = say "eh" with kiss lips 😗; "zu" = "tsoo".'],
   ['Schau mal!','Look!','👀','show mahl','"sch" = "shh"; "au" = "ow".'],
   ['Mach mit!','Join in!','🙌','makh mit','"ch" after "a" = the gargling dragon 🐉.'],
   ['Sprich langsam!','Speak slowly!','🐢','shprikh LAHNG-zahm','"sp" at the start = "shp".'],
   ['Noch einmal!','Once more!','🔁','nokh INE-mahl','"ein" = "eye-n".']].map(W),
  dialogs:[
   D('In class 🏫',[['🧑‍🏫','Setz dich, bitte!','Sit down, please!']],'Danke!','Thank you!',['Guten Morgen!','Ich heiße Max.']),
   D('Listening 👂',[['🧑‍🏫','Hör zu!','Listen!']],'Ja, ich höre.','Yes, I am listening.',['Gute Nacht!','Es regnet.'])]},
 {id:'nice',title:'Höflich sein',sub:'Sorry, no problem, good luck',emoji:'😇',
  w:[
   ['Entschuldigung!','Sorry! / Excuse me!','🙇','ent-SHOOL-dee-goong','"sch" = "shh"; "g" is hard, like in "go".'],
   ['Kein Problem!','No problem!','👌','kine pro-BLAYM','"ei" = "eye".'],
   ['Gern geschehen!','You are welcome!','🤗','gairn geh-SHAY-en','"sch" = "shh"; "eh" = long "ay".'],
   ['Alles klar!','All clear! / OK!','✅','AH-les klar','Short "a" at the start.'],
   ['Viel Glück!','Good luck!','🍀','feel glük','"v" = "f"; "ü" = "ee" with kiss lips 😗'],
   ['Gut gemacht!','Well done!','👏','goot geh-MAKHT','"ch" after "a" = the dragon 🐉.'],
   ['Bis bald!','See you soon!','👋','bis bahlt','"d" at the end sounds like "t".']].map(W),
  dialogs:[
   D('Oops! 🙇',[['🧒','Entschuldigung!','Sorry!']],'Kein Problem!','No problem!',['Gute Nacht!','Ich heiße Max.']),
   D('Before the game 🍀',[['🧑‍🏫','Viel Glück!','Good luck!']],'Danke!','Thank you!',['Auf Wiedersehen!','Es ist warm.'])]},
 {id:'st1',title:'Lesen: Hallo, ich bin Max',sub:'A short story',emoji:'📖',
  story:{title:'Hallo, ich bin Max',lines:[
   ['Hallo! Ich heiße Max.','Hello! My name is Max.'],
   ['Ich bin sieben Jahre alt.','I am seven years old.'],
   ['Das ist ein Ball.','That is a ball.'],
   ['Der Ball ist rot.','The ball is red.'],
   ['Ich bin glücklich!','I am happy!']],
   qs:[['Wie heißt der Junge?','Max','Tim','Ben'],
       ['Wie alt ist Max?','Sieben','Sechs','Acht'],
       ['Welche Farbe hat der Ball?','Rot','Blau','Grün']]}}
]}
  );
})(window.KL);
