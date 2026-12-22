(function (KL) {
  const { W, D } = KL.data;

  KL.data.addLevel(
{n:2,name:'Schulmannschaft',en:'School Team',emoji:'🏫',desc:'der / die / das, family, food, school',packs:[
 {id:'fam',title:'Die Familie',sub:'Mama, Papa and the team',emoji:'👨‍👩‍👧',
  w:[
   ['die Mama','mom','👩','MAH-mah','Both "a" are long and open.'],
   ['der Papa','dad','👨','PAH-pah','Same as "Mama".'],
   ['der Bruder','brother','👦','BROO-der','"u" = "oo"; "r" is light.'],
   ['die Schwester','sister','👧','SHVES-ter','"schw" = "shv".'],
   ['die Oma','grandma','👵','OH-mah','Long "o" as in "go".'],
   ['der Opa','grandpa','👴','OH-pah','Long "o" as in "go".'],
   ['das Baby','baby','👶','BAY-bee','Sounds like English "baby".']].map(W),
  dialogs:[
   D('Family talk 👨‍👩‍👧',[['🧒','Hast du eine Schwester?','Do you have a sister?']],'Ja, ich habe eine Schwester.','Yes, I have a sister.',['Ich heiße Max.','Gute Nacht!']),
   D('Photo time 📸',[['🧒','Wer ist das?','Who is that?']],'Das ist meine Oma.','That is my grandma.',['Ich bin müde.','Es regnet.'])]},
 {id:'food',title:'Essen & Trinken',sub:'Food and drinks',emoji:'🍎',
  w:[
   ['der Apfel','apple','🍎','AP-fel','"pf" is a quick "p" then "f".'],
   ['das Brot','bread','🍞','broht','Long "o" as in "go".'],
   ['die Milch','milk','🥛','milkh','"ch" = the hissing cat 🐱.'],
   ['das Wasser','water','💧','VAS-ser','"W" = "v".'],
   ['die Banane','banana','🍌','bah-NAH-neh','Stress the middle: "ba-NAH-neh".'],
   ['das Eis','ice cream','🍦','ice','"ei" = "eye": it sounds like "ice".'],
   ['die Pizza','pizza','🍕','PIT-sah','"zz" in German sounds like "ts".'],
   ['der Käse','cheese','🧀','KAY-zeh','"ä" is like "ay" in "say".']].map(W),
  dialogs:[
   D('Lunch break 🍽️',[['🧑‍🏫','Hast du Hunger?','Are you hungry?']],'Ja, ich habe Hunger!','Yes, I am hungry!',['Ja, ich bin sieben.','Tschüss!']),
   D('Favorite food 🍕',[['🧒','Was magst du?','What do you like?']],'Ich mag Pizza.','I like pizza.',['Ich heiße Max.','Guten Morgen!'])]},
 {id:'school',title:'In der Schule',sub:'Things in school',emoji:'🎒',
  w:[
   ['die Schule','school','🏫','SHOO-leh','"sch" = "shh", "u" = "oo".'],
   ['der Lehrer','teacher','🧑‍🏫','LAY-rer','"eh" is a long "ay".'],
   ['das Buch','book','📖','bookh','"ch" after "u" is the dragon 🐉.'],
   ['das Heft','notebook','📓','heft','Short "e" as in "bed".'],
   ['der Stift','pen / pencil','✏️','shtift','"st" at the start = "sht".'],
   ['die Tasche','bag','🎒','TASH-eh','Soft "sh" in the middle.'],
   ['das Lineal','ruler','📏','lee-nee-AHL','Stress the end: lee-nee-AHL. Long "a" at the end.','lineal.svg']].map(W)},
 {id:'home',title:'Zuhause',sub:'Things at home',emoji:'🏠',
  w:[
   ['das Haus','house','🏠','hows','"au" = "ow"; rhymes with "mouse".'],
   ['der Tisch','table','🍽️','tish','"sch" = "shh".'],
   ['der Stuhl','chair','🪑','shtool','"st" = "sht"; "uh" is a long "oo".'],
   ['das Bett','bed','🛏️','bet','Short "e" as in "bed".'],
   ['die Tür','door','🚪','tüür','"ü" = "ee" with kiss lips 😗'],
   ['das Fenster','window','🪟','FEN-ster','Normal "st" in the middle.'],
   ['die Lampe','lamp','💡','LAHM-peh','Last "e" is a soft "eh".']].map(W)},
 {id:'ani',title:'Tiere',sub:'Animals',emoji:'🐶',
  w:[
   ['der Hund','dog','🐶','hoont','"d" at the end sounds like "t".'],
   ['die Katze','cat','🐱','KAT-seh','"tz" = "ts".'],
   ['der Vogel','bird','🐦','FOH-gel','"V" sounds like "f".'],
   ['das Pferd','horse','🐴','pfehrt','Start with a quick "p" and "f" together.'],
   ['der Fisch','fish','🐟','fish','"sch" = "shh".'],
   ['der Löwe','lion','🦁','LÖ-veh','"ö" = "eh" with kiss lips; "w" = "v".'],
   ['der Adler','eagle','🦅','AHD-ler','Long "a", then "dler".']].map(W)},
 {id:'like',title:'Ich mag… / Ich habe…',sub:'Likes and having',emoji:'❤️',
  w:[
   ['Ich mag Pizza.','I like pizza.','🍕','ikh mahk PIT-sah','"g" at the end sounds like "k".'],
   ['Ich mag Basketball.','I like basketball.','🏀','ikh mahk BAHS-ket-bal','Say it like English "basketball".'],
   ['Ich habe einen Ball.','I have a ball.','🏀','ikh HAH-beh EYE-nen bal','"ein" = "eye-n".'],
   ['Ich habe Hunger.','I am hungry. (I have hunger)','🍽️','ikh HAH-beh HOONG-er','Germans "have" hunger and thirst!'],
   ['Ich habe Durst.','I am thirsty.','🥤','ikh HAH-beh doorst','Short "u" as in "book".'],
   ['Ich spiele gern Basketball.','I like playing basketball.','⛹️','ikh SHPEE-leh gairn BAHS-ket-bal','"gern" means "gladly".']].map(W),
  dialogs:[
   D('What do you have? 🎒',[['🧒','Hast du einen Ball?','Do you have a ball?']],'Ja, ich habe einen Ball.','Yes, I have a ball.',['Gute Nacht!','Ich heiße Max.']),
   D('Sport talk ⛹️',[['🧒','Spielst du gern Basketball?','Do you like playing basketball?']],'Ja, ich spiele gern Basketball!','Yes, I like playing basketball!',['Ich bin müde.','Guten Morgen!'])]},
 {id:'fruit',title:'Obst & Gemüse',sub:'Fruit and vegetables',emoji:'🥕',
  w:[
   ['die Orange','orange','🍊','o-RAHN-zheh','Say the middle like French: "rahn", then "zheh".'],
   ['die Erdbeere','strawberry','🍓','AIRT-bay-reh','"d" before "b" sounds like "t": "airt-bay-reh".'],
   ['die Traube','grape','🍇','TROW-beh','"au" = "ow" as in "cow".'],
   ['die Karotte','carrot','🥕','kah-ROT-teh','Stress the middle: "ka-ROT-teh".'],
   ['die Tomate','tomato','🍅','toh-MAH-teh','Long "a" in the middle.'],
   ['die Kartoffel','potato','🥔','kar-TOF-fel','Stress the middle: "kar-TOF-fel".'],
   ['die Gurke','cucumber','🥒','GOOR-keh','"u" = "oo" as in "book".']].map(W),
  dialogs:[
   D('Snack time 🍎',[['🧑‍🏫','Magst du Obst?','Do you like fruit?']],'Ja, ich mag Äpfel.','Yes, I like apples.',['Ich bin sieben.','Gute Nacht!']),
   D('At the market 🧺',[['🧑‍🍳','Was möchtest du?','What would you like?']],'Ich möchte eine Tomate, bitte.','I would like a tomato, please.',['Es regnet.','Auf Wiedersehen!'])]},
 {id:'rooms',title:'Im Haus',sub:'Rooms at home',emoji:'🛋️',
  w:[
   ['die Küche','kitchen','🍳','KÜ-kheh','"ü" with kiss lips 😗; "ch" = the hissing cat 🐱.'],
   ['das Wohnzimmer','living room','🛋️','VOHN-tsim-mer','"w" = "v"; "z" = "ts".'],
   ['das Schlafzimmer','bedroom','🛏️','SHLAHF-tsim-mer','"schl" = "shl".'],
   ['das Badezimmer','bathroom','🛁','BAH-deh-tsim-mer','Long "a" in "Bade".'],
   ['der Garten','garden','🌳','GAR-ten','Hard "g" like in "go".'],
   ['das Zimmer','room','🚪','TSIM-mer','"z" = "ts".']].map(W),
  dialogs:[
   D('Where is Mama? 👩',[['🧒','Wo ist Mama?','Where is Mama?']],'Mama ist in der Küche.','Mama is in the kitchen.',['Ich bin müde.','Gute Nacht!']),
   D('Playing outside ⛹️',[['🧒','Wo spielst du?','Where do you play?']],'Ich spiele im Garten.','I play in the garden.',['Es ist kalt.','Ich heiße Max.'])]},
 {id:'toys',title:'Spielzeug',sub:'Toys and fun things',emoji:'🧸',
  w:[
   ['das Auto','car','🚗','OW-toh','"Au" = "ow" as in "cow".'],
   ['das Fahrrad','bicycle','🚲','FAR-raht','Long "a"; "d" at the end sounds like "t".'],
   ['der Roboter','robot','🤖','ROH-bo-ter','Stress the first part: "ROH-bo-ter".'],
   ['der Teddy','teddy bear','🧸','TED-dee','Sounds like English "teddy".'],
   ['das Spiel','game','🎲','shpeel','"sp" at the start = "shp"; "ie" = "ee".'],
   ['der Drache','dragon','🐉','DRAH-kheh','"ch" after "a" = the gargling dragon 🐉.']].map(W),
  dialogs:[
   D('Favorite toy 🧸',[['🧒','Was spielst du gern?','What do you like to play?']],'Ich spiele gern mit meinem Roboter.','I like playing with my robot.',['Ich bin sieben.','Gute Nacht!'])]},
 {id:'st2',title:'Lesen: Meine Familie',sub:'A short story',emoji:'📖',
  story:{title:'Meine Familie',lines:[
   ['Das ist meine Familie.','This is my family.'],
   ['Das ist meine Mama. Sie ist nett.','This is my mum. She is nice.'],
   ['Das ist mein Papa. Er ist groß.','This is my dad. He is tall.'],
   ['Ich habe eine Schwester.','I have a sister.'],
   ['Wir spielen zusammen.','We play together.']],
   qs:[['Wer ist groß?','Der Papa','Die Mama','Die Schwester'],
       ['Was hat das Kind?','Eine Schwester','Einen Bruder','Einen Hund'],
       ['Was machen sie?','Sie spielen zusammen.','Sie schlafen.','Sie essen Pizza.']]}}
]}
  );
})(window.KL);
