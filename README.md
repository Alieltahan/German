# Korb-Liga: Basketball Deutsch 🏀

A small, free German-learning game for children (made for a 7-year-old), with a basketball theme. 294 packs in three levels: Level 1 (stages 1 to 5, the basics), Level 2 (stages 6 to 16, the Goethe-Institut's A2 word list) and Level 3 (stages 17 to 27, its B1 word list).
It is plain HTML, CSS and JavaScript. No installs, no server, no account.

## What is inside

| Stage | Name | Topics |
|---|---|---|
| 1 | Straßenplatz (Street Court) | Greetings, how are you, name and age, numbers 1-100, commands, colors, body, feelings, classroom phrases, politeness |
| 2 | Schulmannschaft (School Team) | Family, food, fruit and vegetables, school, home, rooms, animals, toys, "Ich mag / Ich habe" |
| 3 | Liga (League) | Weekdays, months, seasons, daily routine, question words, clothes, shopping, hobbies |
| 4 | Profi (Pro) | Past tense basics, basketball words, directions, opinions, weather, jobs, restaurant, telling time, a short story |
| 5 | Nationalmannschaft (National Team) | Connecting words, plans, talking about yourself, travel, writing a card, phone calls, two short stories |
| 6 | Jugendliga (Youth League) | School subjects, at the bakery, my day, birthdays, at the table, more food, school things, more family, two articles (school, basketball in Germany) |
| 7 | Bundesliga (Pro League) | In the city, at the doctor, making plans, phones and messages, places, nature, more body words, opposites, two articles (Germany, festivals) |
| 8 | Champions League | Opinions, healthy living, describing people, holidays, useful verbs, how often, describing things, an article on health and a longer story |
| 9-16 | EuroLeague to Ruhmeshalle | The rest of A2: home, clothes, travel, media, jobs, food, numbers, school, computers, sport, small words |
| 17 | Trainingslager (Training Camp) | Level 3 (B1): everyday life, home, kitchen, body, health |
| 18 | Auswärtsspiel (Away Game) | Family, friendship, feelings, character |
| 19 | Pokalrunde (Cup Round) | School, language, opinions, exam words |
| 20 | Achtelfinale (Round of 16) | Travel and traffic |
| 21 | Viertelfinale (Quarter-final) | Shopping, money, offices, tools |
| 22 | Halbfinale (Semi-final) | Work, science, technology |
| 23 | Finale (Final) | Media, culture, sport, free time |
| 24 | Meisterfeier (Champions' Party) | Nature, weather, animals, environment, measures |
| 25 | Allstar-Spiel (All-Star Game) | Politics, society, law, history |
| 26 | Weltauswahl (World Selection) | Useful verbs and general nouns |
| 27 | Legendenliga (Legends League) | Small words, connectors, adjectives, words from Austria and Switzerland |

Each pack has up to four modes:

- **Lernen**: flashcards with a speaker button, a "say it like" guide and a sound trick
- **Spiel**: a quiz where every right answer sinks a basketball shot (1 to 3 stars)
- **Gespräch**: finish a short conversation by choosing the right reply
- **Lesen**: read a short story line by line, then answer three questions

**Grammatik** (grammar): short lessons, each with a plain explanation, a colour-coded table (blue der, red die, green das), a Remember box and a Watch out note, at the bottom of the level pages (sein, haben, der/die/das, mein/meine, plural, verb in second place, ich möchte, past tense, weil). Each has a kid-friendly explanation with spoken examples and a short shooting quiz that earns stars.

**Where Level 2 comes from**: topics and grammar were chosen from the Goethe-Institut's public A2 exam description for young people (*Fit in Deutsch 2*, topic, word and grammar lists). All sentences and articles are original. Every word of the alphabetical A2 list and every topic of its grammar list appears in the game. It has no writing or speaking tasks like the real exam, and it is not connected to the Goethe-Institut.

**Where Level 3 comes from**: the words follow the Goethe-Institut's public B1 word list (*Goethe-Zertifikat B1*); words used only in Austria or Switzerland are marked. The 28 grammar lessons cover the usual B1 topics (relative clauses, passive, Konjunktiv II, genitive, connectors). The example sentences, stories and articles are original. Level 3 cards have a usage tip instead of a "say it like" guide, because by then a child can read German sounds and hears the recorded voice.

**Repeat after me** (Nachsprechen): the voice says a word, the child says it out loud, then taps Next. Play repeats the word. On the map (8 mixed words) and in every pack.

**YouTube practice / Songs**: every stage page links to three YouTube searches that match its topic. They are searches, not fixed videos, so a grown-up should pick the video. The list is in `js/data/videos.js`.

**More grammar practice**: 75 lessons across all 27 stages. A practice round picks 6 random items from a lesson, mixing four kinds of exercise so it never feels repetitive: choose the word, build the sentence from tiles, type the missing word, and spot the wrong sentence. The extra exercises and new lessons live in `js/data/grammar2.js` and, for Level 2, `js/data/grammar3.js` to `grammar5.js`, and for Level 3 `grammar6.js` and `grammar7.js`.

**Hören** (listening): hear a German word or sentence and pick the English meaning; results feed the spaced review. In stories, **Read all** reads every line aloud and highlights the current one (tap again to stop). **Listening stories** (23, from stage 9): the text stays hidden until **Show the text**, so he listens first. In a level file this is `listen: true` in the story.

**Wortschatz-Album**: all words as collectible cards on one page, shaded by how well each is known (not met, new, learning, strong, mastered), with tap-to-hear details. Reached from the map.

**Memory**: flip cards to pair each German word with its picture and English meaning. Matches count for the spaced review.

**Blitz**: a 30-second timed round in each pack; the best score per pack is remembered.

**Trophies**: 64 badges (one per stage, one per boss, stars, words met and mastered, practice days, mission streaks, Blitz) worked out from saved progress, with progress bars for the ones not yet earned.

**Sound lab** (Aussprache): 17 German sounds (ä ö ü, both ch sounds, sch, st/sp, ei/ie/eu, z, w, v, s, ß, r, j) with a how-to and three words each to hear. **Voice speed** (− and +, 50% to 120%, on word cards, Repeat after me, stories, the sound lab and the voice check) changes all spoken German; it is saved on the device.

**English hints** are hidden by default (flashcard translation, conversation lines and scene, story lines, grammar examples). A 👁️ Show English button reveals them on that screen only; every new card or question starts hidden again.

**Review sheet** (`review.html`): every German text in the game (words, dialogues, stories, grammar, sounds) in tables with a correction column, printable or as a CSV, so a native speaker can check it. **Voice check** (Parents' corner): checks that the recorded voice loads, shows the device's backup voice and plays a test sentence.

**Songs** (Reime & Lieder): five short chants (counting, good morning, basketball, colours, and the traditional *Alle meine Entchen*) with a sing-along that highlights each line. The chants are original; no copyrighted lyrics.

**Boss rounds**: at the top of each level page, 10 mixed questions from the whole level (picture to German, listening, conversation replies). It unlocks when every pack of the level has a star and earns its own stars plus a badge.

**Reward shop**: stars can be spent once on balls and court colours (stored on the device). Each ball changes the whole game in every quiz: volleyball (net), soccer (goals), tennis (net and lines), softball (glove), space ball (portal) and star ball (bucket), each with its own field colours, its own ball flight and a German cheer (Korb!, Punkt!, Tor!, Treffer!). The ball he picks also replaces the basketball icon in every button, score bar, the logo and the sticker chart title. Spending never lowers the pack stars that unlock levels or the sticker chart.

**Offline and install**: when served over https (for example GitHub Pages) or localhost, a service worker (`sw.js`) caches the whole game so it works without internet, and `manifest.webmanifest` lets it be added to a home screen. When you change any file, bump `CACHE` in `sw.js` so devices fetch the new version; the smoke test checks that every file the game loads is in the cache list.

**Buchstabensalat**: put scrambled letters in order to spell a word (single words of 3 to 10 letters; the article is shown). **My player**: name, jersey number and colour shown on the map. **Last 7 days** in the Parents' corner: answers per day, days practiced and accuracy.

**Üben** (practice): type the German word (translate from a picture, or dictation: listen and type), with ä ö ü ß keys, a hint button and one "almost" retry. Short phrases are typed; whole sentences are built from word tiles. Answers are checked forgivingly: capitals, punctuation and a missing article do not matter, and `ae`/`oe`/`ue`/`ss` count as ä/ö/ü/ß.

**Daily mission**: every day about 5 words, a few new ones and a few due for review (spaced review with boxes of 1, 3, 7, 14 and 30 days), then a short shooting quiz. A right answer moves a word up a box, a wrong answer sends it back to box 0. Finishing a mission keeps a day streak going.

A stage unlocks after the player wins at least one star in every pack of the stage before it.
A "Parents" button on the map opens all levels so a child can move at their own pace.

## Parent guide

`guide.html` (also linked from the parents' corner) explains a 10-minute session, a suggested pace built from the packs, practice ideas away from the screen, a pronunciation cheat sheet, tips for when a child is stuck, and what to look for at each level. It prints well.

## How to use it

Open `index.html` in any modern browser (Chrome, Safari, Edge, Firefox), on a phone or a computer.

## Host it for free with GitHub Pages

1. Make sure the repository is **public** (GitHub Pages on a private repository needs a paid plan).
2. Merge this branch into `main`.
3. Go to **Settings -> Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
4. After a minute the game is live at `https://<your-username>.github.io/<repository-name>/`.

## Project structure

```
index.html            page shell: loads the files below, in order
css/
  base.css            colors, page layout, header, typography
  components.css      buttons, answer options, progress bar, speaker button
  screens.css         level map, flashcards, court, conversation, story
js/
  namespace.js        creates the single global object KL
  data/               schema.js (helpers), courses.js (Levels 1 to 3), level1.js ... level27.js (one file per stage), words2.js (12 extra A2 word packs for stages 6 to 8), grammar*.js (lessons), videos.js
  core/               utils, storage (progress), voice (recorded German), speech (recorded voice with the device voice as backup), router, progress reports, textmatch (answer checking)
  components/         ui.js (stars, answer buttons, court animation, chat bubbles), typing.js, tiles.js
  screens/            home, levelMenu, packMenu, learn, game, talk, read, result
  app.js              start-up
audio/                the recorded voice, one bundle per pack (made by tools/voice)
assets/img/           drawn SVG pictures used instead of emoji where emoji fit poorly
stickers.html         printable sticker chart (uses js/stickers.js, css/stickers.css)
guide.html            printable parent guide: session plan, pace table, offline activities, pronunciation cheat sheet
tools/voice/          lists every spoken phrase and records it
tests/smoke.js        headless browser check (node tests/smoke.js, needs Playwright)
```

Plain script files are used on purpose (no ES modules, no build step), so the game also works
when `index.html` is opened straight from disk.

### Adding content

Add a pack to a level file in `js/data/`. A word is `[german, english, emoji, pronunciation, tip, optionalPicture]`. The picture is a file name inside `assets/img/` and replaces the emoji.
Level 3 files use the shorter `P(id, title, subtitle, emoji, words, ...conversations)`, with one word per line: `german | english | emoji | tip`.
A conversation is `D(context, [[avatar, german, english]], rightReply, englishOfReply, [wrong1, wrong2])`.
A story pack has `story: { title, lines: [[german, english]], qs: [[question, right, wrong1, wrong2]] }`.

## Good to know

- **The German text has not been reviewed by a native speaker.** Vocabulary, sentences and pronunciation guides were written by an AI and checked carefully, but a German teacher or tutor should skim them before the child relies on them.
- **Sound** is a recorded German voice: "Thorsten", a free AI voice (CC0, [Thorsten-Voice](https://github.com/thorstenMueller/Thorsten-Voice), made with Piper). Every phrase is an MP3 inside `audio/<bundle>.js`, loaded when first needed. If one can't load, the browser's own German voice is used instead.
- **After changing German text**, run the two commands at the top of `tools/voice/make_voice.py` and bump `AUDIO` in `sw.js`. `tools/voice/sounds.json` corrects words the voice says wrong. The smoke test fails if a phrase has no recording.
- **Pronunciation guides** ("say it like...") are written for English speakers and are only approximations.
- **Progress** (stars) is saved in the browser's local storage on that one device. Clearing browser data resets it.
- There is no microphone or speech-recognition feature.
- Pictures are mostly emoji (rough illustrations). A few words have drawn SVG pictures in `assets/img/`.
