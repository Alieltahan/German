/* Pronunciation lab: German sounds that English speakers find new. words = [german, english, how it sounds] */
(function (KL) {
  KL.data.sounds = [
    { id: 'ae', sym: 'ä', emoji: '🐻', title: 'ä', how: 'Like the "e" in "bed". Open your mouth a little.', words: [['der Bär', 'bear', 'bair', '🐻'], ['der Käse', 'cheese', 'KAY-zuh', '🧀'], ['spät', 'late', 'shpayt', '🌃']] },
    { id: 'oe', sym: 'ö', emoji: '🦁', title: 'ö', how: 'Round your lips like "oh", but say "eh" instead.', words: [['schön', 'beautiful', 'shurn', '🌸'], ['der Löwe', 'lion', 'LUR-vuh', '🦁'], ['der Ölbaum', 'olive tree', 'URL-bowm', '🌳']] },
    { id: 'ue', sym: 'ü', emoji: '🚪', title: 'ü', how: 'Round your lips like "oo", but say "ee" instead.', words: [['die Tür', 'door', 'tuer', '🚪'], ['grün', 'green', 'gruen', '🟢'], ['müde', 'tired', 'MUE-duh', '😴']] },
    { id: 'ch1', sym: 'ch', emoji: '🐉', title: 'ch after a, o, u', how: 'The gargling dragon: a rough sound at the back of the throat.', words: [['das Buch', 'book', 'bookh', '📖'], ['die Nacht', 'night', 'nakht', '🌙'], ['das Loch', 'hole', 'lokh', '🕳️']] },
    { id: 'ch2', sym: 'ch', emoji: '🐍', title: 'ch after e, i, ä, ö, ü', how: 'The soft hiss of a snake: like the "h" in "huge".', words: [['ich', 'I', 'ikh', '🙋'], ['die Milch', 'milk', 'milkh', '🥛'], ['nicht', 'not', 'nikht', '🚫']] },
    { id: 'sch', sym: 'sch', emoji: '🤫', title: 'sch', how: 'Always "sh", like "Shh, be quiet!"', words: [['die Schule', 'school', 'SHOO-luh', '🏫'], ['der Fisch', 'fish', 'fish', '🐟'], ['schnell', 'fast', 'shnel', '💨']] },
    { id: 'st', sym: 'st / sp', emoji: '⚽', title: 'st and sp at the start', how: 'At the start of a word they sound like "sht" and "shp".', words: [['der Sport', 'sport', 'shport', '⚽'], ['der Stein', 'stone', 'shtyne', '🪨'], ['spielen', 'to play', 'SHPEE-len', '🏀']] },
    { id: 'ei', sym: 'ei', emoji: '👁️', title: 'ei', how: 'Sounds like the English word "eye". Careful: "ei" is not "ee"!', words: [['nein', 'no', 'nine', '🙅'], ['das Eis', 'ice cream', 'ice', '🍦'], ['eins', 'one', 'ines', '1️⃣']] },
    { id: 'ie', sym: 'ie', emoji: '🐘', title: 'ie', how: 'Sounds like "ee", a long sound. The "e" only makes the "i" long.', words: [['die Biene', 'bee', 'BEE-nuh', '🐝'], ['das Tier', 'animal', 'teer', '🐾'], ['sieben', 'seven', 'ZEE-ben', '7️⃣']] },
    { id: 'eu', sym: 'eu / äu', emoji: '🌳', title: 'eu and äu', how: 'Both sound like "oy" in "boy".', words: [['heute', 'today', 'HOY-tuh', '📅'], ['neun', 'nine', 'noyn', '9️⃣'], ['der Baum, die Bäume', 'tree, trees', 'bowm, BOY-muh', '🌳']] },
    { id: 'z', sym: 'z', emoji: '⚡', title: 'z', how: 'Always "ts", like in "cats".', words: [['zwei', 'two', 'tsvy', '2️⃣'], ['die Zeit', 'time', 'tsite', '⏰'], ['der Zug', 'train', 'tsook', '🚂']] },
    { id: 'w', sym: 'w', emoji: '🌬️', title: 'w', how: 'Sounds like English "v".', words: [['das Wasser', 'water', 'VAS-ser', '💧'], ['der Wind', 'wind', 'vint', '🌬️'], ['wir', 'we', 'veer', '👫']] },
    { id: 'v', sym: 'v', emoji: '🐦', title: 'v', how: 'Usually sounds like English "f".', words: [['der Vater', 'father', 'FAH-ter', '👨'], ['der Vogel', 'bird', 'FOH-gel', '🐦'], ['viel', 'a lot', 'feel', '💯']] },
    { id: 's', sym: 's', emoji: '☀️', title: 's before a vowel', how: 'At the start of a syllable before a vowel it is buzzy, like English "z".', words: [['die Sonne', 'sun', 'ZON-nuh', '☀️'], ['sehr', 'very', 'zair', '🌟'], ['das Haus', 'house', 'hows (ends with a sharp s)', '🏠']] },
    { id: 'ss', sym: 'ß', emoji: '🐍', title: 'ß', how: 'It is a sharp "ss". It comes after long vowels.', words: [['der Fuß', 'foot', 'foos', '🦶'], ['die Straße', 'street', 'SHTRAH-suh', '🛣️'], ['heiß', 'hot', 'hise', '🔥']] },
    { id: 'r', sym: 'r', emoji: '🐯', title: 'r', how: 'Made softly in the throat, not rolled with the tongue. At the end of a word it is soft, like "uh".', words: [['rot', 'red', 'roht', '🔴'], ['der Ball, der Spieler', 'ball, player', 'bal, SHPEE-ler', '🏀'], ['wir', 'we', 'veer', '👫']] },
    { id: 'j', sym: 'j', emoji: '🧒', title: 'j', how: 'Sounds like English "y" in "yes".', words: [['ja', 'yes', 'yah', '✅'], ['der Junge', 'boy', 'YUNG-uh', '👦'], ['das Jahr', 'year', 'yar', '🎂']] }
  ];
})(window.KL);
