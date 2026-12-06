# Español Invaders

An old-school arcade game that teaches Spanish, from beginner to advanced. A word drops in from the top: shoot the alien carrying its match.

**Play:** https://macsamust.github.io/LingoInvaders/

![Gameplay](docs/game.png)

## Features
- 16 vocabulary themes with beginner, intermediate and advanced words
- Verb drill across eight tenses and moods, including commands, conditional and perfect
- Sentences, Listen, Phrases, Converse, Story, Daily Challenge and a review round
- Bosses, power-ups, Advanced mode and two-player turns
- Text size (Normal, Large, Huge), a magnifier lens and a fill-the-window button
- Installable as an app, with offline play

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
