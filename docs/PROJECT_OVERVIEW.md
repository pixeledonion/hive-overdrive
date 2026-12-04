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
- A neon vertical shooter built with the Phaser 3 game framework (version 3.80.1, embedded in the file so the game works offline).
- Playable link (private until shared): https://claude.ai/artifact/3fmC36UhpN5zYuhV7o1Bxa
- File: `game/hive-overdrive.html` (about 950 lines, self-contained, no asset files)

**Controls**
- Phone: drag anywhere to fly, with the ship offset from your finger. Auto-fire. Pink button for a nova bomb.
- Keyboard: arrows or WASD, B for bomb, P to pause, M to mute.
- The ship accelerates smoothly, tilts and banks.

**Weapons and pickups**
- Spread shot and piercing laser, each with 5 power levels.
- Seeker pods: homing missiles (bought in the shop).
- Pickups: P (power), a cycling weapon capsule (S/L/O, see section 5), H (shield), B (bomb). Gems are pulled in by a magnet.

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
- (Replaced on 28 November, see section 5.) Each level rotates through six track styles (Progressive House, Trance, Acid Trance, Deep Progressive, Goa, Piano House) in a new key, and has its own sky colour. The wave number is no longer shown.
- **Slower weapon power:** each power level needs more power-ups (1, 2, 3, then 4), shown as pips next to the weapon; power-ups drop less often, and enemy health gains 10% per wave. **Difficulty buttons** on the title screen replace "tap to launch": Easy (drone 2, sniper 3, splitter 5, tank 12 hits) or Normal (3, 4, 6, 14).
- Not built yet: the practice menu for cleared boss phases.
- Research reports: `docs/research/top-10-shmups.md` (ten great shmups) and `docs/research/super-aleste.md` (Super Aleste's weapon modes, power-as-armour and pacing, with ideas for Hive Overdrive).

### 5. Weapons, music and announcer update (merged to main 28 November 2026)
Built and play-tested on the `test/living-beam` branch, then merged. The previous main is backed up as the branch `backup/main-2026-11-28` (an earlier snapshot is the tag `v1-original`).

**Three weapons** (each with 5 power levels and its own hold-still focus form)
- **Spread Shot:** a fan of bolts. Focus folds it into a tight forward cone.
- **Laser Beam ("living beam"):** one continuous beam from the ship to the top of the screen, inspired by Super Aleste's laser. While moving, its top trails behind like a hose (sweep); holding still snaps it straight, violet and narrower, with 1.5 times damage (lance). Damage ticks every 0.05 s; it pierces normal enemies but stops at boss armour and boss parts. Homing tracers from level 2; from level 3 the core cuts up to 2 enemy bullets every 0.15 s, but never boss bullets. Pulses on level-up. Sound: an electric "crackle" in the track's key (chosen from seven test sounds).
- **Pollen Burst:** one round lime orb per shot that grows with power (0.45x to 1.2x) and hits for 2 to 6. On impact it bursts into spread-shot bullets spiking out from its centre (6, 8, 10, 13 or 16 by level) that fly on to hit other enemies. Focus fires orbs faster and turns the burst into a forward fan.

**Weapon capsule:** one weapon drop that cycles Spread, Laser, Pollen every 1.5 s (starting on the next weapon after yours); you get what it shows when caught, and catching your current weapon counts as a power charge. Weapon pickups (S, L, O) are drawn inverted (solid colour, dark letter) so they look different from P, H and B.

**Weapon announcer:** switching weapons plays a spoken name ("Spread shot!", "Laser beam!", "Pollen burst!") on the next beat, generated with Piper text-to-speech (LibriTTS voice, CC BY 4.0, credited in README) and processed to sound robotic (ring modulation, bit-crusher, metallic comb filter, flanger, tempo-synced echo), with a sub drop, sweep and chord stab while the music dips. A hollow outline title in the game font (max 50% opacity) flickers in, sways, throws echo outlines and zooms in while fading over 2 seconds.

**Music: a different style, key and tempo for every level** (replaces the six-style rotation above)
- Levels 1 to 12: Progressive House, Melodic House, Breakbeat, Soundscape, Trance, Electro, Melodic Trance, Acid Breaks, Dark Soundscape, Goa, Piano House, Rave Breaks. Each has its own key and mode (now including major, lydian, mixolydian and harmonic minor) and tempo (100 to 146 BPM).
- New grooves (breaks, electro, an ambient pulse for soundscapes) and voices (reese bass, sub drone, pluck, bell). Melodic tracks get a stepwise, call-and-answer melody.
- Bosses are always fast four-to-the-floor techno (146 to 165 BPM, rising through the game), each with its own flavour (acid, hard, rave, industrial, peak-time) and usually a new key.

### 6. Ship select (merged to main 30 November 2026)
Built and play-tested on the `test/ship-select` branch, then merged. The previous main is backed up as the branch `backup/main-2026-11-30`.

**Start screen**
- A carousel of ship cards: the ship in focus in front, the others faded to its left and right. Swipe, tap a side card or use the arrow keys to browse; each move plays a whoosh and chime and flashes the new card.
- After 2 seconds on a card, a demo shows the ship at game size firing its main weapon at level 1, 4, then 8.
- Cards show only the ship's main weapon and its upgrade ability. Side cards peek in from the edges (60% visible) so players can see there is more to swipe. The swipe sound is a soft two-note synth pluck with a fading echo (no drum).
- Tap the card in focus (or Enter) to choose that ship, then pick EASY (default) or HARD, stacked. The start-level picker was removed; games start at level 1.

**Ships** (original designs, drawn in code with racer-style detail: layered panels, stripes, numbers, canopies, engine nozzles)
| Ship | Look | Weapon | Level 8 | Shop ability |
|---|---|---|---|---|
| Hornet No. 01 | Amber swept delta with canards | Spread Shot | Spread only | Seeker Pods (homing missiles) |
| Dragonfly No. 02 | White and cyan needle, two wing pairs | Laser Beam | Laser only | Homing Lasers (curving, piercing darts) |
| Bumble No. 03 | "Shellback": striped wing-cases open over a glowing core | Pollen Burst | Pollen only | Honey Trackers (homing blobs that splash and slow enemies; replaced Orbit Drones on 2 Dec 2026) |
| Nightwasp No. 00 (secret) | Black and neon red, two long forward towers around a red energy channel | Starts with Spread | All weapons | Full Arsenal (all three abilities) |

- Other weapons stop at level 5; levels 6 to 8 cost 5, 6 and 7 power-ups. Level 8 extras: spread bolts pierce one enemy; the beam adds two side beams; pollen burst bullets pierce one enemy.
- The weapon capsule only drops for the Nightwasp (the other ships keep their own weapon). It holds its weapon while you shoot it and cycles again when you stop.
- The Nightwasp's shots, beam, drones, glow, booster flame, sting rings and shield bubble are in its red / reddish-purple scheme.
- The Nightwasp is earned by beating the level 12 boss (saved on the device). Since release 1.0 it is a real secret; `?dev=1` unlocks it for testing.

**Still to decide:** colour schemes for each ship (preview sheets were made: Hornet, Dragonfly, Bumble and Nightwasp variations).

### 7. Colours, balance and the Gilder (test branches, 30 Nov to 1 Dec 2026)
- **Colour language:** your shots, beams and crystals are a whiter mint; every enemy has its own colour and its bullets match it. A colour audit (WCAG AA contrast, colour-blind simulation) led to: Tank amber to orange `#ff7a2e`, the boss's yellow bullets to violet `#b26bff`, Splitter lime green, Drone blue (`#3fb6ff`, bullets too). All text passes AA contrast. Tried and rejected: green and ice friendly fire, gold friendly fire, all-green "Night green" ships.
- **Glow:** about a third softer on everything (`GLOW = 0.65`), thinner bullet borders.
- **Bumble balance:** focus pollen does 1.3x damage (was 1.5x), fires every 0.30 s (was 0.26 s), swells less and bursts into 80% as many bullets.
- **Gilder:** a gold treasure-runner enemy. From wave 2 a line of 5 swoops across below the swarm after a gold edge warning (about 2.3 seconds to cross, big up-and-down swoops); each drops one gold capsule bullet as it passes; the Gilder is a slim gold "Dart Courier" with swept fins and a glowing cargo pod. Shoot all 5 for GOLD RUN (+1,000 x multiplier and 10 crystals); if one escapes the bonus is lost. Tunable in `GILDER`.

### 8. Release 1.0 (branch `release/1.0`, in progress from 1 Dec 2026)
Launch target: Apple App Store and Google Play at $0.99. Research verdict: Apple realistically 15 to 19 December (10 December only in the best case); Google early to mid January, because a new personal account needs 12 testers opted in for 14 days. Launch plan, task backlog, store text and marketing plan were drafted by research agents (copies kept outside the repo).

Done so far:
- **Test features off:** the Nightwasp is locked until level 12 is beaten. Add `?dev=1` to the address for developer mode (level skip, secret ship, debug hooks).
- **Works offline:** Phaser and the Oxanium font are embedded in `index.html` (decision: keep one file rather than add a `vendor/` folder).
- **Leaving the app** pauses a game in progress and silences sound on every screen.
- **Saving:** settings, best score, chosen ship and the secret unlock are saved on the device.
- **Main menu:** PLAY, HOW TO PLAY, SETTINGS, CREDITS. **Settings:** sound on/off, music and sound-effect volume, vibration (for the app), version.
- **Pause menu:** resume, how to play, settings, quit to menu. **Game over:** retry and menu; shows HARD correctly.
- **How to play:** nine short pages with art. **Credits:** game by DERRICK SANDY, © 2026 DERRICK SANDY (all rights reserved), made with Claude (Anthropic), Phaser, Oxanium, the Piper/LibriTTS voice credit, and a licences page with the full MIT and OFL texts.
- Shop text now says "crystals" instead of "gems".
- **Story intro:** four tap-through screens shown on first launch (SKIP to leave), replayable from STORY on the menu (hidden for now, see below).
- **Ending:** beating the level 12 boss shows the ending (the Hive goes dark, light returns, the Nightwasp reveal the first time), then THANKS FOR PLAYING with KEEP FLYING (on to level 13), CREDITS and MENU.
- **First-game hints:** four short hints during the first game (fly, auto-fire, focus, nova bomb); can be switched back on in Settings.
- **Continue:** the run is saved at every hangar; the menu shows CONTINUE (level and ship) and resumes at that hangar. Game over clears it.

- **Web version on Netlify:** https://hive-overdrive.netlify.app/ builds from `release/1.0`. Only the game is published. The game code is obfuscated (scrambled) and locked to that address, so a saved copy or a copy on another website shows a blank page; the repo keeps the readable `index.html`. Phaser stays as it is (open source). This makes copying hard, not impossible. Before the paid launch, the plan is to turn the web version into a demo.

- **App icon:** the Hornet inside a neon pink hive hexagon with mint shots, made from the game's own art (`icons/`, 1024 px master for the stores). Adding the web version to a Home Screen uses it.

- **Title theme:** a melodic retro-arcade loop (112 BPM, D dorian, 808 kick and snare, 909 hats, offbeat bass, arpeggio, pads, plucked melody; about 69 seconds: intro, build, drop, breakdown) plays on the menus. It starts on the first tap (phones block sound until then) and returns when you go back to the menu.

- **Start screen (lights off, then on):** the game opens dark, with a big title logo (unlit, its neon greyed out) and TAP TO START dim. The first tap switches the lights on with a few old-arcade flickers and an electric buzz (the logo's neon flickers on with them), and starts the title theme (that tap is also what browsers need before sound can play); the logo then pulses gently on the beat. The next tap slides and shrinks the logo up to sit above the menu buttons. The ship and difficulty screens hide the logo and show a plain heading instead (CHOOSE YOUR SHIP, CHOOSE DIFFICULTY) in the same style as the HOW TO PLAY title, to keep the screens consistent. The menu has no ship.
- **Title logo (Dec 2026):** chosen from a logo exploration (space, warp, ringed planet and sunset styles): "Classic Sunset": a sliced sunset planet with a cyan ring, the Hornet streaking past with a gold trail, a pink perspective grid, chrome HIVE and white OVERDRIVE with a pink neon edge (white so it stays readable when the logo is small). It is drawn in code at startup (`makeLogo()`, texture `logo`), like the rest of the art. Sizes and positions are `LOGO_BIG` and `LOGO_SMALL`.
- **Story hidden (Dec 2026):** the STORY button and the first-visit story are switched off for now; CREDITS takes the full menu row. The story panel code is kept for later.

- **World leaderboard (top 100):** a LEADERBOARD button on the menu (above HOW TO PLAY) shows rank, initials, score, ship, level, difficulty and country. When a game ends (or after the ending), the game checks whether the score makes the top 100; if it does, the player picks 3 initials on arcade-style letter wheels (or types them) and posts it. Hosted on Netlify (a Netlify Function plus Netlify Blobs storage, both on the free plan). Protection: a signed one-use run ticket from the server when each game starts, sense checks on score against level and time played, rate limits per connection (stored only as a one-way hash), a rude-initials filter, and an admin delete (needs an `LB_ADMIN_KEY` environment variable set in Netlify). It can't be made cheat-proof because scores are worked out on the player's device. Initials and country are stored, so the privacy policy must mention them.
- **Leaderboard tabs (Dec 2026):** separate EASY and HARD top-100 boards, with tabs at the top of the leaderboard. EASY opens first; straight after posting a HARD score it opens on HARD. On the server each difficulty has its own board (`top-easy`, `top-normal`); scores from the first, mixed board are split between them automatically. The new-high-score screen says which board the score is going on.

- **Balance changes (2 Dec 2026):**
  - Weapons keep their look at every level, but damage is scaled so level 8 hits as hard as level 5 used to (`POWER_F`), and each level needs 2 more P pickups (`CHARGES_FOR`: 3 to reach level 2 ... 9 to reach level 8; 42 in all, was 28).
  - Shield only comes from H pickups in play, lasts one hit, and you can hold one (another H while shielded gives 500 points). SHIELD CELL is gone from the shop.
  - Homing shots need the hangar purchase: the Dragonfly's beam tracers fly straight until Homing Lasers are bought (Seeker Pods and Orbit Drones were already shop-only).
  - Shop prices are 3x: Overclock 180/360/600/960, ship ability 270/540/900, Crystal Magnet 120/270/480, Nova Bomb 180, Spare Hull 750.
  - Each crystal picked up adds 15 points (`CRYSTAL_POINTS`).
- **Easier level 1 (2 Dec 2026, both difficulties, `EASE[1]`):** enemies fire 25% less often, dives come about 35% less often, the red kamikaze packs are one smaller and there is one pack fewer per wave (wave 2 goes from 12 kamikazes to 6), and the first Broodmother has 80% of her health, armour and part strength. Also: level 1 has 3 waves before the boss. Its first 10 seconds are calm (no shots, dives or kamikazes) so new players can learn to fly. Waves 1–2 are drones only, snipers and tanks join in wave 3, and the gold Gilders wait for level 2. Levels 2 and up are otherwise unchanged.
- **Level 1 on EASY eased further (2 Dec 2026, `EASE['1easy']`):** still too hard for some players, so on EASY level 1 enemies fire 45% less often than normal, dive much less often (×1.75 time between dives), their bullets are 15% slower, wave 3 has snipers but no tanks, and the first boss is at 65% (241 health). HARD level 1 keeps the earlier easing (`EASE[1]`).
- **Easier levels 2 and 3 on EASY (2 Dec 2026, `EASE` table):** some players found EASY too hard, so levels 2 and 3 are eased too, each in its own way, on EASY only (HARD keeps them as before). Level 2 "gold rush": 3 waves then the boss, a 4-second calm start, enemies fire 15% less, slower enemy bullets (88%), one fewer kamikaze pack per wave, boss at 85%. Level 3 "swarm": 4 waves, a 3-second calm start, softer enemies (85% toughness), slightly less fire and slower bullets, smaller and fewer kamikaze packs, boss at 90%. To mix the waves up, one enemy type sits out each wave in turn (tanks, then snipers, then splitters), replaced by drones. All the numbers are in one table near the top of `index.html`.
- **Stronger weapons on EASY (2 Dec 2026, `EASY_DAMAGE = 1.3`):** on EASY everything the player hits with (guns, beams, abilities such as Honey Trackers and Seeker Pods, nova bombs and ramming) does 30% more damage, on every level. HARD is unchanged.
- **Homing fix (3 Dec 2026):** the Dragonfly's homing lasers pierce, so each one can hit an enemy only once, but they kept steering at the nearest enemy even after hitting it. Against the boss they circled her forever (up to 44 lasers at once in a test). Now homing shots skip anything they've already hit and move on to the next target, turn harder when close (so a fast shot can't orbit a target it's too fast to reach), and fizzle out after 3 seconds (honey after 5). In the same test, at most 9 lasers were alive at once.
- **Leaderboard admin (3 Dec 2026):** the `LB_ADMIN_KEY` environment variable is now set in Netlify (marked as a secret). A private admin page at https://hive-overdrive.netlify.app/admin (source `web/admin.html`) lets the owner unlock with that key in a browser, even on an iPad, and delete scores from the EASY or HARD board. The key is checked by the server, kept only in that browser tab, and the page is hidden from search engines. It has a Lock button and locks itself after 10 minutes without use (checked again when the tab comes back from the background, and after a reload).
- **Known issue, to fix later: no sound after pause and resume on iPhone.** Pausing stops the audio engine and RESUME restarts it, but an iPhone only lets a page restart audio during a tap, so it can stay silent. A fix that kept the audio running but silent while paused (2 Dec 2026) caused no sound at all on the iPhone test link, so it was rolled back. Next try: restart the audio from the RESUME tap itself, and never start or wake audio outside a tap.
- **Left-handed mode** in Settings: nova bomb bottom-left, lives and weapon readout bottom-right.

- **Bumble's ability is now Honey Trackers** (Orbit Drones removed): slow, wobbling mint-and-honey blobs launch from the sides, curve onto the nearest enemy and pop in a sticky splash that does a little damage nearby and slows every enemy it touches for 2.5 seconds (half speed, including their firing; the boss and its parts three-quarter speed). Level 1: one every 1.5 s; level 2: one every 1.1 s; level 3: two at a time. The Nightwasp's Full Arsenal uses them too.

- **Focus boosts homing:** while in focus, the ship's homing ability (Seeker Pods, Homing Lasers, Honey Trackers) fires 50% faster (`FOCUS_ABILITY_BOOST`). Chosen over "homing only in focus", which would switch homing off while dodging, when it helps most.

- **Creature bosses and mini bosses (3 Dec 2026, on `dev`, in testing):** the Broodmother-only boss is replaced by six creature bosses, each with a related mini boss halfway through the level. Line-up (mini → main): 1 Stag Crusher → Scarab Colossus, 2 Coil Scorpion → Centipede Wyrm, 3 Void Manta → Abyss Jelly, 4 Nest Warden → Wasp Empress, 5 Thorn Stalker → Mantis Regent, 6 Hive Guard → Broodmother. Levels 7-12 bring the same six back as red/pink "Elite" versions (levels 1-6 are blue). Designs were chosen from concept sheets: meaner faces (slit eyes, fangs, spikes), and the mini bosses are related creatures, not shrunken copies.
  - Art is drawn in code (`BossArt`) in layers: body, armour (full, then a cracking version below half armour), core cracks (shown once the armour is gone) and breakable parts (legs, segments, tendrils, wings, blade arms, mandibles). Each level's two bosses are drawn into textures at level start (`bossTextures`), and older ones are freed.
  - Same three states as before: full armour → armour cracking → core exposed. Parts still get shot off, each with its own popup (LEG SNAPPED, TENDRILS SEVERED...), using the old wing/mandible/pod attacks.
  - **Mini boss:** comes in lower on the screen (about y 370), has half the main boss's armour and health, two phases with softer attacks, and lunges down at the player every few seconds. It arrives halfway through the level (bar 22 of the track, or halfway through the wave count on eased levels) with its own 124 BPM melodic techno track (`miniSong`). Beating it drops a reward cache (2 P, H, B and 25 crystals; no text), then the level track picks up again at the breakdown (`Mus.start(song, bar)`).
  - Health bars stay at the top in the usual boss bar spot; the track line says MINI BOSS or BOSS FIGHT with the creature's name.
  - **Hit reactions (all bosses):** the body shudders and each part twitches when your shots land, and every fifth of the armour a few armour plates break off and tumble away.
  - **Mini boss parts:** mini bosses now lose body parts too, before the core is exposed: Stag Crusher antler jaws and legs, Coil Scorpion pincers, stinger tail and legs, Void Manta gills, jaws and tail whip, Nest Warden stingers and wings, Thorn Stalker blade arms and legs, Hive Guard mandibles and legs. Their parts are weaker (60%) and fire less often than a main boss's; stripping them all pays half the main boss bonus. Wings, legs, tails and tendrils are drawn behind the body.
  - How to Play: "THE BROODMOTHER" page is now "BOSSES".
  - Test switch `TEST_BOSSES = 1` adds MINI BOSS, MAIN BOSS and NEXT LEVEL buttons to the pause menu. Must be 0 before deploying.

- **Every limb is its own part (3 Dec 2026, on `dev`):** each leg, wing, tentacle, blade arm, mandible, fang, stinger and tail segment is shot off on its own (e.g. the Abyss Jelly has 9 tentacles and 2 mouth arms; the Centipede Wyrm 6 end segments, 4 leg pairs and 2 fangs). Part names are `kind.which` (e.g. `leg.L2`) and are found by running the drawing code (`BossArt.partNames`). To keep the fight fair, a group of many small parts shares out the strength and fire rate of about two big ones. The main boss's textures are drawn after the mini boss falls, to avoid a pause at level start.
- **Armour glow (3 Dec 2026, on `dev`):** the armour no longer fades as it weakens; a glowing copy on top gets brighter and pulses faster, turning warm near the end, until it is blasted off.
- **All homing abilities 40% weaker (3 Dec 2026, on `dev`):** every ship's homing ability is cut by the same 40% (`HOMING_F = 0.6`): Hornet Seeker Pod missiles 3 → 1.8, Dragonfly Homing Lasers 1.5 → 1.05: they now stop at the first enemy they hit instead of passing through, so their damage was set to match the Seeker Pods' damage per second (the Dragonfly fires more, smaller lasers: about 2.6 / 5.3 / 10.5 per second at upgrade levels 1-3, against 2.3 / 6 / 9 for the missiles), Bumble Honey Trackers 3 → 1.8 with the splash 1 → 0.6 (the slowing effect is unchanged). The Nightwasp uses all three.
- **Enemies fire more often each level (3 Dec 2026, on `dev`):** on top of the existing 10% rise per wave, swarm enemies fire 4% more often per level (`LEVEL_FIRE_UP`), so level 12 fires 44% more often than level 1.
- **Tougher swarms at max power (3 Dec 2026, on `dev`):** max-power weapons were shredding the swarm in later levels. Chosen fix (over weakening levels 6-8, which would also slow boss fights): swarm enemies get 8% more health per level (`LEVEL_HP_UP`) on top of the 10% per wave; Gilders are left out. Bosses are unchanged.
- **Armoured swarm (3 Dec 2026, on `dev`):** drones, snipers, tanks and splitters can arrive inside a pale hex shield (`SWARM_ARMOUR`): 8/14/20% of them on levels 4-6, then 30% rising to 55% on levels 7-12. The shield has 60% of the enemy's health, takes every hit first, turns red as it weakens, then shatters into hex shards for half the enemy's points and a crystal. New How to Play page "ARMOURED SWARM".
- **Stronger starting weapon (3 Dec 2026, on `dev`):** weapon level 1 now hits 20% harder, with the boost easing off evenly to none at level 8, so max power is unchanged and every level is still stronger than the one before (`START_BOOST`, all three weapons and the Dragonfly's tracers).
- **Spare hulls up to 7 (3 Dec 2026, on `dev`):** the hangar's SPARE HULL now holds up to 7 (was 5); the HUD shows 7 ship icons.
- **Armour hit flash (3 Dec 2026, on `dev`):** while a boss still has armour, a bright rim around its outer edge flashes each time it is hit (an `_edge` texture traced from the body's solid shape, white on blue bosses and pink on Elites, fading in about a tenth of a second); this stops once the core is exposed.
- **Softer core phases on levels 1-6 (3 Dec 2026, on `dev`):** the main boss's phases II and III fire fewer bullets on levels 1-6 (about a third fewer in phase II and half as many in phase III) (slower spirals, 14-bullet rings instead of 20, a 3-arm spiral and 5-bullet fans in phase III, kamikazes every 4.5 s instead of 3). The Elite bosses on levels 7-12 keep the full patterns.
- **Ship balance pass (3 Dec 2026, on `dev`):** measured each ship's damage per second in a headless test (stand-in targets, ship still): a 21-target swarm, and one big target in focus. Before: the Hornet had the weakest start (6 vs 17 against a swarm at level 1), the Dragonfly was the strongest boss killer (50 at level 8 with full homing) and the Bumble the weakest (26). Changes: Spread Shot gets +35/+23/+12% damage at levels 1-3 (`SPREAD_EARLY`); the Dragonfly's homing side tracers are cut 40% like the other homing abilities; Honey Trackers fire 50% more often (`HONEY_RATE`) and Pollen Burst's focus orb hits 1.55x instead of 1.3x (`POLLEN_FOCUS`). After, single target at level 8 with full homing: Hornet 41, Dragonfly 50, Bumble 34; swarm: 52 / 54 / 60. The Dragonfly is still the best boss killer, mainly from its focused beam. Then the Hornet was given Seeker Pods level 1 at the start of every new game (free; the hangar sells levels 2 and 3): at weapon level 1 against a swarm it goes from about 9 to 13.5 damage per second (Dragonfly 16, Bumble 19), and the missiles reach enemies off to the side.
- **No wasted pickups (3 Dec 2026, on `dev`):** an H (shield) dropped while your shield is up, or a B while you hold 5 bombs, drops as a P instead. A P dropped at max power becomes a gold crystal worth 1,000 points (new `gemGold` texture). If the situation changes while a pickup is falling (say you gain a shield before reaching an H), collecting it counts as a P.

Still to do for 1.0: app packaging (Capacitor), haptics, Android back button, safe-area check on notched phones, icons, screenshots and store listings.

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

**Fewer boss bullets on EASY (4 Dec 2026).** On EASY every mini boss and main boss (all 12 levels) fires every other bullet: a ring of 14 becomes 7, a fan of 5 becomes 3, spirals are half as dense (in `eShot`, for shots fired while `bossFire` is set). Armour, core health and breakable parts are unchanged, because blasting them off is the fun part; HARD is unchanged. (Earlier the same day we tried halving boss toughness, first on levels 1-2, then on all EASY levels; both were dropped.)

**Six nova bombs (4 Dec 2026).** You can now carry up to 6 nova bombs (was 5): `MAX_BOMBS` near the top of `index.html` sets the shop limit, the "spare B becomes a P" rule and the How to Play text.

**Title screen polish (4 Dec 2026).** With the lights off, "TAP TO START" is brighter (a copy, `goDark`, sits above the dark cover and pulses gently; it goes when the lights come on). On the lit start screen the logo stays still through the title track's opening (no drums, about 9 seconds) and then, on every kick drum hit it swells slightly (3.5%). (A neon flicker on the kick was tried and turned off at the user's request; the logo only expands.) It follows the actual kick (`kick` on each music step, `kickPulse`), so it also stops in the music's breaks and when the music is off.
The pink screen-glow pulse on the title track also waits for the kick drum now (`beatPulse` on title songs needs `ev.kick`); in game it still pulses on every beat as before.
The smaller logo above the main menu swells on the kick drum too, the same way (not while a panel such as Settings is open, or while the logo is sliding between sizes).
