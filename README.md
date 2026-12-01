# Hive Overdrive

A neon vertical shooter built with [Phaser 3](https://phaser.io). Fly a fighter against formation-flying alien squads, collect gems, buy upgrades between waves and take down the Broodmother boss every fourth wave.

## Play

Open `index.html` in a browser, or play the hosted version on GitHub Pages.

- **Phone:** drag anywhere to fly. Guns fire on their own. Tap the pink button for a nova bomb.
- **Keyboard:** arrow keys or WASD to fly, B for a bomb, P to pause, M to mute.

## Tech

One self-contained HTML file that works offline: the Phaser engine (MIT) and the Oxanium font (SIL OFL 1.1) are embedded in it. All art is drawn in code at startup and all sound is synthesized with the Web Audio API, so there are no asset files.

## Credits

- Weapon announcer voice ("Spread shot!", "Laser beam!"): generated with [Piper](https://github.com/rhasspy/piper) text-to-speech using its US English LibriTTS voice (speaker 805). The voice was trained on the [LibriTTS](http://www.openslr.org/60/) corpus by Heiga Zen et al., licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Copyright

Copyright © 2026. All rights reserved. This code may not be copied, modified or redistributed without permission.
