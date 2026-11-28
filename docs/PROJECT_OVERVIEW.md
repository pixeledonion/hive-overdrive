# Hive Overdrive: Project Overview

Last updated: 27 November 2026

**Play it:** https://pixeledonion.github.io/hive-overdrive/
**Code:** https://github.com/pixeledonion/hive-overdrive

## Goal

Build original, modern arcade shooter games with fluid controls, ship upgrades, strong weapons and power-ups, smart enemy waves, lots of shooting and kills, and good sound. Get player feedback on iPhone, then publish to the Apple App Store.

## What's been built

### 1. Hive Descent (first prototype)
- A classic-style invaders shooter: rows of aliens march side to side and descend, with destructible shields, a mystery saucer and waves that speed up.
- Plain JavaScript and HTML5 Canvas, one file, no libraries.
- Original pixel art drawn in code. Sound effects are synthesized with the Web Audio API.
- Playable link (private until shared): https://claude.ai/artifact/PKK9mBrWmiKV6y4eCVHKCz
- File: `game/hive-descent.html`

### 2. Hive Overdrive (main game)
- A neon vertical shooter built with the Phaser 3 game framework (version 3.80.1, loaded from cdnjs).
- Playable link (private until shared): https://claude.ai/artifact/3fmC36UhpN5zYuhV7o1Bxa
- File: `game/hive-overdrive.html` (about 950 lines, self-contained, no asset files)

**Controls**
- Phone: drag anywhere to fly, with the ship offset from your finger. Auto-fire. Pink button for a nova bomb.
- Keyboard: arrows or WASD, B for bomb, P to pause, M to mute.
- The ship accelerates smoothly, tilts and banks.

**Weapons and pickups**
- Spread shot and piercing laser, each with 5 power levels.
- Seeker pods: homing missiles (bought in the shop).
- Pickups: P (power), S/L (weapon swap), H (shield), B (bomb). Gems are pulled in by a magnet.

**Upgrade shop between waves (paid with gems)**
- Overclock (fire rate), Seeker Pods, Gem Magnet, Shield Cell, Nova Bomb, Spare Hull (extra life).

**Enemies**
- Drone: flies in, holds formation, dives at the player.
- Sniper: fires aimed shots.
- Tank: heavy armour, fires 5-shot spreads.
- Kamikaze: homes in on the player.
- Splitter: breaks into two minis when destroyed.
- Squads fly in along curved paths, form a swaying formation, then peel off to dive.
- Boss, "the Broodmother", every 4th wave: 3 phases (rings and aimed fans, then spirals, then a frenzy that also spawns kamikazes).

**Feel and effects**
- Particle explosions, shockwave rings, screen shake, hit-stop on big kills, white hit flashes.
- Chain multiplier for fast kills (up to x8), bonus points for grazing past bullets.
- Synthesized sound effects with pitch variation, plus a music loop that builds for the boss.
- High score saved on the player's own device.

**Testing so far**
- Run in a headless browser: title, wave 1, shop and the boss wave all worked with no errors.
- Not yet tested on a real iPhone or with players.

### 3. Music-synced levels (branch `music-levels`, in testing)
- Each level is one original track made in code, about 2 minutes (60 bars): intro, groove, drop, short breakdown, peak drop, outro.
- Every level ends in a boss fight: the track runs straight into a faster techno boss track (level tempo + 14 BPM) in the same key, with a 2-bar warning; the boss can be hit as soon as it appears and attacks once it has flown in.
- Level tempo rises 3 BPM per level from 122 (capped at 140); boss tracks run 136 BPM and up (capped at 158). Boss health grows each level, and early bosses fire less densely.
- Drums are modelled on the 808 and 909 drum machines; synths include offbeat and rolling basslines, 303-style acid, organ stabs, trance-gated saws, pads and a hoover lead for bosses.
- Red kamikazes come in packs (3 on wave 1, 12 by wave 2, 20 by wave 5) and take 4 hits instead of 2.
- Gameplay uses the original mechanics (decided 27 November 2026 after play-testing: they felt nicer than beat-locked fire): timed swarms fly in, form up, fire and dive. Waves run back to back through the level's track; near the end of the track no new wave starts, and the boss arrives when the boss track begins. The shop opens after each boss.
- Kept from the music experiment: explosion sounds land on the next 16th note, the background pulses on the kick, and once the last wave is cleared near the end of the track the music cuts to the boss on the next bar.
- The boss's three phases change the music: the acid gets louder, then harder kicks and faster hi-hats.
- Sound effects use the same drum machine and synths; gem pickups climb the track's scale.
- Test helpers: pick a start level on the title screen; N or the pause menu skips a level.
- Earlier experiments: `prototypes/rhythm-test.html` (branch `rhythm-sync-test`) proved the sync and tested using your own track. Using Suno tracks and stems is parked for later.

### 4. Ideas from the shmup research (branch `music-levels`, in testing)
- **Boss armour:** the Broodmother has an outer honeycomb armour (300 + 120 × level) that must be blasted away before the core (260 + 110 × level) can be hurt. Phase I "Armoured Brood" is the armour, Phase II "Exposed Core", Phase III "Royal Frenzy" below half core health.
- **Named boss phases with a flawless bonus:** title cards for each phase; clearing a phase without being hit pays 3,000 × phase × level plus gems.
- **Sting proximity bonus:** kills within 200 px of the ship drop 1 to 5 extra gems by distance; two faint gold rings show the zone.
- **Breakable boss parts:** two wings (side fans), mandibles (aimed bursts) and two pods (rings). Breaking a part stops its attack, makes the core attack faster, and drops gems; breaking all five pays an "Exoskeleton Strip" bonus.
- **Hover focus:** holding your finger still for a quarter second (or holding Shift) narrows the gun into the piercing laser, slows the ship and shows the hitbox.
- Each level rotates through six track styles (Progressive House, Trance, Acid Trance, Deep Progressive, Goa, Piano House) in a new key, and has its own sky colour. The wave number is no longer shown.
- **Slower weapon power:** each power level needs more power-ups (1, 2, 3, then 4), shown as pips next to the weapon; power-ups drop less often, and enemy health gains 10% per wave. **Difficulty buttons** on the title screen replace "tap to launch": Easy (drone 2, sniper 3, splitter 5, tank 12 hits) or Normal (3, 4, 6, 14).
- Not built yet: the practice menu for cleared boss phases.
- Research reports: `docs/research/top-10-shmups.md` (ten great shmups) and `docs/research/super-aleste.md` (Super Aleste's weapon modes, power-as-armour and pacing, with ideas for Hive Overdrive).

## Decisions and recommendations so far

| Topic | Decision or recommendation |
|---|---|
| Originality | Keep games original: own names, art and characters. Don't copy existing games or use their trademarks (for example "Space Invaders") in names or App Store listings. |
| Engine for now | Phaser 3: fast to iterate, playable links in minutes. |
| Engine later | Consider Godot 4 for a polished native iPhone release. |
| Path to iPhone | Wrap the Phaser game with Capacitor, build in Xcode on a Mac, test with TestFlight, then submit. |
| App Store needs | Apple Developer Program ($99/year), a Mac with Xcode, icons, screenshots, privacy policy, age rating. |
| App Review risks | Must feel like a real app (offline, full-screen, haptics, menus), not a website in a wrapper. Must be clearly original. |
| What Claude can do on a Mac | Install tools, build, run the simulator, make icons, archive and upload. You must enrol, sign in, accept agreements, test on your phone and press Submit. |

## Open items (parked for later)

### Hosting for player testing
- **Current setup (27 November 2026):** the code is in the GitHub repository `pixeledonion/hive-overdrive`, which is public for now. GitHub Pages serves `index.html` from the `main` branch at **https://pixeledonion.github.io/hive-overdrive/**. Every push to `main` updates the live game within a minute or two.
- To hide the code later: make the repository private and move hosting to Cloudflare Pages (Option C below).
- **Option A: Claude link.** Share from the page's Share menu. Easiest, but testers may need to sign in to claude.ai.
- **Option B: GitHub Pages.** A free public link, but the repository must be public, so the code is visible.
- **Option C (recommended to keep code hidden):** a private GitHub repo plus Cloudflare Pages or Netlify, with the code scrambled (minified and obfuscated) before publishing. Optional password.
- **Option D: itch.io.** Upload a zip, password-protect the page, and testers can comment.
- Note: any browser game can be viewed by a determined person. Scrambling makes copying hard; copyright gives legal protection. Add an "All rights reserved" notice.
- GitHub is connected to Claude. Pushing from a Claude Code session may need the "Accept edits" permission mode, because Auto mode's safety check can block pushes.

### Choosing a Mac
- Any Apple Silicon Mac works for 2D games.
- Get at least 16 GB of memory (24 to 32 GB preferred) and 512 GB to 1 TB of storage.
- Suggested: a Mac mini (best value, desk-based) or a MacBook Air (portable). A MacBook Pro only for bigger 3D projects.
- Check the current lineup and Apple's refurbished store before buying.

## Ideas backlog

- **Feedback:** a form on the game-over screen (star rating, phone model, comment, auto-filled score and wave) and a leaderboard.
- **Weapons:** charge beam, chain lightning, rear gun, orbiting drones.
- **Enemies:** shielded flankers, teleporters, mine-layers, snake-formation squads.
- **Bosses and progression:** a new boss every 4 waves, and a galaxy map of sectors with different backgrounds and music.
- **Feel:** vibration, slow motion on the last kill of a wave, a last-life danger pulse, bloom, ship trails, enemies breaking into pieces.
- **Menus:** a proper start menu, settings, pause menu and end-of-run stats.
- **Keep players coming back:** unlockable ships, permanent upgrades, daily challenge, Game Center leaderboards.
- **App readiness:** offline font bundling, Capacitor project setup.

## Player testing questions

1. Was it clear how to play without being told?
2. Did the controls feel smooth? Was your thumb in the way?
3. What wave did you reach? Too hard or too easy anywhere?
4. Any stutter or slowdown? Which iPhone model?
5. What did you want more of?
