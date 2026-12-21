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
   D('Sport talk ⛹️',[['🧒','Spielst du gern Basketball?','Do you like playing basketball?']],'Ja, ich spiele gern Basketball!','Yes, I like playing basketball!',['Ich bin müde.','Guten Morgen!'])]}
]}
  );
})(window.KL);
