/* Stage 27: the small words, adjectives and connectors that make B1, plus words from Austria and Switzerland.
   With this stage every entry of the Goethe-Institut B1 word list appears in the game. */
(function (KL) {
  const { P, D } = KL.data;

  KL.data.addLevel(
{ n: 27, course: 3, name: 'Legendenliga', en: 'League of Legends', emoji: '👑', desc: 'Small words, linking words and adjectives: the B1 list complete, 1 listening story, 1 article', packs: [
 P('b27a', 'Wann genau?', 'Time words', '⏳', `
anfangs | at first | 🌱 | Anfangs war es schwer.
zunächst | first of all | 1️⃣ | Zunächst wärmen wir uns auf.
bisher | so far, until now | 📍 | Bisher hat alles geklappt.
bereits | already | ✔️ | A formal word for "schon".
inzwischen | in the meantime | ⏳ | Inzwischen ist es dunkel.
mittlerweile | by now, meanwhile | 🌗 | Same idea as "inzwischen".
kürzlich | recently | 📰 | Kürzlich war ich in Wien.
neulich | the other day | 🗓️ | Neulich habe ich Tom getroffen.
vorhin | a short while ago | ⏪ | Vorhin hat Oma angerufen.
nachher | afterwards, later | ⏩ | Bis nachher!
hinterher | afterwards | 🏁 | Hinterher sind alle klüger.
längst | long ago, for a long time | 🐘 | Das weiß ich längst!
zurzeit | at the moment | 🕒 | Zurzeit lese ich viel.
diesmal | this time | 🎯 | Diesmal gewinnen wir!
jemals | ever | ♾️ | Warst du jemals in Berlin?
irgendwann | sometime | 🎈 | Irgendwann fliege ich zum Mond.
spätestens | at the latest | ⏰ | spätestens um acht
gleichzeitig | at the same time | 👯 | Alle reden gleichzeitig.
nochmals | once again | 🔁 | Nochmals vielen Dank!
nun | now | 👇 | Was machen wir nun?
heutig | today's, of today | 📅 | das heutige Spiel`,
  D('Been there? 🗺️', [['👧', 'Warst du jemals in der Schweiz?', 'Have you ever been to Switzerland?']], 'Bisher noch nicht, aber irgendwann möchte ich hin.', 'Not so far, but I\'d like to go some day.', ['Neulich war ich ein Schrank.', 'Spätestens gestern aus Eis.'])),
 P('b27b', 'Wie oft? Wie viel?', 'How often and how much', '📊', `
häufig | frequent, often | 🔁 | Sie trainiert häufig.
selten | rare, seldom | 🦄 | Ich bin selten krank.
regelmäßig | regular | 📆 | Übe regelmäßig!
kaum | hardly | 🤏 | Ich kann kaum etwas sehen.
beinahe | almost | 😅 | Beinahe hätten wir gewonnen.
knapp | just under; tight | 📏 | knapp zehn Euro
höchstens | at most | ⬆️ | höchstens fünf Minuten
zumindest | at least | ⬇️ | Versuch es zumindest!
soviel | as far as | 🧠 | Soviel ich weiß, … = As far as I know, …
insgesamt | altogether | 🧮 | insgesamt zwölf Spieler
gesamt | whole, entire | 🌍 | die gesamte Mannschaft
sämtliche | all (of them) | 📚 | sämtliche Bücher
zahlreich | numerous | 🐜 | zahlreiche Fans
zusätzlich | additional | ➕ | ein zusätzliches Training
völlig | completely | 💯 | Das ist völlig richtig.
extrem | extremely, extreme | 🌋 | Es ist extrem heiß.
relativ | relatively | ⚖️ | relativ leicht
überhaupt nicht | not at all | 🙅 | Das stimmt überhaupt nicht!
gering | low, small | 🔻 | ein geringer Unterschied
niedrig | low | 🪑 | Opposite: hoch.
komplett | complete | 🧩 | Das Team ist komplett.
begrenzt | limited | 🚧 | begrenzte Plätze
jeweils | each, each time | 👥 | Es spielen jeweils fünf Spieler.`,
  D('Almost! 😅', [['👨', 'Und? Habt ihr gewonnen?', 'So? Did you win?']], 'Beinahe! Es war extrem knapp.', 'Almost! It was extremely close.', ['Höchstens ein Hering.', 'Sämtliche Knie sind niedrig verreist.'])),
 P('b27c', 'Sicher oder nicht?', 'Certain or not', '🤷', `
eventuell | possibly | 🤔 | False friend: not "eventually"!
vermutlich | presumably | 🕵️ | Vermutlich regnet es.
wohl | probably; well | 💭 | Er ist wohl krank.
offenbar | apparently | 👀 | Offenbar ist niemand da.
voraussichtlich | expected, probably | 🔮 | Ankunft voraussichtlich 8.15 Uhr
endgültig | final, definite | 🏁 | die endgültige Entscheidung
eindeutig | clear, unambiguous | ☝️ | Das war eindeutig ein Foul!
absolut | absolutely | 💯 | absolut sicher
selbstverständlich | of course; natural | 👍 | Selbstverständlich helfe ich dir!
allerdings | however; indeed | ↩️ | Es ist schön, allerdings teuer.
jedoch | however | 🔀 | A formal word for "aber".
sowieso | anyway | 🤷 | Ich gehe sowieso einkaufen.
übrigens | by the way | 💡 | Übrigens, morgen ist frei.
schließlich | finally; after all | 🔚 | Schließlich haben wir gewonnen.
bloß | only, just | 🕯️ | Was ist bloß los?
eben | just; simply | ⏱️ | Er war eben noch hier.
halt | just, simply | 😌 | Das ist halt so.
eher | rather; sooner | ⏪ | Ich trinke eher Tee.
möglichst | as … as possible | 🚀 | möglichst schnell
offiziell | official | 📜 | die offizielle Webseite
vorläufig | for the time being | 🚧 | ein vorläufiger Plan`,
  D('Of course 👍', [['👵', 'Kannst du mir die Tasche tragen?', 'Can you carry my bag for me?']], 'Selbstverständlich! Ich gehe sowieso nach oben.', 'Of course! I am going upstairs anyway.', ['Eventuell bin ich ein Turm.', 'Die Tasche ist offenbar gestern Dienstag.'])),
 P('b27d', 'Sätze verbinden', 'Linking words', '🔗', `
bevor | before | ⏮️ | Bevor ich esse, wasche ich mir die Hände.
nachdem | after | ⏭️ | Nachdem wir gegessen hatten, spielten wir.
während | while, during | ⏸️ | Während du kochst, decke ich den Tisch.
seitdem | since then, since | 📆 | Seitdem ich übe, treffe ich besser.
sobald | as soon as | 🚦 | Sobald es klingelt, gehen wir.
solange | as long as | ⏳ | Solange es regnet, bleiben wir drinnen.
damit | so that; with it | 🎯 | Ich übe, damit ich besser werde.
sodass | so that (result) | ➡️ | Es regnete, sodass wir nass wurden.
obwohl | although | 🤷 | Obwohl es regnet, spielen wir.
falls | in case, if | ☂️ | Falls es regnet, nimm den Schirm!
indem | by doing | 🛠️ | Man lernt, indem man übt.
sondern | but (rather) | 🔀 | nicht rot, sondern blau
daher | therefore | 🧠 | Es ist spät, daher gehe ich.
deswegen | that is why | 💡 | Same as "deshalb".
wegen | because of | 🌧️ | wegen des Wetters
zwar | it is true (… but) | ⚖️ | Es ist zwar klein, aber schön.
einerseits | on the one hand | 👈 | einerseits …, andererseits …
andererseits | on the other hand | 👉 | It follows "einerseits".
entweder | either | 🅰️ | entweder Tee oder Saft
weder | neither | 🚫 | weder Fisch noch Fleisch
sowohl | both | ✌️ | sowohl Mama als auch Papa
nebenbei | besides, on the side | 🧺 | Nebenbei hört er Musik.
umso | all the more | 📈 | umso besser! = all the better!`,
  D('Rain or not ☔', [['👦', 'Spielt ihr heute draußen?', 'Are you playing outside today?']], 'Ja, obwohl es regnet!', 'Yes, although it is raining!', ['Ja, entweder Montag noch Käse.', 'Weder die Tür, deswegen blau.'])),
 P('b27e', 'Welcher? Wer? Warum?', 'Pointing and asking', '👉', `
derselbe | the same | 👯 | derselbe Ball, dieselbe Tasche, dasselbe Trikot
solch ein | such a | 😲 | solch ein schönes Tor!
irgendein | some … or other | 🎲 | irgendein Buch
irgendjemand | somebody (or other) | 🧍 | Irgendjemand hat angerufen.
irgendetwas | something (or other) | 📦 | Möchtest du irgendetwas essen?
manche | some (but not all) | 👥 | Manche mögen es, manche nicht.
meistens | mostly, usually | 📊 | Meistens gehe ich zu Fuß.
eigen | own | 🔑 | mein eigenes Zimmer
einzig | only, single | ☝️ | das einzige Problem
selber | oneself | 💪 | Ich mache es selber!
der letzte | the last | 🏁 | das letzte Spiel
der obere | the upper | ⬆️ | das obere Regal
der mittlere | the middle one | ↕️ | der mittlere Stuhl
der vordere | the front one | ⏩ | die vordere Reihe
der innere | the inner | 🎯 | der innere Kreis
wieso | why | ❓ | Same as "warum".
weshalb | why, for what reason | 🤔 | A bit more formal than "warum".
worum | about what | 💬 | Worum geht es?
sogenannt | so-called | 🏷️ | der sogenannte Experte
das Lieblingsspiel | the favourite game | ❤️ | Lieblings- = favourite: Lieblingsfarbe, Lieblingsessen`,
  D('Why? ❓', [['👩', 'Wieso machst du das selber?', 'Why are you doing that yourself?']], 'Weil ich es lernen möchte.', 'Because I want to learn it.', ['Weil derselbe Fisch klingelt.', 'Beide, mit dem inneren Löffel.'])),
 P('b27f', 'Eigenschaften', 'Adjectives 1', '🏷️', `
ähnlich | similar | 👯 | Sie sehen sich ähnlich.
unterschiedlich | different | 🎭 | unterschiedliche Farben
allgemein | general | 🌐 | im Allgemeinen = in general
speziell | special, especially | ⭐ | speziell für Kinder
besonderer | special | 💎 | ein besonderer Tag
individuell | individual | 🧍 | individuelles Training
üblich | usual | 🔁 | wie üblich = as usual
seltsam | strange | 👽 | ein seltsames Geräusch
merkwürdig | odd | 🤨 | Same idea as "seltsam".
unheimlich | spooky | 👻 | ein unheimliches Haus
unglaublich | unbelievable | 🤯 | Unglaublich, wir haben gewonnen!
wahnsinnig | crazy, incredibly | 🤪 | wahnsinnig schnell
riesig | huge | 🐘 | ein riesiger Hund
notwendig | necessary | ❗ | Ist das notwendig?
erforderlich | required | 📋 | A formal word for "notwendig".
sinnvoll | sensible, useful | 💡 | der Sinn (sense) + voll
sinnlos | pointless | 🌀 | der Sinn + -los
vergeblich | in vain | 🎣 | Er suchte vergeblich.
schlimm | bad, terrible | 😖 | Ist es schlimm?
ernst | serious | 😐 | Meinst du das ernst?
ernsthaft | serious, seriously | 🧐 | ein ernsthaftes Gespräch
peinlich | embarrassing | 😳 | Das ist mir peinlich!`,
  D('Strange noise 👻', [['👧', 'Hast du dieses seltsame Geräusch gehört?', 'Did you hear that strange noise?']], 'Ja, unheimlich! Aber es war nur die Katze.', 'Yes, spooky! But it was only the cat.', ['Ja, es war ähnlich gewaschen.', 'Das Geräusch hat riesige Socken gekauft.'])),
 P('b27g', 'Wie ist das?', 'Adjectives 2', '🧊', `
angenehm | pleasant | 🌤️ | eine angenehme Temperatur
weich | soft | 🧸 | ein weiches Kissen
hart | hard | 🪨 | ein harter Boden
dicht | thick, dense; tight | 🌫️ | dichter Nebel
locker | loose, relaxed | 😎 | Bleib locker!
kräftig | strong, powerful | 💪 | ein kräftiger Spieler
erschöpft | exhausted | 😩 | Nach dem Spiel war ich erschöpft.
aufmerksam | attentive | 👂 | aufmerksam zuhören
interessiert | interested | 🙋 | interessiert an + Dativ
abhängig | dependent | 🔗 | abhängig von + Dativ
bereit | ready | 🏁 | Bist du bereit?
anwesend | present | ✅ | Alle sind anwesend.
abwesend | absent | 🚫 | Zwei Schüler sind abwesend.
automatisch | automatic | 🤖 | Die Tür öffnet automatisch.
fließend | fluent; running (water) | 🌊 | Sie spricht fließend Deutsch.
gründlich | thorough | 🔍 | gründlich putzen
verständlich | understandable | 👌 | klar und verständlich
sichtbar | visible | 👁️ | -bar = -able
zugänglich | accessible | 🚪 | für alle zugänglich
zentral | central | 🎯 | Die Wohnung liegt zentral.
menschlich | human | 🧑 | Fehler sind menschlich.
passiv | passive | 🛋️ | Opposite: aktiv.
realistisch | realistic | 🌍 | ein realistischer Plan`,
  D('Ready? 🏁', [['🧑‍🏫', 'Seid ihr alle bereit?', 'Are you all ready?']], 'Fast! Zwei Spieler sind noch abwesend.', 'Almost! Two players are still absent.', ['Ja, wir sind aus weichem Strom.', 'Der Boden spricht fließend Suppe.'])),
 P('b27h', 'Wo genau?', 'Place words', '📍', `
innen | inside | 🏠 | innen warm, außen kalt
außen | outside | 🌳 | Von außen sieht es alt aus.
innerhalb | within, inside | ⭕ | innerhalb einer Woche
außerhalb | outside of | 🗺️ | außerhalb der Stadt
äußerlich | external, on the outside | 🧴 | nur äußerlich anwenden
mitten | in the middle of | 🎯 | mitten in der Nacht
daneben | next to it; missed | 🏀 | Der Ball ging daneben!
voraus | ahead | 🚀 | im Voraus = in advance
aufwärts | upwards | ⬆️ | Es geht aufwärts!
abwärts | downwards | ⬇️ | Der Weg geht abwärts.
raus | out | 🚪 | Everyday word: Raus hier!
rein | in; pure | 📥 | Komm rein!
rauf | up | 🧗 | Everyday word for "hinauf".
runter | down | 🛝 | Komm vom Baum runter!
durcheinander | mixed up, confused | 🌀 | Ich bin ganz durcheinander.
umgekehrt | the other way round | 🔄 | Nein, umgekehrt!
übrig | left over | 🍕 | Ist noch Pizza übrig?
ursprünglich | originally | 🌱 | Ursprünglich komme ich aus Wien.
ausschließlich | exclusively | ☝️ | ausschließlich für Mitglieder
einschließlich | including | 🧺 | bis einschließlich Freitag
genauso | just as | ⚖️ | genauso groß wie du
ebenso | likewise, just as | 👯 | Danke, ebenso!
ebenfalls | also, likewise | 🙋 | Danke, ebenfalls! = Same to you!
einheitlich | uniform, the same | 👕 | einheitliche Trikots`,
  D('Leftovers 🍕', [['👦', 'Ist noch etwas zu essen übrig?', 'Is there anything left to eat?']], 'Ja, im Kühlschrank ist noch Pizza.', 'Yes, there is still pizza in the fridge.', ['Ja, mitten im Onkel.', 'Nein, die Nacht ist innerhalb gelb.'])),
 P('b27i', 'So sagt man in Österreich', 'Words from Austria', '🎻', `
der Jänner | January (Austria) | ❄️ | In Germany: der Januar.
die Matura | the final school exam (A, CH) | 🎓 | In Germany: das Abitur.
der Fleischhauer | the butcher (Austria) | 🥩 | In Germany: der Metzger, der Fleischer.
das Stiegenhaus | the stairwell (Austria) | 🏢 | In Germany: das Treppenhaus.
der Nationalrat | the parliament (A, CH) | 🏛️ | In Germany: der Bundestag.
die Stiege | the stairs (Austria) | 🪜 | In Germany: die Treppe.
das Kaffeehaus | the café (Austria) | ☕ | Very famous in Vienna!
der Pensionist | the pensioner (Austria) | 👴 | In Germany: der Rentner.
pensioniert | retired | 🎣 | In Germany also: in Rente.
die Mobilbox | the voicemail (Austria) | 📱 | In Germany: die Mailbox.
die Bankomatkarte | the bank card (Austria) | 💳 | In Germany: die EC-Karte.
der Bankomat | the cash machine (A, CH) | 🏧 | In Germany: der Geldautomat.
der Kasten | the wardrobe (Austria) | 🚪 | In Germany: der Schrank.
der Sessel | the chair (Austria); the armchair | 🪑 | In Germany it is a soft armchair.
die Marille | the apricot (Austria) | 🍑 | In Germany: die Aprikose.
der Paradeiser | the tomato (Austria) | 🍅 | In Germany: die Tomate.
der Erdapfel | the potato (Austria) | 🥔 | In Germany: die Kartoffel.
das Schlagobers | the whipped cream (Austria) | 🍦 | In Germany: die Schlagsahne.
heuer | this year (Austria) | 📅 | In Germany: dieses Jahr.
Servus! | Hi! Bye! (Austria, Bavaria) | 👋 | For friends.`,
  D('In Vienna ☕', [['👩‍🍳', 'Servus! Was darf es sein?', 'Hi! What would you like?']], 'Einen Kakao mit Schlagobers, bitte!', 'A hot chocolate with whipped cream, please!', ['Einen Jänner mit Stiege, bitte!', 'Der Erdapfel ist pensioniert.'])),
 P('b27j', 'So sagt man in der Schweiz', 'Words from Switzerland', '🏔️', `
das Velo | the bicycle (Switzerland) | 🚲 | In Germany: das Fahrrad.
das Billett | the ticket (Switzerland) | 🎫 | In Germany: die Fahrkarte.
der Coiffeur | the hairdresser (Switzerland) | 💇 | In Germany: der Friseur.
die Glace | the ice cream (Switzerland) | 🍨 | In Germany: das Eis.
das Poulet | the chicken to eat (Switzerland) | 🍗 | In Germany: das Hähnchen.
die Konfitüre | the jam | 🍓 | In Germany mostly: die Marmelade.
der Pöstler | the postman (Switzerland) | 📮 | In Germany: der Briefträger.
der Abwart | the caretaker (Switzerland) | 🔧 | In Germany: der Hausmeister.
der Zvieri | the afternoon snack (Switzerland) | 🍎 | Eaten at four o'clock: um vier!
der Znüni | the morning snack (Switzerland) | 🥪 | Eaten at nine o'clock: um neun!
parkieren | to park (Switzerland) | 🅿️ | In Germany: parken.
grillieren | to barbecue (Switzerland) | 🔥 | In Germany: grillen.
der Kanton | the canton | 🗺️ | Switzerland has twenty-six.
der Franken | the franc | 💰 | Money in Switzerland.
der Rappen | the centime (Swiss cent) | 🪙 | Hundred of them make one Franken.
der Schweizer | the Swiss (man) | 🇨🇭 | A woman: die Schweizerin.
schweizerisch | Swiss | 🧀 | schweizerischer Käse
der Ständerat | the Council of States (Switzerland) | 📜 | The second chamber of the Swiss parliament.
der Stadtpräsident | the mayor (Switzerland) | 🔑 | In Germany: der Bürgermeister. Also: der Ammann.
der Regierungsrat | the cantonal government (Switzerland) | 👥 | It leads a canton.
der Bundesrat | the Federal Council (Switzerland) | 🏛️ | Seven people lead the country.
Grüezi! | Hello! (Switzerland) | 👋 | Polite, in Swiss German.
Merci! | Thank you! (Switzerland) | 🙏 | A French word that everyone uses.`,
  D('In Zurich 🏔️', [['👨‍💼', 'Grüezi! Möchtest du eine Glace?', 'Hello! Would you like an ice cream?']], 'Ja, gern! Wie viele Franken kostet sie?', 'Yes, please! How many francs is it?', ['Ja, mit Velo und Kanton.', 'Der Pöstler ist aus Konfitüre.'])),
 P('b27k', 'Abkürzungen und Reste', 'Short forms and last words', '🔠', `
der Azubi | the apprentice (short form) | 🧑‍🔧 | From: der Auszubildende.
die WG | the shared flat | 🏘️ | From: die Wohngemeinschaft.
der ICE | the ICE high-speed train | 🚄 | The fastest German train.
das TV | the TV | 📺 | Same as "der Fernseher".
das heißt | that is (d. h.) | 👉 | Short: d. h.
und so weiter | and so on (usw.) | ➡️ | Short: usw.
beziehungsweise | or rather, respectively (bzw.) | 🔀 | Short: bzw.
et cetera | et cetera (etc.) | 📜 | Short: etc.
das Obergeschoss | the upper floor (OG) | ⬆️ | Short: OG.
das Untergeschoss | the basement (UG) | ⬇️ | Short: UG.
der Trend | the trend | 📈 | Many: die Trends.
der Spot | the (advertising) spot | 🎬 | Many: die Spots.
live | live | 🔴 | Das Spiel kommt live im Fernsehen.
checken | to check, to get it | ✅ | Everyday word: Hast du das gecheckt?
twittern | to tweet | 🐦 | From English.
betrunken | drunk | 🥴 | Wer betrunken ist, darf nicht fahren.
verpflegen | to feed, to cater for | 🍲 | Im Camp werden wir gut verpflegt.
vergnügt | cheerful, merry | 😄 | ein vergnügtes Kind
frieren | to be cold, to freeze | 🥶 | fror, hat gefroren
funktionieren | to work, to function | ⚙️ | Das funktioniert nicht.
passen | to fit, to suit | 👕 | Das Trikot passt mir.
mobil | mobile | 📱 | mobil telefonieren
der Pinguin | the penguin | 🐧 | Many: die Pinguine.`,
  D('Too small 👕', [['👩', 'Passt dir das neue Trikot?', 'Does the new jersey fit you?']], 'Nein, es ist zu klein.', 'No, it is too small.', ['Nein, es friert auf Deutsch.', 'Ja, usw. ist mein Bruder.'])),
 { id: 'hoer27', title: 'Hören: Die Durchsage im Stadion', sub: 'Listening story 23 · Before the All-Star game', emoji: '🏟️',
  story: { title: 'Die Durchsage im Stadion', listen: true, lines: [
   ['Liebe Zuschauerinnen und Zuschauer, herzlich willkommen im Stadion!', 'Dear spectators, a warm welcome to the stadium!'],
   ['Wegen eines Staus auf der Autobahn beginnt das Spiel voraussichtlich eine halbe Stunde später.', 'Because of a traffic jam on the motorway, the game is expected to start half an hour later.'],
   ['Bis dahin können Sie sich im Erdgeschoss etwas zu essen holen.', 'Until then you can get something to eat on the ground floor.'],
   ['Sowohl die Halle als auch die Toiletten sind Nichtraucherbereiche.', 'Both the hall and the toilets are non-smoking areas.'],
   ['Der kleine Anton wartet an der Information auf seine Eltern.', 'Little Anton is waiting for his parents at the information desk.'],
   ['Er trägt ein grünes Trikot mit der Nummer sieben.', 'He is wearing a green jersey with the number seven.'],
   ['Vielen Dank für Ihr Verständnis und viel Vergnügen beim Spiel!', 'Thank you for your understanding and enjoy the game!']],
   qs: [['Warum beginnt das Spiel später?', 'Wegen eines Staus', 'Wegen des Wetters', 'Wegen eines Feuers'],
        ['Wo gibt es etwas zu essen?', 'Im Erdgeschoss', 'An der Information', 'Im dritten Stock'],
        ['Wer wartet an der Information?', 'Anton', 'Der Trainer', 'Antons Eltern']] } },
 { id: 'art27', title: 'Artikel: Drei Länder, eine Sprache', sub: 'Article 20 · The B1 finish line', emoji: '🗺️',
  story: { title: 'Drei Länder, eine Sprache', lines: [
   ['Deutsch wird nicht nur in Deutschland, sondern auch in Österreich und in der Schweiz gesprochen.', 'German is spoken not only in Germany, but also in Austria and Switzerland.'],
   ['Allerdings klingt es überall ein bisschen anders.', 'However, it sounds a little different everywhere.'],
   ['Während man in Berlin „Kartoffel“ sagt, heißt sie in Wien oft „Erdapfel“.', 'While people in Berlin say "Kartoffel", in Vienna it is often called "Erdapfel".'],
   ['In Zürich fährt man mit dem Velo und isst eine Glace.', 'In Zurich you ride a "Velo" and eat a "Glace".'],
   ['Obwohl es so viele Unterschiede gibt, verstehen sich die Menschen gut.', 'Although there are so many differences, people understand each other well.'],
   ['Wer bis hierher gelesen hat, darf stolz sein: Das war ein Text auf dem Niveau B1!', 'If you have read this far, you can be proud: that was a text at B1 level!']],
   qs: [['Wie sagt man in Wien oft zur Kartoffel?', 'Erdapfel', 'Velo', 'Glace'],
        ['Womit fährt man in Zürich?', 'Mit dem Velo', 'Mit dem Erdapfel', 'Mit dem Billett'],
        ['Was passiert trotz der Unterschiede?', 'Die Menschen verstehen sich', 'Niemand spricht Deutsch', 'Alle ziehen um']] } }
] }
  );
})(window.KL);
