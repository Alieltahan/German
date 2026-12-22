/* Stage 24: nature, weather, animals, environment and energy (B1). */
(function (KL) {
  const { P, D } = KL.data;

  KL.data.addLevel(
{ n: 24, course: 3, name: 'Meisterfeier', en: 'Champions\' Party', emoji: '🎉', desc: 'Nature, weather, animals, environment, food and health, 1 listening story, 1 article', packs: [
 P('b24a', 'Das Wetter 2', 'More weather', '⛈️', `
das Gewitter | the thunderstorm | ⛈️ | Many: die Gewitter.
der Blitz | the lightning | ⚡ | Many: die Blitze.
blitzen | to flash (lightning) | 📸 | Es blitzt!
der Donner | the thunder | 🔊 | Only one form.
donnern | to thunder | 🥁 | Es donnert!
der Sturm | the storm | 🌪️ | Many: die Stürme.
der Wind | the wind | 🌬️ | Many: die Winde.
der Nebel | the fog | 🌫️ | False friend: not a nebula!
neblig | foggy | 🌁 | Es ist neblig.
bewölkt | cloudy | ☁️ | die Wolke, bewölkt
sonnig | sunny | ☀️ | die Sonne, sonnig
hageln | to hail | 🧊 | Es hagelt!
schneien | to snow | 🌨️ | Es schneit!
die Hitze | the heat | 🥵 | Bei dieser Hitze bleiben wir drinnen.
die Kälte | the cold | 🥶 | kalt, die Kälte
die Wärme | the warmth | 🔥 | warm, die Wärme
die Temperatur | the temperature | 🌡️ | Many: die Temperaturen.
mild | mild | 🌤️ | ein milder Winter
der Wetterbericht | the weather report | 📺 | das Wetter + der Bericht
die Wettervorhersage | the weather forecast | 🔮 | vorher + sagen`,
  D('Storm ⛈️', [['👧', 'Hast du den Donner gehört?', 'Did you hear the thunder?']], 'Ja, ein Gewitter kommt. Gehen wir schnell rein!', 'Yes, a thunderstorm is coming. Let\'s go inside quickly!', ['Ja, er spielt Flöte im Schrank.', 'Der Nebel wiegt zwei Kilo.'])),
 P('b24b', 'Landschaft', 'Landscape', '🏞️', `
das Tal | the valley | 🏔️ | Many: die Täler.
der Hügel | the hill | ⛰️ | Many: die Hügel.
steil | steep | 🧗 | Der Weg ist steil.
der Boden | the ground, the floor | 🟫 | Many: die Böden.
der Stein | the stone | 🪨 | Many: die Steine.
das Gras | the grass | 🌱 | Many: die Gräser.
der Rasen | the lawn | 🏡 | Rasen betreten verboten!
der See | the lake | 🏊 | Careful: die See = the sea!
die Nordsee | the North Sea | 🌊 | im Norden von Deutschland
die Ostsee | the Baltic Sea | 🏖️ | im Nordosten von Deutschland
die Höhe | the height | 📐 | Many: die Höhen.
die Breite | the width | ↔️ | breit, die Breite
die Länge | the length | 📏 | lang, die Länge
die Fläche | the area, the surface | ⬜ | Many: die Flächen.
der Rand | the edge | 🕳️ | Many: die Ränder.
die Distanz | the distance | 🛣️ | Many: die Distanzen.
der Raum | the room, the space | 🚪 | Many: die Räume.
der Schatten | the shadow, the shade | 🌳 | Im Schatten ist es kühl.
die Luft | the air | 💨 | frische Luft`,
  D('On the hill ⛰️', [['👦', 'Ist der Weg zum See weit?', 'Is it far to the lake?']], 'Nein, aber er ist ziemlich steil.', 'No, but it is quite steep.', ['Nein, er ist aus Schinken.', 'Der Hügel hat angerufen.'])),
 P('b24c', 'Pflanzen und Garten', 'Plants and garden', '🌻', `
die Erde | the earth, the soil | 🌍 | auf der Erde
die Ernte | the harvest | 🌾 | Many: die Ernten.
die Frucht | the fruit | 🍇 | Many: die Früchte.
blühen | to bloom | 🌸 | Die Rosen blühen.
der Baum | the tree | 🌳 | Many: die Bäume.
pflanzen | to plant | 🌱 | Wir pflanzen einen Baum.
das Gift | the poison | ☠️ | False friend: not a present!
giftig | poisonous | 🍄 | Dieser Pilz ist giftig!
feucht | damp | 💧 | feuchte Erde
der Sack | the sack | 🛍️ | Many: die Säcke.
der Duft | the scent | 🌹 | Many: die Düfte.
riechen | to smell | 👃 | roch, hat gerochen
stinken | to stink | 🦨 | Hier stinkt es!
der Traktor | the tractor | 🚜 | Many: die Traktoren.
die Sonnenblume | the sunflower | 🌻 | die Sonne + die Blume`,
  D('In the garden 🌻', [['👵', 'Riechst du die Rosen?', 'Can you smell the roses?']], 'Ja, sie riechen wunderbar.', 'Yes, they smell wonderful.', ['Ja, sie fahren Traktor.', 'Das Blatt ist mein Chef.'])),
 P('b24d', 'Tiere 3', 'Animals', '🦓', `
das Tier | the animal | 🐾 | Many: die Tiere.
das Haustier | the pet | 🐹 | das Haus + das Tier
der Affe | the monkey | 🐒 | Many: die Affen.
die Fliege | the fly | 🪰 | Many: die Fliegen.
die Giraffe | the giraffe | 🦒 | Many: die Giraffen.
das Insekt | the insect | 🐜 | Many: die Insekten.
das Krokodil | the crocodile | 🐊 | Many: die Krokodile.
die Mücke | the mosquito | 🦟 | Many: die Mücken.
die Schildkröte | the turtle | 🐢 | der Schild + die Kröte (toad)
die Schlange | the snake; the queue | 🐍 | Schlange stehen = to queue
das Rind | the cattle, the cow | 🐄 | Many: die Rinder.
der Fuchs | the fox | 🦊 | Many: die Füchse.
der Wolf | the wolf | 🐺 | Many: die Wölfe.
fressen | to eat (animals) | 🦁 | Tiere fressen, Menschen essen.
stechen | to sting | 🐝 | sticht, hat gestochen
wild | wild | 🐗 | wilde Tiere
zahm | tame | 🐇 | Opposite: wild.
füttern | to feed | 🥕 | Bitte nicht füttern!`,
  D('At the zoo 🦒', [['🧒', 'Was frisst die Giraffe?', 'What does the giraffe eat?']], 'Sie frisst Blätter von hohen Bäumen.', 'It eats leaves from tall trees.', ['Sie frisst Fernbedienungen.', 'Die Mücke ist mein Onkel.'])),
 P('b24e', 'Umwelt', 'Environment', '♻️', `
die Umweltverschmutzung | the pollution | 🏭 | die Umwelt + die Verschmutzung
verschmutzen | to pollute | 🛢️ | Müll verschmutzt das Meer.
das Abgas | the exhaust fumes | 🚗 | Mostly plural: die Abgase.
die Energie | the energy | ⚡ | Many: die Energien.
der Strom | the electricity; the big river | 🔌 | Strom sparen!
das Kraftwerk | the power station | 🏗️ | die Kraft + das Werk
schützen | to protect | 🛡️ | Wir schützen die Umwelt.
der Schaden | the damage | 💥 | Many: die Schäden.
schaden | to harm | ☠️ | Rauchen schadet der Gesundheit.
vermeiden | to avoid | 🙅 | vermied, hat vermieden
reduzieren | to reduce | 📉 | Wir reduzieren den Müll.
zerstören | to destroy | 🌋 | Das Feuer zerstört den Wald.
entsorgen | to dispose of | 🗑️ | Batterien richtig entsorgen!
die Katastrophe | the catastrophe | 🌪️ | Many: die Katastrophen.
bio | organic | 🥕 | Bio-Eier = organic eggs
ökologisch | ecological | 🌿 | Short: öko.
der Lärm | the noise | 📢 | Mach nicht so einen Lärm!
das Elektroauto | the electric car | 🚙 | Elektro- = electric
das E-Bike | the electric bike | 🚲 | Many: die E-Bikes.
retten | to rescue, to save | 🛟 | Wir retten die Bienen!`,
  D('Saving energy ⚡', [['👩‍🏫', 'Wie können wir Strom sparen?', 'How can we save electricity?']], 'Wir können das Licht ausschalten, wenn wir gehen.', 'We can switch off the light when we leave.', ['Wir können das Kraftwerk umarmen.', 'Mit einem Krokodil.'])),
 P('b24f', 'Ernährung', 'Food and nutrition', '🥗', `
die Ernährung | the diet, the nutrition | 🥗 | gesunde Ernährung
sich ernähren | to eat, to feed oneself | 🍎 | Ich ernähre mich gesund.
das Nahrungsmittel | the food | 🥫 | Many: die Nahrungsmittel.
das Vitamin | the vitamin | 🍊 | Many: die Vitamine.
die Diät | the (slimming) diet | ⚖️ | eine Diät machen
der Alkohol | the alcohol | 🍷 | Kein Alkohol unter sechzehn!
die Zigarette | the cigarette | 🚬 | Rauchen ist ungesund.
der Raucher | the smoker | 💨 | A woman: die Raucherin.
der Nichtraucher | the non-smoker | 🚭 | A woman: die Nichtraucherin.
das Suchtmittel | the addictive substance | ⛔ | Alcohol and cigarettes, for example.
süchtig | addicted | 📱 | süchtig nach + Dativ
abnehmen | to lose weight; to decrease | 📉 | nimmt ab, hat abgenommen
zunehmen | to gain weight; to increase | 📈 | nimmt zu, hat zugenommen
backen | to bake | 🥧 | Wir backen einen Kuchen.
die Scheibe | the slice; the pane | 🍞 | eine Scheibe Brot
der Snack | the snack | 🥨 | Many: die Snacks.
das Sandwich | the sandwich | 🥪 | Many: die Sandwiches.
das Steak | the steak | 🥩 | Many: die Steaks.
der Ketchup | the ketchup | 🍅 | Also spelled: Ketschup.
die Flüssigkeit | the liquid | 💧 | Trink genug Flüssigkeit!
haltbar | long-life | 📆 | mindestens haltbar bis = best before
die Cafeteria | the cafeteria | ☕ | Many: die Cafeterias.`,
  D('Healthy food 🥗', [['👨‍⚕️', 'Ernährst du dich gesund?', 'Do you eat healthily?']], 'Meistens. Ich esse viel Obst wegen der Vitamine.', 'Mostly. I eat a lot of fruit because of the vitamins.', ['Ja, ich trinke Lärm.', 'Nein, das Steak ist süchtig nach Mathe.'])),
 P('b24g', 'Gefahr und Vorsicht', 'Danger and safety', '⚠️', `
die Gefahr | the danger | ⚠️ | Many: die Gefahren.
die Vorsicht | the caution | 🚧 | Vorsicht! = Watch out!
warnen | to warn | 📢 | warnen vor + Dativ
der Alarm | the alarm | 🚨 | Many: die Alarme.
die Sicherheit | the safety, the security | 🦺 | sicher, die Sicherheit
sichern | to secure | 🔒 | Er sichert das Fahrrad.
der Notfall | the emergency | 🆘 | im Notfall = in an emergency
die Notaufnahme | the emergency department | 🏥 | die Not + die Aufnahme
das Unglück | the accident, the misfortune | 💔 | Opposite: das Glück.
die Feuerwehr | the fire brigade | 🚒 | Call 112!
brennen | to burn | 🔥 | brannte, hat gebrannt
verbrennen | to burn (up) | 🍞 | Der Toast ist verbrannt.
das Feuerzeug | the lighter | 🪔 | das Feuer + das Zeug
der Schreck | the fright | 😱 | So ein Schreck!
erschrecken | to give or get a fright | 👻 | Du hast mich erschreckt!
beschädigen | to damage | 🚗 | Das Auto ist beschädigt.
verhindern | to prevent | ✋ | Er konnte den Unfall verhindern.
der Helm | the helmet | 🪖 | Many: die Helme.
brechen | to break | 🦴 | bricht, hat gebrochen: Er hat sich den Arm gebrochen.
leiden | to suffer | 😣 | litt, hat gelitten`,
  D('Emergency 🚨', [['📞', 'Notruf, was ist passiert?', 'Emergency services, what has happened?']], 'Es brennt! Bitte schicken Sie die Feuerwehr.', 'There is a fire! Please send the fire brigade.', ['Ich habe Hunger auf Helme.', 'Der Alarm möchte duschen.'])),
 P('b24h', 'Formen und Maße', 'Shapes and measurements', '📏', `
messen | to measure | 📏 | misst, hat gemessen
der Quadratmeter | the square metre | 🟩 | Short: m²
der Zentimeter | the centimetre | 📐 | Short: cm
das Pfund | the pound (500 grams) | ⚖️ | ein Pfund Äpfel
der Grad | the degree | 🌡️ | zwanzig Grad über null
der Durchschnitt | the average | 📊 | im Durchschnitt = on average
durchschnittlich | average | 😐 | durchschnittlich zehn Punkte
das Drittel | the third | 🍕 | ein Drittel der Klasse
die Milliarde | the billion | 💰 | tausend Millionen!
doppelt | double | ✌️ | doppelt so groß
mehrere | several | 🔢 | mehrere Leute
die Mehrheit | the majority | 👥 | die Mehrheit der Spieler
die Minderheit | the minority | 👤 | Many: die Minderheiten.
die Menge | the amount; the crowd | 🧺 | eine Menge Arbeit
maximal | at most, maximum | ⬆️ | maximal zwölf Personen
minimal | minimal | ⬇️ | ein minimaler Unterschied
eckig | square, angular | 🔲 | Der Tisch ist eckig.
spitz | pointed | 🔺 | ein spitzer Bleistift
schief | crooked | 🗼 | der schiefe Turm von Pisa
senkrecht | vertical | ⏸️ | Opposite: waagerecht.
waagerecht | horizontal | ➖ | Opposite: senkrecht.
parallel | parallel | 🛤️ | Die Straßen sind parallel.
glatt | smooth, slippery | 🧊 | Vorsicht, es ist glatt!`,
  D('Measuring up 📏', [['🧑‍🏫', 'Wie groß bist du genau?', 'How tall are you exactly?']], 'Ein Meter dreißig, drei Zentimeter mehr als letztes Jahr.', 'One metre thirty, three centimetres more than last year.', ['Ein Pfund und zwei Stürme.', 'Ich bin eckig und verheiratet.'])),
 P('b24i', 'Bauernhof und Zoo', 'More animals', '🐘', `
der Bär | the bear | 🐻 | Many: die Bären.
der Elefant | the elephant | 🐘 | Many: die Elefanten.
die Kuh | the cow | 🐄 | Many: die Kühe.
das Schwein | the pig | 🐖 | Schwein haben = to be lucky!
das Schaf | the sheep | 🐑 | Many: die Schafe.
die Ente | the duck | 🦆 | Many: die Enten.
der Hase | the hare | 🐇 | der Osterhase = the Easter bunny
die Biene | the bee | 🐝 | Many: die Bienen.
die Ziege | the goat | 🐐 | Many: die Ziegen.
das Huhn | the hen | 🐔 | Many: die Hühner.
der Igel | the hedgehog | 🦔 | Many: die Igel.
das Eichhörnchen | the squirrel | 🐿️ | A famous tongue twister: Eich-hörn-chen!
der Schmetterling | the butterfly | 🦋 | Many: die Schmetterlinge.
der Stall | the stable, the barn | 🏚️ | Many: die Ställe.`,
  D('On the farm 🐄', [['👨‍🌾', 'Möchtest du die Ziegen füttern?', 'Would you like to feed the goats?']], 'Ja, sehr gern! Was fressen sie?', 'Yes, I would love to! What do they eat?', ['Ja, der Stall fliegt nach Rom.', 'Nein, ich bin schon eine Ente.'])),
 P('b24j', 'Nord, Süd und Kalender', 'Directions and days', '🧭', `
nördlich | north of, northern | ⬆️ | nördlich von Köln
südlich | south of, southern | ⬇️ | südlich von Berlin
östlich | east of, eastern | ➡️ | östlich der Stadt
westlich | west of, western | ⬅️ | westlich vom See
der Kontinent | the continent | 🌍 | Many: die Kontinente.
der Wochentag | the day of the week | 📅 | Many: die Wochentage.
wochentags | on weekdays | 🏫 | Wochentags stehe ich früh auf.
werktags | on working days | 💼 | Bus only on working days: nur werktags.
samstags | on Saturdays | 🛒 | Samstags spielen wir.
donnerstags | on Thursdays | 🏀 | Donnerstags habe ich Training.
Silvester | New Year's Eve | 🎆 | an Silvester
dreiviertel | three quarters | 🕘 | dreiviertel drei = 14.45 (in the south)
zweifach | twofold, double | ✌️ | in zweifacher Ausfertigung = in two copies`,
  D('Training days 🏀', [['👩', 'Wann habt ihr Training?', 'When do you have practice?']], 'Donnerstags um fünf und samstags um zehn.', 'On Thursdays at five and on Saturdays at ten.', ['Südlich von Mathe.', 'Der Kontinent ist um zehn müde.'])),
 { id: 'hoer24', title: 'Hören: Das Gewitter im Zelt', sub: 'Listening story 20 · A wild night', emoji: '⛈️',
  story: { title: 'Das Gewitter im Zelt', listen: true, lines: [
   ['Im Sommer zelteten Nele und ihr Onkel an einem kleinen See.', 'In summer Nele and her uncle camped by a small lake.'],
   ['Der Wetterbericht hatte eine milde, trockene Nacht versprochen.', 'The weather report had promised a mild, dry night.'],
   ['Doch um Mitternacht wurde Nele von einem lauten Donner geweckt.', 'But at midnight Nele was woken by loud thunder.'],
   ['Es blitzte, und der Wind schüttelte das Zelt.', 'There was lightning, and the wind shook the tent.'],
   ['„Schnell ins Auto, dort sind wir sicher!“, rief der Onkel.', '"Quick, into the car, we are safe there!" shouted the uncle.'],
   ['Sie saßen zusammen im Auto, aßen Kekse und zählten die Blitze.', 'They sat in the car together, ate biscuits and counted the flashes.'],
   ['Am nächsten Morgen war der Himmel blau, und das Zelt schwamm im See.', 'The next morning the sky was blue, and the tent was floating in the lake.']],
   qs: [['Was hatte der Wetterbericht versprochen?', 'Eine trockene Nacht', 'Ein Gewitter', 'Schnee'],
        ['Wo waren sie während des Gewitters?', 'Im Auto', 'Im Zelt', 'Im See'],
        ['Was war am nächsten Morgen im See?', 'Das Zelt', 'Das Auto', 'Der Onkel']] } },
 { id: 'art24', title: 'Artikel: Warum wir Bienen brauchen', sub: 'Article 17 · Nature', emoji: '🐝',
  story: { title: 'Warum wir Bienen brauchen', lines: [
   ['Bienen machen nicht nur Honig, sie helfen auch den Pflanzen.', 'Bees do not only make honey, they also help the plants.'],
   ['Ohne sie gäbe es viel weniger Äpfel, Kirschen und Erdbeeren.', 'Without them there would be far fewer apples, cherries and strawberries.'],
   ['Leider sind viele Arten in Gefahr, weil sie zu wenig Blumen finden.', 'Unfortunately many species are in danger because they find too few flowers.'],
   ['Auch Gift auf den Feldern schadet ihnen.', 'Poison on the fields harms them too.'],
   ['Man kann ihnen helfen, indem man Blumen auf dem Balkon pflanzt.', 'You can help them by planting flowers on the balcony.'],
   ['Je bunter der Garten ist, desto mehr Insekten kommen zu Besuch.', 'The more colourful the garden is, the more insects come to visit.']],
   qs: [['Warum sind viele Bienen in Gefahr?', 'Sie finden zu wenig Blumen', 'Sie machen zu viel Honig', 'Sie fliegen zu schnell'],
        ['Wie kann man helfen?', 'Blumen pflanzen', 'Honig essen', 'Bienen fangen'],
        ['Was schadet den Bienen?', 'Gift auf den Feldern', 'Bunte Gärten', 'Erdbeeren']] } }
] }
  );
})(window.KL);
