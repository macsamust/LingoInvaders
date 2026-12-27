# Español Invaders

An old-school arcade game that teaches Spanish, from beginner to advanced. A word drops in from the top: shoot the alien carrying its match.

**Play:** https://macsamust.github.io/LingoInvaders/

![Gameplay](docs/game.png)

## Features
- Eight languages today: Español, Italiano, Português, Français, 日本語 (kana with romaji), Deutsch, 한국어 (hangul with romanization) and العربية (Arabic with romanization, right to left), picked on a cartridge screen; each keeps its own progress. Spanish, Portuguese and French have a region switch (Latin America/Spain, Brazil/Portugal, France/Canada)
- 16 vocabulary themes with beginner, intermediate and advanced words
- Verb drill across eleven tenses and moods: present, past, future, imperfect, subjunctive, conditional, perfect, past perfect, future perfect, commands and negative commands
- Save codes to move progress between devices (Settings, Data)
- Sentences, Listen, Phrases, Converse, Story, Daily Challenge and a review round
- Bosses, power-ups, Advanced mode and two-player turns
- Text size (Normal, Large, Huge), a magnifier lens and a fill-the-window button
- Installable as an app, with offline play

## Adding a language
Spanish is built into `index.html`. Other languages are content packs in `lang/`, for example `lang/it.js`. A pack sets `window.PACKS.<code>` with its words (`RAW`, `INT`, `ADV`), verbs with full conjugation tables (`VERBS` with `F`), `BUILD`, `STORY`, `CONVO`, `PHRASES`, `SENTS`, tense names and a `meta` block (name, voice locale, accent colour). Optional: `regions` (`names`, second voice locale `loc2`, and `alt` pronoun swaps), `ESP` (word swaps for the second region), per-verb `G` (alt-region forms) `elide` (French j') and `rom` (shows romaji in brackets after the kana; the brackets are not spoken). Japanese verbs reuse the six person slots as verb forms. Add the script tag before the main script in `index.html`, add the file to `CORE` in `sw.js`, add a card to `LCARDS`, and bump the version.

## Run it
It is a single static page. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

The service worker (`sw.js`) only runs over http(s), not from a file path. After a release, bump `VERSION` in `sw.js` so players get the new files.

## Install on a phone
- Android and desktop Chrome: use the **Install app** button on the menu.
- iPhone and iPad (Safari): Share, then **Add to Home Screen**.

## Files
`index.html` (the whole game), `manifest.webmanifest`, `sw.js`, icons, and `docs/` (screenshots).

## Releasing an update
1. Change `index.html` (and bump `APP_VERSION` near the install code).
2. Bump `VERSION` in `sw.js` (for example `esinv-v3`) so installed copies refresh.
3. Commit and push to `main`. GitHub Pages publishes in a minute or two.

Players who already have the app see a "new version is ready, tap to refresh" banner. The repo is the source of truth for the game.

## Feedback
The **Send feedback** link on the menu opens a pre-filled GitHub issue (it includes the game version, device and text size). Reporting needs a free GitHub account.

## Landing page and manual (v1.4)

- First-time players see a landing page: the game plays itself (silent, saves nothing), with instructions, controls and a PLAY button. It returns under **How to play** on the menu.
- `manual.html` is the player manual, linked from the landing page and the menu, and available offline.
