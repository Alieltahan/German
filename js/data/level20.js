/* Stage 20: travel, traffic and finding the way (B1). */
(function (KL) {
  const { P, D } = KL.data;

  KL.data.addLevel(
{ n: 20, course: 3, name: 'Achtelfinale', en: 'Round of 16', emoji: '🧭', desc: 'Travel, traffic, hotels and finding the way, 1 listening story, 1 article', packs: [
 P('b20a', 'Unterwegs mit der Bahn', 'By train', '🚆', `
die Eisenbahn | the railway | 🚂 | das Eisen (iron) + die Bahn
die Abfahrt | the departure | 🛫 | Abfahrt um 9.10 Uhr
die Ankunft | the arrival | 🛬 | Many: die Ankünfte.
der Hauptbahnhof | the central station | 🚉 | On signs: Hbf.
der Anschluss | the connecting train | 🔗 | Ich habe meinen Anschluss verpasst.
verpassen | to miss | 😫 | den Zug verpassen
der Zuschlag | the extra charge | 💶 | For very fast trains, for example.
die Ermäßigung | the discount | 🏷️ | Kinder bekommen eine Ermäßigung.
der Speisewagen | the dining car | 🍽️ | die Speise + der Wagen
der Passagier | the passenger | 🧳 | A woman: die Passagierin.
die Verbindung | the connection | 🗺️ | eine direkte Verbindung
die Rückfahrt | the return journey | ↩️ | Hin- und Rückfahrt = there and back
rechtzeitig | in time | ⏱️ | Komm bitte rechtzeitig!`,
  D('Missed it 🚆', [['👩', 'Warum seid ihr noch am Hauptbahnhof?', 'Why are you still at the central station?']], 'Wir haben unseren Anschluss verpasst.', 'We missed our connection.', ['Der Koffer hat Geburtstag.', 'Weil der Speisewagen weint.'])),
 P('b20b', 'Auf der Straße', 'On the road', '🚗', `
das Fahrzeug | the vehicle | 🚙 | Many: die Fahrzeuge.
der Fahrer | the driver | 🧑‍✈️ | A woman: die Fahrerin.
der Führerschein | the driving licence | 🪪 | From 17 or 18 years.
die Fahrbahn | the carriageway | 🛣️ | Kinder dürfen nicht auf der Fahrbahn spielen.
die Kurve | the bend | ↪️ | Many: die Kurven.
die Einbahnstraße | the one-way street | ⬆️ | ein + die Bahn + die Straße
die Umleitung | the diversion | 🚧 | Many: die Umleitungen.
der Stau | the traffic jam | 🚗 | Wir stehen im Stau.
die Baustelle | the building site | 🏗️ | bauen + die Stelle
die Vorfahrt | the right of way | 🔶 | Wer hat Vorfahrt?
das Verkehrszeichen | the traffic sign | 🚸 | Also: das Verkehrsschild.
die Geschwindigkeit | the speed | 💨 | Many: die Geschwindigkeiten.
das Tempo | the pace, the speed | 🐇 | Tempo 30 = 30 kilometres an hour
bremsen | to brake | 🛑 | Er bremst sofort.
die Bremse | the brake | 🚲 | Many: die Bremsen.
hupen | to honk | 📯 | Das Auto hupt.
überholen | to overtake | 🏎️ | Er überholt den Bus.`,
  D('Stuck 🚗', [['👦', 'Warum fahren wir nicht weiter?', 'Why aren\'t we moving?']], 'Vor uns ist eine Baustelle, deshalb gibt es Stau.', 'There is a building site ahead, so there is a traffic jam.', ['Weil die Kurve hungrig ist.', 'Der Führerschein schläft.'])),
 P('b20c', 'Auto und Tankstelle', 'Cars and breakdowns', '⛽', `
die Tankstelle | the petrol station | ⛽ | tanken + die Stelle
tanken | to fill up with fuel | 🛢️ | Wir müssen tanken.
das Benzin | the petrol | 🔥 | Only one form.
der Reifen | the tyre | 🛞 | Many: die Reifen.
die Panne | the breakdown | 🚨 | Wir haben eine Panne.
die Werkstatt | the garage, the workshop | 🔧 | Das Auto ist in der Werkstatt.
der Mechaniker | the mechanic | 👨‍🔧 | A woman: die Mechanikerin.
der Lkw | the lorry | 🚚 | Say the letters: el-ka-we.
der Pkw | the car | 🚗 | Short for Personenkraftwagen.
das Kraftfahrzeug | the motor vehicle | 🚙 | Short: das Kfz.
das Kennzeichen | the number plate; the mark | 🔢 | B is for Berlin, K for Köln.
sich anschnallen | to fasten one's seat belt | 🎗️ | Schnall dich an!
parken | to park | 🅿️ | In Switzerland: parkieren.
die Einfahrt | the entrance (for cars) | ⬅️ | Einfahrt freihalten!
die Ausfahrt | the exit (for cars) | ➡️ | Many: die Ausfahrten.
der Strafzettel | the parking ticket, the fine | 🧾 | die Strafe + der Zettel`,
  D('Breakdown 🚨', [['👩', 'Was ist mit dem Auto passiert?', 'What happened to the car?']], 'Wir hatten eine Panne. Ein Reifen ist kaputt.', 'We had a breakdown. A tyre is broken.', ['Der Motor hat Husten.', 'Es hat einen Strafzettel gegessen.'])),
 P('b20d', 'Den Weg finden', 'Directions', '🧭', `
abbiegen | to turn off | ↩️ | bog ab, ist abgebogen: Biegen Sie links ab!
überqueren | to cross | 🚸 | Wir überqueren die Straße.
umdrehen | to turn round | 🔄 | Dreh dich um!
wenden | to turn, to make a U-turn | ↪️ | Hier darf man nicht wenden.
die Richtung | the direction | 🧭 | in Richtung Bahnhof
die Strecke | the route, the distance | 🛤️ | Many: die Strecken.
die Entfernung | the distance | 📏 | Many: die Entfernungen.
sich verlaufen | to get lost (walking) | 😵 | Wir haben uns verlaufen!
entlang | along | 🏞️ | Gehen Sie die Straße entlang!
gegenüber | opposite | 🔀 | gegenüber von der Schule
geradeaus weiter | straight on | ⬆️ | Fahren Sie geradeaus weiter!
nirgendwo | nowhere | 🚫 | Ich finde ihn nirgendwo.
irgendwo | somewhere | ❓ | Er ist irgendwo hier.
die Ecke | the corner | 📐 | um die Ecke = around the corner
der Fußgänger | the pedestrian | 🚶 | A woman: die Fußgängerin.
die Fußgängerzone | the pedestrian zone | 🛍️ | No cars here!
der Radfahrer | the cyclist | 🚴 | A woman: die Radfahrerin.
rückwärts | backwards | ⏪ | Opposite: vorwärts.
vorwärts | forwards | ⏩ | immer vorwärts!`,
  D('Lost 🧭', [['🧒', 'Entschuldigung, wir haben uns verlaufen.', 'Excuse me, we are lost.']], 'Überquert die Straße und biegt dann links ab!', 'Cross the street and then turn left!', ['Die Ecke ist scharf gewürzt.', 'Rückwärts ist mein Name.'])),
 P('b20e', 'Fliegen und Schiff', 'By plane and by ship', '✈️', `
der Flug | the flight | 🛫 | Many: die Flüge.
fliegen | to fly | ✈️ | flog, ist geflogen
landen | to land | 🛬 | Das Flugzeug landet um zwei.
die Landung | the landing | 🛩️ | Many: die Landungen.
der Steward | the flight attendant | 🧑‍✈️ | A woman: die Stewardess.
die Kabine | the cabin | 💺 | Many: die Kabinen.
der Terminal | the terminal | 🏢 | Many: die Terminals.
die Kontrolle | the check | 🛂 | die Sicherheitskontrolle
kontrollieren | to check | 🔍 | Er kontrolliert die Pässe.
der Zoll | customs | 🧳 | Many: die Zölle.
das Visum | the visa | 📄 | Many: die Visa.
der Hafen | the harbour | ⚓ | Many: die Häfen.
die Fähre | the ferry | ⛴️ | Many: die Fähren.
die Küste | the coast | 🏖️ | an der Küste
das Ufer | the bank, the shore | 🏞️ | am Ufer des Sees`,
  D('At the airport 🛫', [['👮', 'Haben Sie ein Visum?', 'Do you have a visa?']], 'Ja, hier. Und hier ist mein Pass.', 'Yes, here. And here is my passport.', ['Ja, mit Butter.', 'Der Pilot ist unreif.'])),
 P('b20f', 'Urlaub planen', 'Planning a holiday', '🏖️', `
das Reisebüro | the travel agency | 🏢 | die Reise + das Büro
buchen | to book | 📲 | Wir buchen einen Flug.
reservieren | to reserve | 🔖 | Ich möchte einen Tisch reservieren.
die Reservierung | the reservation | 📋 | Many: die Reservierungen.
das Angebot | the offer | 🏷️ | Many: die Angebote.
pauschal | all-inclusive, flat-rate | 📦 | eine Pauschalreise
inklusive | included, including | ✅ | Frühstück inklusive
die Saison | the season | 🌞 | In der Saison ist es teuer.
der Aufenthalt | the stay | 🛏️ | Many: die Aufenthalte.
der Tourismus | tourism | 🚌 | Only one form.
das Souvenir | the souvenir | 🗽 | Many: die Souvenirs.
die Sehenswürdigkeit | the sight | 🏰 | sehen + würdig (worth it)
die Burg | the castle (fortress) | 🏯 | Not the same as "das Schloss" (palace).
das Denkmal | the monument | 🗿 | Many: die Denkmäler.
der Reiseführer | the travel guide | 📖 | A book or a person!`,
  D('Holiday plans 🏖️', [['👩‍💼', 'Wann möchten Sie reisen?', 'When would you like to travel?']], 'Im August. Haben Sie ein günstiges Angebot?', 'In August. Do you have a good-value offer?', ['Die Burg ist im Koffer.', 'Gestern wird es regnen.'])),
 P('b20g', 'Im Hotel', 'Places to stay', '🏨', `
die Unterkunft | the accommodation | 🏘️ | Many: die Unterkünfte.
übernachten | to stay overnight | 🌙 | Wir übernachten im Zelt.
die Übernachtung | the overnight stay | 🛌 | zwei Übernachtungen
die Rezeption | the reception | 🛎️ | Fragen Sie an der Rezeption!
das Doppelzimmer | the double room | 👫 | doppelt + das Zimmer
das Einzelzimmer | the single room | 🧍 | einzeln + das Zimmer
die Halbpension | half board | 🍽️ | breakfast and dinner
die Vollpension | full board | 🍱 | three meals a day
die Pension | the guesthouse; the pension | 🏡 | in Pension gehen = to retire (A)
das Gasthaus | the inn | 🍺 | der Gast + das Haus
die Gaststätte | the restaurant, the pub | 🍲 | Many: die Gaststätten.
die Klimaanlage | the air conditioning | ❄️ | das Klima + die Anlage
der Empfang | the reception; the signal | 📶 | Ich habe keinen Empfang!
empfangen | to receive, to welcome | 🤗 | empfängt, hat empfangen
der Service | the service | 🧑‍🍳 | Der Service war super.
die Aussicht | the view | 🌄 | ein Zimmer mit Aussicht
zelten | to camp (in a tent) | ⛺ | Wir zelten am See.
der Swimmingpool | the swimming pool | 🏊 | Many: die Swimmingpools.`,
  D('Checking in 🛎️', [['👨‍💼', 'Möchten Sie ein Einzel- oder ein Doppelzimmer?', 'Would you like a single or a double room?']], 'Ein Doppelzimmer mit Aussicht, bitte.', 'A double room with a view, please.', ['Ein Zimmer aus Suppe, bitte.', 'Die Klimaanlage heißt Tom.'])),
 P('b20h', 'In der Stadt', 'City places', '🏙️', `
die Metropole | the metropolis | 🌆 | Many: die Metropolen.
der Vorort | the suburb | 🏘️ | vor + der Ort
der Wohnort | the place of residence | 📍 | wohnen + der Ort
der Bürger | the citizen | 🧑 | A woman: die Bürgerin.
der Tierpark | the zoo, the animal park | 🦒 | Many: die Tierparks.
das Hallenbad | the indoor pool | 🏊 | die Halle + das Bad
der Brunnen | the fountain, the well | ⛲ | Many: die Brunnen.
der Turm | the tower | 🗼 | Many: die Türme.
die Hütte | the hut | 🛖 | Many: die Hütten.
das Grundstück | the plot of land | 🟩 | Many: die Grundstücke.
die Mauer | the wall (outside) | 🧱 | Inside: die Wand.
das Stadion | the stadium | 🏟️ | Many: die Stadien.
der Treffpunkt | the meeting point | 🎯 | treffen + der Punkt
das Fundbüro | the lost property office | 🧤 | finden + das Büro
städtisch | municipal, urban | 🏛️ | das städtische Museum
der Notausgang | the emergency exit | 🚪 | die Not + der Ausgang`,
  D('Lost jacket 🧤', [['👧', 'Ich habe meine Jacke im Bus vergessen!', 'I left my jacket on the bus!']], 'Dann ruf beim Fundbüro an.', 'Then call the lost property office.', ['Dann iss einen Turm.', 'Die Mauer hat einen Bus.'])),
 P('b20i', 'Bewegung', 'Verbs of movement', '🏃', `
bewegen | to move | 🤸 | Beweg dich!
klettern | to climb | 🧗 | ist geklettert
steigen | to climb, to rise | 📈 | stieg, ist gestiegen
sinken | to sink, to fall | 📉 | sank, ist gesunken
stürzen | to fall hard | 🤕 | ist gestürzt
treten | to kick, to step | 🦵 | tritt, trat, hat getreten
schieben | to push | 🛒 | schob, hat geschoben
ziehen | to pull | 🪢 | zog, hat gezogen
drehen | to turn | 🎡 | Dreh den Schlüssel!
heben | to lift | 🏋️ | hob, hat gehoben
fließen | to flow | 🌊 | floss, ist geflossen
fliehen | to flee | 🏃 | floh, ist geflohen
sich nähern | to approach | 👣 | Der Zug nähert sich.
eilen | to rush | 💨 | Es eilt! = It is urgent!
stehen bleiben | to stop, to stand still | 🧍 | Bleib stehen!
losfahren | to set off | 🚗 | Wir fahren um acht los.
umkehren | to turn back | ↩️ | Wir müssen umkehren.
tauchen | to dive | 🤿 | Er taucht im See.`,
  D('In the mountains 🧗', [['👨', 'Sollen wir noch höher klettern?', 'Shall we climb even higher?']], 'Nein, kehren wir lieber um. Es wird dunkel.', 'No, let\'s rather turn back. It is getting dark.', ['Ja, der Berg sinkt heute.', 'Nein, ich bin aus Benzin.'])),
 P('b20j', 'Reisewörter', 'More travel words', '🎒', `
das Abenteuer | the adventure | 🗺️ | Many: die Abenteuer.
der Führerausweis | the driving licence (Switzerland) | 🪪 | In Germany: der Führerschein.
die Tour | the tour | 🚲 | Many: die Touren.
das Gebirge | the mountains | 🏔️ | Many mountains together.
das Gebiet | the area | 🟢 | Many: die Gebiete.
die Gegend | the region, the area | 🏞️ | Hier ist eine schöne Gegend.
die Region | the region | 📍 | Many: die Regionen.
regional | regional | 🥕 | regionales Gemüse
international | international | 🌐 | ein internationales Turnier
weltweit | worldwide | 🌍 | die Welt + weit
der Transport | the transport | 📦 | Many: die Transporte.
transportieren | to transport | 🚛 | Der Lkw transportiert Möbel.
das Verkehrsmittel | the means of transport | 🚎 | öffentliche Verkehrsmittel = public transport
das Picknick | the picnic | 🧺 | Many: die Picknicks.
die Führung | the guided tour; the lead | 🚩 | in Führung liegen = to be in the lead
der Ozean | the ocean | 🌊 | Many: die Ozeane.
die Rückkehr | the return | 🏠 | zurückkehren = to return`,
  D('Getting around 🚎', [['👩', 'Wie kommen wir am besten in die Stadt?', 'What is the best way to get into town?']], 'Mit öffentlichen Verkehrsmitteln, zum Beispiel mit der U-Bahn.', 'By public transport, for example by underground.', ['Mit dem Picknick, in Salz.', 'Der Ozean fährt um acht.'])),
 { id: 'hoer20', title: 'Hören: Im falschen Zug', sub: 'Listening story 16 · Where are we going?', emoji: '🚂',
  story: { title: 'Im falschen Zug', listen: true, lines: [
   ['Familie Kaya wollte am Wochenende an die Küste fahren.', 'The Kaya family wanted to go to the coast at the weekend.'],
   ['Am Hauptbahnhof mussten sie sich beeilen und stiegen schnell ein.', 'At the central station they had to hurry and got on quickly.'],
   ['Nach einer Stunde sah Elif aus dem Fenster und wunderte sich.', 'After an hour Elif looked out of the window and was puzzled.'],
   ['„Papa, warum sehe ich Berge und kein Meer?“', '"Dad, why can I see mountains and no sea?"'],
   ['Sie waren in den falschen Zug gestiegen!', 'They had got on the wrong train!'],
   ['Zuerst ärgerte sich der Vater, aber dann lachten alle.', 'At first the father was annoyed, but then everyone laughed.'],
   ['Sie kletterten auf einen Berg und machten oben ein Picknick.', 'They climbed a mountain and had a picnic at the top.']],
   qs: [['Wohin wollte die Familie fahren?', 'An die Küste', 'In die Berge', 'In die Stadt'],
        ['Was sieht Elif aus dem Fenster?', 'Berge', 'Das Meer', 'Den Hauptbahnhof'],
        ['Was macht die Familie am Ende?', 'Ein Picknick', 'Eine Fahrt nach Hause', 'Eine Rundfahrt mit dem Schiff']] } },
 { id: 'art20', title: 'Artikel: Mit dem Rad durch Deutschland', sub: 'Article 13 · Cycling holidays', emoji: '🚲',
  story: { title: 'Mit dem Rad durch Deutschland', lines: [
   ['Immer mehr Familien machen Urlaub mit dem Fahrrad.', 'More and more families go on holiday by bike.'],
   ['Besonders beliebt sind Wege an einem Fluss, weil die Strecke flach ist.', 'Paths along a river are especially popular because the route is flat.'],
   ['Der Weg an der Elbe ist über tausend Kilometer lang.', 'The path along the Elbe is over a thousand kilometres long.'],
   ['Man übernachtet in kleinen Pensionen oder zeltet.', 'You stay overnight in small guesthouses or camp.'],
   ['Wer müde ist, kann mit dem Rad auch in den Zug steigen.', 'If you are tired, you can also get on the train with your bike.'],
   ['So lernt man die Gegend besser kennen als mit dem Auto.', 'This way you get to know the area better than by car.']],
   qs: [['Warum sind Wege am Fluss beliebt?', 'Die Strecke ist flach', 'Sie sind sehr kurz', 'Dort gibt es keine Pensionen'],
        ['Wie lang ist der Weg an der Elbe?', 'Über tausend Kilometer', 'Hundert Kilometer', 'Zehn Kilometer'],
        ['Was kann man tun, wenn man müde ist?', 'Mit dem Rad in den Zug steigen', 'Das Rad verkaufen', 'In der Elbe schlafen']] } }
] }
  );
})(window.KL);
