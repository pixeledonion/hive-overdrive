# The 10 Greatest Shoot 'em Ups, and What Hive Overdrive Can Learn From Them

*Research notes for Hive Overdrive (Phaser 3, iPhone portrait, drag to move, auto-fire). Compiled November 2026.*

## Intro

This document looks at ten of the most acclaimed shoot 'em ups ("shmups") ever made and asks one question about each: **what does it do that other shooters don't?** It skips things every shooter has (bullets, explosions, a boss at the end) and only records the specific, distinctive ideas that players and critics point to.

The last part turns those ideas into original design proposals for Hive Overdrive. They are adapted to a phone held in portrait, a thumb dragging the ship, and auto-fire.

A note on sources: the shmups.system11.org forum (the main enthusiast community) blocks automated page fetches, and Hardcore Gaming 101 was offline for server migration while I researched this. Community rankings below therefore come from search-engine excerpts of the forum's poll result threads, and design details come mostly from Wikipedia, the community-run Shmups Wiki (shmups.wiki), and published reviews. I could not get a usable Reddit r/shmups ranking. Anything I could not confirm from a source is marked **(unverified)**.

---

## How the 10 were chosen

I combined two kinds of evidence.

**1. Enthusiast community polls.** The shmups.system11.org forum runs an annual "Top 25 Shmups of All Time" poll. Across recent editions the same four games swap the top spots:

- 19th poll: Battle Garegga #1, Ketsui #2, DoDonPachi DaiOuJou #3, Mushihimesama Futari #4, Ikaruga #7 ([results thread](https://shmups.system11.org/viewtopic.php?t=69744)).
- 18th poll: Ketsui #1, Battle Garegga #2, DaiOuJou #3, Futari #4 ([results thread](https://shmups.system11.org/viewtopic.php?amp=&f=1&t=68147)).
- 17th poll: Futari #1, followed by Garegga and Ketsui ([results thread](https://shmups.system11.org/viewtopic.php?p=1401469)).
- Forum posters complain that the list is dominated by Cave games, which shows how strongly enthusiasts rate that studio ([20th poll thread](https://shmups.system11.org/viewtopic.php?p=1549851)).

**2. Critic and mainstream lists.** These favour famous, influential games:

- Ikaruga is #1 on [WatchMojo's classic shmups list](https://www.watchmojo.com/amp/articles/top-10-classic-shoot-em-up-video-games) and [Eneba's 2026 list](https://www.eneba.com/hub/?p=45808), and #3 on IGN's greatest 2D shooters ([Wikipedia: Ikaruga](https://en.wikipedia.org/wiki/Ikaruga)). Metacritic gives it 85.
- Gradius is #1 and R-Type #4 on [Arcade Sushi's list](https://arcadesushi.com/best-shoot-em-ups/). Gradius V is also on Eneba's list and has a Metacritic score of 82 ([Wikipedia](https://en.wikipedia.org/wiki/Gradius_V)).
- Galaga is #19 on Game Informer's 2001 greatest games list and #93 on IGN's Top 100 ([Wikipedia](https://en.wikipedia.org/wiki/Galaga)). Comicbook.com put it at the top of its 1980s arcade shooters ([list](https://comicbook.com/gaming/list/10-best-arcade-shooters-of-the-1980s-ranked)).
- Radiant Silvergun is credited by critics with "revitalizing the shooter genre" ([Wikipedia](https://en.wikipedia.org/wiki/Radiant_Silvergun)), and Destructoid gave its re-release 9/10 ([review](https://www.destructoid.com/reviews/review-radiant-silvergun-xbla/)).
- Touhou Project is the defining modern indie (doujin) bullet-hell series. Guinness named it the "most prolific fan-made shooter series", and Toby Fox credits it as the "sole reason" for Undertale's battle system ([Wikipedia](https://en.wikipedia.org/wiki/Touhou_Project)).

**The final 10** is the four community favourites, plus Ikaruga (top of critic lists and high in community polls), plus five games that critic lists and the genre's history agree on: Radiant Silvergun, R-Type, Gradius (Gradius V is used as the modern representative of the series), Galaga and Touhou. That gives a mix of arcade-era classics (1981 to 1996), the 2000s peak, and an ongoing modern series.

**Notable omissions:** ESPGaluda, DoDonPachi (1997), Xevious, Thunder Force IV, Crimzon Clover and Jamestown all appear on some lists but had less agreement across sources.

---

## Summary table

| # | Title | Year | Developer | Orientation | Why it's great (one line) |
|---|---|---|---|---|---|
| 1 | Ikaruga | 2001 | Treasure | Vertical | Switch black/white to absorb matching bullets, then spend them as homing lasers. Defence becomes offence. |
| 2 | Battle Garegga | 1996 | Raizing (Eighting) | Vertical | A hidden "rank" makes the game harder the stronger you get, so players manage their own power. |
| 3 | Ketsui | 2003 | Cave | Vertical | Kills at close range drop higher-value chips, which you cash in with a lock-on shot. |
| 4 | DoDonPachi DaiOuJou | 2002 | Cave | Vertical | Tap for a spread shot, hold for a slow laser, plus a Hyper mode that powers you up and makes the game harder. |
| 5 | Mushihimesama Futari | 2006 | Cave | Vertical | An insect-themed bullet hell with three modes and gem scoring that flips colour every 500 gems. |
| 6 | Radiant Silvergun | 1998 | Treasure | Vertical | All weapons from the start, levelled up by same-colour kill chains. 26 bosses with breakable parts. |
| 7 | R-Type | 1987 | Irem | Horizontal | The Force, a detachable, indestructible pod that works as a shield, a weapon and a scout. |
| 8 | Gradius V | 2004 | Treasure / Konami | Horizontal | The player chooses which power-up to buy from a meter, and can steer their Option drones. |
| 9 | Galaga | 1981 | Namco | Vertical (fixed screen) | Let the enemy capture your ship, rescue it, and fly two ships at once. |
| 10 | Touhou Project | 1996 onward (Windows era from 2002) | ZUN / Team Shanghai Alice | Vertical | Named boss attacks ("spell cards"), grazing, and a line at the top of the screen that collects every item. |

---

## 1. Ikaruga (Treasure, 2001, vertical)

Directed and composed by Hiroshi Iuchi and built by a team of about five Treasure staff ([Wikipedia](https://en.wikipedia.org/wiki/Ikaruga)). It is the standard example of one mechanic shaping an entire game.

**Playability / feel**
- **One button changes the rules.** The ship switches between black and white at any time. Bullets of your colour are absorbed harmlessly, and bullets of the other colour kill you. Dense bullet walls can be flown *through* if you are the right colour ([Shmups Wiki](https://shmups.wiki/library/Ikaruga)).
- **Damage depends on colour.** Your shots do double damage to opposite-colour enemies. Every switch trades safety for damage ([Shmups Wiki](https://shmups.wiki/library/Ikaruga)).
- **Revenge bullets.** On Normal and Hard, destroyed enemies fire bullets of the colour you last hit them with, so killing carelessly can hurt you ([Shmups Wiki](https://shmups.wiki/library/Ikaruga)).

**Core mechanics and scoring**
- **Chain in threes.** Kill three enemies of the same colour in a row. Chain bonuses start at 100 and double each time up to 25,600, and an out-of-order kill resets the chain. Enemy waves are laid out so that chaining requires planning a route ([Wikipedia](https://en.wikipedia.org/wiki/Ikaruga), [Game Developer](https://gamedeveloper.com/design/ikaruga-practicing-faith)).
- **Boss time bonus.** Every remaining second is worth 10,000 points, which rewards aggressive play ([Shmups Wiki](https://shmups.wiki/library/Ikaruga)).
- **"Dot Eater" rank.** You can clear every chapter without firing a single shot by absorbing everything. The game recognises this with a special rank ([Shmups Wiki](https://shmups.wiki/library/Ikaruga)).

**Weaponry**
- **Energy Release.** Every 10 bullets absorbed stores one homing laser, up to 12. Each laser is about 10 times a normal shot ([Wikipedia](https://en.wikipedia.org/wiki/Ikaruga)). It is **not** a panic bomb, because it gives no invulnerability, so it stays a damage tool ([Shmups Wiki](https://shmups.wiki/library/Ikaruga)).
- **There are no power-ups.** All the depth comes from polarity.

**Bosses**
- **Buppousou (Chapter 2):** weak points hide behind covers that open only to one colour, so you have to switch at the right moment ([Shmups Wiki](https://shmups.wiki/library/Ikaruga)).
- **Uzura (Chapter 3):** 14 turrets on a rotating wheel that spins faster as turrets die. Experts damage them all evenly and then wipe them out with one Release ([Shmups Wiki](https://shmups.wiki/library/Ikaruga)).
- **Tageri (final):** three forms, the last firing alternating black and white homing lasers, so you must keep swapping colour ([Shmups Wiki](https://shmups.wiki/library/Ikaruga)).

**Stage design / presentation**
- Chapters have themed titles (Ideal, Trial, Faith, Reality, Metempsychosis), and each one teaches a new idea: Chapter 2 has sliding blocks and barricades you squeeze between, and Chapter 3 has a ravine with wall cannons ([Shmups Wiki](https://shmups.wiki/library/Ikaruga)).
- The two colours make the screen easy to read even when it is very busy.

---

## 2. Battle Garegga (Raizing, 1996, vertical)

The current #1 in the enthusiast poll. Its art looks plain and realistic, but its systems are very deep.

**Playability / feel**
- **Choose your hitbox and speed.** The button you hold while selecting a ship changes it: one is faster, one has a smaller hitbox, and one has both ([Shmups Wiki](https://shmups.wiki/library/Battle_Garegga)).
- **Five Option formations, cycled with a button:** Spread, Tail, Front, Rotate, Trace. Four hidden formations unlock if you deliberately let five of a specific item fall off the screen and then catch the sixth ([Shmups Wiki](https://shmups.wiki/library/Battle_Garegga)).
- **Deliberately hard to read.** Bullets are realistically coloured and explosions leave debris. Many find this a flaw, and a later revision replaced most bullets with yellow dots ([Wikipedia](https://en.wikipedia.org/wiki/Battle_Garegga)). This is a lesson in what *not* to do.

**Core mechanics and scoring**
- **Rank.** A hidden difficulty value rises with how much you fire, how fast your autofire is, how many items you collect and how powered-up you are. Higher rank means more enemies, faster bullets and faster-falling items. Dying lowers it, and dying with fewer lives left lowers it more ([Shmups Wiki](https://shmups.wiki/library/Battle_Garegga), [Wikipedia](https://en.wikipedia.org/wiki/Battle_Garegga)).
- **Strategic suicide.** Experts lose lives on purpose to control rank. Dying also drops weapon fragments and shrapnel that cancels bullets ([Shmups Wiki](https://shmups.wiki/library/Battle_Garegga)).
- **Escalating medals.** Each medal you catch is worth one step more (100 up to 10,000). If one falls off the screen, the next medal goes back to 100 ([Shmups Wiki](https://shmups.wiki/library/Battle_Garegga)).

**Weaponry**
- **Bombs in pieces.** Ground enemies drop bomb fragments. 40 make one full bomb, but you can fire a partial bomb at reduced power ([Shmups Wiki](https://shmups.wiki/library/Battle_Garegga)).
- **Destructible scenery hides secrets.** Bombing background objects reveals medals and items, for example the pink flamingos in Stage 2 ([Shmups Wiki](https://shmups.wiki/library/Battle_Garegga)).
- **A secret 1UP for patience.** If you let the Stage 3 mid-boss reach the end of its track and park, it gives you a 1UP ([Shmups Wiki](https://shmups.wiki/library/Battle_Garegga)).

**Bosses**
- **Black Heart** is often called the best boss in the genre. She attacks aggressively, almost like a duel, while most bosses just stand there, and she has no rigid phases ([Danboland retrospective](https://danboland.net/2021/07/20/black-heart.html)).
- Bosses can be taken apart piece by piece for points ([Shmups Wiki](https://shmups.wiki/library/Battle_Garegga)). I could not find detail on other named bosses **(unverified)**.

**Presentation**
- The music is by Manabu Namiki ([Wikipedia](https://en.wikipedia.org/wiki/Battle_Garegga)). Eurogamer praised its "exquisite artistic intention" despite drab visuals.

---

## 3. Ketsui: Kizuna Jigoku Tachi (Cave, 2003, vertical)

Swaps #1 and #2 with Garegga in the enthusiast poll. Military helicopters and tanks, music by Manabu Namiki ([Wikipedia](https://en.wikipedia.org/wiki/Ketsui:_Kizuna_Jigoku_Tachi)).

**Playability / feel**
- **Two firing modes with different jobs.** The normal shot builds your score, and the lock-on shot automatically targets whatever enemy is under it ([Shmups Wiki](https://shmups.wiki/library/Ketsui)).
- **The ship choice is a trade-off.** Tiger Schwert has a wide shot, slow movement and a fast lock-on. Panzer Jäger has a narrow shot, fast movement and a slow lock-on ([Wikipedia](https://en.wikipedia.org/wiki/Ketsui:_Kizuna_Jigoku_Tachi)).
- Reviewers call it "really brutal but never unfair" ([Backloggd review](https://backloggd.com/u/yotsuboy/review/543620)).

**Core mechanics and scoring**
- **Proximity chips.** Enemies killed by normal shots drop chips worth 1 to 5. The closer you were, the higher the value ([Wikipedia](https://en.wikipedia.org/wiki/Ketsui:_Kizuna_Jigoku_Tachi)).
- **A 60-count window to cash in.** Picking up a chip worth more than 1 starts a countdown from 60. Until it ends, lock-on kills also drop that high value from any distance. So the loop is: get close, then lock on from safety ([Wikipedia](https://en.wikipedia.org/wiki/Ketsui:_Kizuna_Jigoku_Tachi)).
- **Boss fights drain your bank.** Your chip total drains during a boss, and whatever is left multiplies the stage score, so faster kills are worth more ([Wikipedia](https://en.wikipedia.org/wiki/Ketsui:_Kizuna_Jigoku_Tachi)).

**Bosses**
- Stage bosses include Bullfrog, Sphinx, Jamadhar, Cinderella Amber and the Evaccaneer prototype ([Wikipedia](https://en.wikipedia.org/wiki/Ketsui:_Kizuna_Jigoku_Tachi)).
- **Evaccaneer DOOM**, the true final boss, appears only if you clear the first loop with no deaths, no bombs and over 120 million points. It has a hidden 180-second time limit ([Wikipedia](https://en.wikipedia.org/wiki/Ketsui:_Kizuna_Jigoku_Tachi)).
- **The second loop changes the rules.** The scrolling is reversed, and enemies release "suicide bullets" when they die unless you kill them at close range, which pushes you to get even closer ([Wikipedia](https://en.wikipedia.org/wiki/Ketsui:_Kizuna_Jigoku_Tachi)).

---

## 4. DoDonPachi DaiOuJou (Cave, 2002, vertical)

Directed by Tsuneki Ikeda with music by Manabu Namiki ([Wikipedia](https://en.wikipedia.org/wiki/DoDonPachi_DaiOuJou)). It is usually treated as the reference bullet-hell game.

**Playability / feel**
- **Tap for a wide shot, hold for a laser that slows you down.** The slower speed gives more precise dodging, and the laser has an aura that damages enemies it touches ([Wikipedia: DoDonPachi](https://en.wikipedia.org/wiki/DoDonPachi), [Shmups Wiki: SaiDaiOuJou](https://shmups.wiki/library/DoDonPachi_SaiDaiOuJou)).
- **"Element Doll" loadouts** change both your power and your bombs: boosted shot with 3 to 6 bombs, boosted laser with 2 to 4, or both boosted with only 1 to 2 ([Shmups Wiki](https://shmups.wiki/library/DoDonPachi_DaiOuJou)).
- **Readable by design.** Enemy bullets are bright blue and pink against mostly flat backgrounds ([Wikipedia](https://en.wikipedia.org/wiki/DoDonPachi_DaiOuJou)).

**Core mechanics and scoring**
- **A chain timer.** Each kill refills a gauge that drains constantly, and the chain breaks when it empties. Holding the laser on a large enemy freezes the drain. That lets you carry a chain across a whole stage by "bridging" gaps with big targets ([Shmups Wiki](https://shmups.wiki/library/DoDonPachi_DaiOuJou)).
- **Shot and laser do different jobs.** Shot kills refill the chain fully, and laser kills refill only half ([Shmups Wiki](https://shmups.wiki/library/DoDonPachi_DaiOuJou)).
- **Bee medals** are worth 1,000 times your current chain count, so you want a high chain when you pick them up ([Shmups Wiki](https://shmups.wiki/library/DoDonPachi_DaiOuJou)).

**Weaponry**
- **Hyper.** Building chains earns a Hyper. Activating it boosts both weapons and gives a moment of invulnerability, but enemy bullets speed up and the game's rank rises. It is a power-up that also raises the difficulty ([Shmups Wiki](https://shmups.wiki/library/DoDonPachi_DaiOuJou)).
- **Hyper cancel.** Filling the gauge while Hyper is active clears every bullet on screen. During bosses those bullets turn into score ([Shmups Wiki](https://shmups.wiki/library/DoDonPachi_DaiOuJou), [Wikipedia](https://en.wikipedia.org/wiki/DoDonPachi_DaiOuJou)).
- **Two bomb types depending on what you hold.** A normal bomb turns bullets into stars around you, and bombing while holding the laser fires a huge forward beam instead ([Shmups Wiki](https://shmups.wiki/library/DoDonPachi_DaiOuJou)).

**Bosses**
- **Hibachi**, the hidden true final boss, appears only after a demanding second loop (for example, at most 2 deaths or 3 bombs in loop one). The Death Label mode has you fight two of them at once, and it took players about seven years to clear ([Shmups Wiki](https://shmups.wiki/library/DoDonPachi_DaiOuJou), [Wikipedia](https://en.wikipedia.org/wiki/DoDonPachi_DaiOuJou)).
- Its fame comes from extremely dense, structured patterns that are survivable because the hitbox is tiny.

---

## 5. Mushihimesama Futari (Cave, 2006, vertical)

Very relevant to Hive Overdrive: an **insect-themed** bullet hell (the title means "Bug Princess Duo"). It was #1 in the 17th enthusiast poll, and its iOS port scored 85 on Metacritic and 4.5/5 on TouchArcade ([Wikipedia](https://en.wikipedia.org/wiki/Mushihimesama_Futari)). That shows dense Cave design can work on a touch screen.

**Playability / feel**
- **Four very different shot types** (two characters, Normal or Abnormal style). For example, one type has inverted speed (fastest while focusing), and another has a laser that locks on automatically ([Shmups Wiki](https://shmups.wiki/library/Mushihimesama_Futari)).
- **You keep your power when you die.** Power-ups are permanent, so dying doesn't send you into a weakened spiral ([Shmups Wiki](https://shmups.wiki/library/Mushihimesama_Futari)).
- **Three modes as three difficulty "shapes":** Original (fast but sparse bullets), Maniac (slower but much denser), Ultra (fast *and* dense) ([HG101 excerpt via search](https://www.hardcoregaming101.net/mushihime-sama-futari/)).

**Core mechanics and scoring**
- **A counter that flips colour.** A gem counter switches between green and blue every 500 gems. Green rewards rapid-shot kills and blue rewards laser kills, so you have to keep changing weapons ([Wikipedia](https://en.wikipedia.org/wiki/Mushihimesama_Futari)).
- **Bullet cancels turn into gems.** When bullets are cleared (for example when a large enemy dies), each one becomes a small gem. Clearing the screen becomes a reward ([Shmups Wiki](https://shmups.wiki/library/Mushihimesama_Futari)).
- **Your success makes it harder.** Passing 70,000 on the total counter speeds up enemy bullets but also gives a per-frame bonus ([Shmups Wiki](https://shmups.wiki/library/Mushihimesama_Futari)).

**Bosses**
- The Stage 3 boss drops 16 large gems if you kill it with the rapid shot, which rewards weapon choice ([Shmups Wiki](https://shmups.wiki/library/Mushihimesama_Futari)).
- The Stage 5 boss Dragon Emperion is piloted by the villain Larsa, who returns as a hidden true final boss in Ultra if you clear without continuing ([Wikipedia](https://en.wikipedia.org/wiki/Mushihimesama_Futari), [Shmups Wiki](https://shmups.wiki/library/Mushihimesama_Futari)).
- **Lanterns that multiply.** In Stage 5, lanterns grow in value from 100,000 up to 2 million ([Shmups Wiki](https://shmups.wiki/library/Mushihimesama_Futari)).

**Presentation**
- Reviewers praise the "colourful and vibrant visuals, beautifully rendered sprites… and soaring musical score" ([GameSpot user review](https://www.gamespot.com/mushihimesama-futari-ver-1-5/user-reviews/2200-85798/)). The music is by Manabu Namiki and Kimihiro Abe.

---

## 6. Radiant Silvergun (Treasure, 1998, vertical)

Music by Hitoshi Sakimoto. *Edge* called it "arguably the finest technical showcase the Saturn has ever played host to" ([Wikipedia](https://en.wikipedia.org/wiki/Radiant_Silvergun)).

**Playability / feel**
- **Every weapon from the first second.** There are no power-up pickups. Three basic weapons (forward laser, homing shots, spread) map to buttons, and pressing two at once gives three hybrids (rear laser, auto-targeting plasma, close-range missiles) ([Wikipedia](https://en.wikipedia.org/wiki/Radiant_Silvergun)).
- **Pressing all three swings a sword** around the ship. It absorbs one common type of enemy bullet, and that charges a screen-clearing special attack ([Wikipedia](https://en.wikipedia.org/wiki/Radiant_Silvergun)).
- Situations are designed to be solved differently depending on which weapon you pick ([Wikipedia](https://en.wikipedia.org/wiki/Radiant_Silvergun)).

**Core mechanics and scoring**
- **Colour chains.** Enemies are red, blue or yellow, and three same-colour kills in a row start a chain that grows as long as you keep the colour ([Wikipedia](https://en.wikipedia.org/wiki/Radiant_Silvergun)).
- **Chains level up the weapon you're using**, permanently for that run, so scoring and power are the same system ([Wikipedia](https://en.wikipedia.org/wiki/Radiant_Silvergun)). Under-levelled weapons can make the final boss near impossible ([TV Tropes](https://tvtropes.org/pmwiki/pmwiki.php/YMMV/RadiantSilvergun)).
- **Weapon levels carry over between attempts.** In Story mode your levels are kept after a game over, so each failed run still makes you stronger ([Destructoid](https://www.destructoid.com/reviews/review-radiant-silvergun-xbla/)). This is an early version of a roguelite meta-progression hook.

**Bosses**
- About 26 bosses in Story mode, often several per stage ([Backloggd review](https://www.backloggd.com/u/Cold_Comfort/review/524057), [GameSpot](https://www.gamespot.com/reviews/radiant-silvergun-import-review/1900-2534056/)).
- **Rewards for taking bosses apart.** Destroying a boss's limbs and weapons before its core gives a bigger bonus ([Wikipedia](https://en.wikipedia.org/wiki/Radiant_Silvergun), [Nintendo Life](https://www.nintendolife.com/reviews/switch-eshop/radiant-silvergun)).
- Bosses are often rendered in 3D and change the play space around you ([blog review](https://simplestreviews.blogspot.com/2023/10/why-i-love-radiant-silvergun.html)). I could not confirm details of individual fights **(unverified)**.

**Presentation**
- Hidden dog sprites grant bonuses and unlock options ([Wikipedia](https://en.wikipedia.org/wiki/Radiant_Silvergun)).

---

## 7. R-Type (Irem, 1987, horizontal)

Inspired by Gradius, *Aliens* and H.R. Giger. Slower and more about memorising than its rivals ([Wikipedia](https://en.wikipedia.org/wiki/R-Type)).

**Playability / feel**
- **The Force.** An indestructible orange orb that attaches to the front or back of the ship or can be launched to fly free. It blocks most bullets, damages enemies on contact, and keeps firing when detached. The designer cited dung beetles as an inspiration ([Wikipedia](https://en.wikipedia.org/wiki/R-Type)). Where you put the Force is a constant tactical choice.
- **The Wave Cannon.** Hold fire to charge a beam, release to fire. That is a decision on every shot between a steady weak stream and a big strike ([Wikipedia](https://en.wikipedia.org/wiki/R-Type)).
- **Slow and deliberate pacing.** Learning the stage matters as much as reflexes ([Wikipedia](https://en.wikipedia.org/wiki/R-Type)).

**Weaponry**
- **Coloured crystals change the Force's laser:** red fires straight ahead (anti-air), blue bounces off walls, and yellow crawls along floors and ceilings ([R-Type Wiki](https://rtype.fandom.com/wiki/Laser_Crystal), [R-Type Wiki: Standard Force](https://rtype.fandom.com/wiki/Standard_Force)). Each colour suits different stage layouts.
- **Bit devices**, small fixed satellites above and below the ship, add cover fire ([R-Type Wiki](https://rtype.fandom.com/wiki/Bit_Device)).

**Bosses**
- **Stage 3: the stage *is* the boss.** A gigantic battleship that you dismantle over the whole level, moving under it, past its cannons and over the top to its weak point. It became the series' signature ([TV Tropes](https://www.tvtropes.org/pmwiki/pmwiki.php/YMMV/RType), [GamesRadar](https://www.gamesradar.com/when-bosses-go-big/3)).
- **Dobkeratops (Stage 1)** is a giant organic alien. It is famous for its Giger-style biomechanical look and a swinging segmented tail around an exposed weak point **(design details from general knowledge, unverified in a fetched source)**.

---

## 8. Gradius V (Treasure for Konami, 2004, horizontal)

Directed by Hiroshi Iuchi (Ikaruga), music by Hitoshi Sakimoto, Metacritic 82 ([Wikipedia](https://en.wikipedia.org/wiki/Gradius_V)). It modernises the 1985 Gradius, which tops Arcade Sushi's all-time list.

**Playability / feel**
- **The power meter: you pick your upgrade.** Capsules move a cursor along a bar (Speed Up, Missile, Double, Laser, Option, Shield), and you choose *when* to cash it in. Do you take the cheap speed boost now or save up for a laser? ([Wikipedia](https://en.wikipedia.org/wiki/Gradius_V))
- **Options you can steer.** Up to four "Option" drones copy your movement and fire. In Gradius V you can freeze them in place, rotate them around the ship, aim their fire, or spread them apart ([Wikipedia](https://en.wikipedia.org/wiki/Gradius_V)). Frozen Options combined with spread bombs can kill most bosses very quickly ([HG101 excerpt via search](https://www.hardcoregaming101.net/gradius-v/)).
- **Speed is a power-up.** Speed Up can be taken several times, so you set how fast your ship moves.

**Weaponry**
- **Blue capsules** erase every enemy and bullet on screen, a rare pickup that works as a bomb ([Wikipedia](https://en.wikipedia.org/wiki/Gradius_V)).
- The Shield/Force Field absorbs three hits ([Wikipedia](https://en.wikipedia.org/wiki/Gradius_V)).

**Bosses / stages**
- Classic bosses from the series return alongside new ones, and each stage introduces "brand new concepts" ([HG101 excerpt via search](https://www.hardcoregaming101.net/gradius-v/)). Stage 4 is an organic "Cell" level ([LP Archive](https://lparchive.org/Gradius-V)). Specific boss mechanics are **unverified**.

---

## 9. Galaga (Namco, 1981, vertical, fixed screen)

One of the most successful arcade games ever (Japan's #3 earner in 1982) ([Wikipedia](https://en.wikipedia.org/wiki/Galaga)).

**Playability / feel**
- **Getting captured can be good.** A Boss Galaga can pull your ship up with a tractor beam, costing a life. If you shoot that Boss while it dives, you rescue the ship and fly a **dual fighter**: double firepower, but a hitbox twice as wide. If you shoot the captor while it sits in formation, the captured ship turns against you ([Wikipedia](https://en.wikipedia.org/wiki/Galaga)).
- **Diving enemies.** Aliens fly into formation from the sides and top, then break off to dive at you, faster and more aggressively in later stages ([Wikipedia](https://en.wikipedia.org/wiki/Galaga)).

**Core mechanics and scoring**
- **Challenging Stages.** The 3rd stage, and every 4th after it, is a bonus round where aliens fly fixed patterns without shooting and you try to hit them all. The idea grew out of a bug in which enemies flew off-screen instead of forming up ([Wikipedia](https://en.wikipedia.org/wiki/Galaga)).
- **Boss Galagas take two hits**, which creates priority targets ([Wikipedia](https://en.wikipedia.org/wiki/Galaga)).

---

## 10. Touhou Project (ZUN / Team Shanghai Alice, 1996 onward, vertical)

Made entirely by one person, ZUN. It has a huge fan culture and influenced many indie games, including Undertale ([Wikipedia](https://en.wikipedia.org/wiki/Touhou_Project)).

**Playability / feel**
- **Focus mode.** Holding a key slows your movement, *shows your hitbox as a visible dot* and changes your shot type ([Wikipedia](https://en.wikipedia.org/wiki/Touhou_Project)). That makes the tiny hitbox something players can see and use.
- **Last-moment bombs.** Bombing just after you are hit still saves you ([Wikipedia](https://en.wikipedia.org/wiki/Touhou_Project)), so a close call is forgiving.
- **Lives and bombs come in pieces.** Pieces collected during play add up to extra lives and bombs, so progress is steady ([Wikipedia](https://en.wikipedia.org/wiki/Touhou_Project)).

**Core mechanics and scoring**
- **Spell cards.** Boss attacks are named patterns, shown with a title card. Beating one without being hit or bombing "captures" it for a large bonus ([Wikipedia](https://en.wikipedia.org/wiki/Touhou_Project), [Touhou Wiki: EoSD](https://touhou.fandom.com/wiki/Embodiment_of_Scarlet_Devil:_Gameplay?oldid=2565)). Each pattern feels like a puzzle with a name.
- **Graze.** Every bullet that passes very close to your hitbox without hitting you scores points (500 per graze in Embodiment of Scarlet Devil), and the total feeds the clear bonus ([Touhou Wiki](https://touhou.fandom.com/wiki/Embodiment_of_Scarlet_Devil:_Gameplay?oldid=2565)).
- **The Point of Collection line.** Moving above a line near the top of the screen pulls every item to you, and point items are worth more the higher you collect them. Going up into danger becomes a deliberate "cash in" ([Touhou Wiki: Mountain of Faith](https://touhou.fandom.com/wiki/Mountain_of_Faith/Gameplay)).

**Bosses / presentation**
- Bosses are characters, introduced with dialogue and portraits. Their attacks are designed as visual art, often symmetric flowers and spirals of bullets. ZUN created spell cards to "make characters stand out" ([Wikipedia](https://en.wikipedia.org/wiki/Touhou_Project)).

---

# Synthesis

## Cross-cutting patterns

1. **Risk you choose pays more.** The greats keep tempting you toward danger: Ketsui's close-range chips, Touhou's grazing and its top-of-screen collection line, Garegga's medals that reset if you miss one, and Ikaruga's flying into bullets of your own colour. The score is a reason to play riskily.

2. **One input, two modes, each with a cost.** DaiOuJou's tap vs. hold (laser slows you), Ikaruga's polarity switch, Touhou's focus, R-Type's charge vs. rapid fire, Ketsui's normal vs. lock-on. Each mode has a clear strength and a clear weakness, and the player switches constantly.

3. **Defence turns into offence.** Ikaruga's absorbed bullets become homing lasers. Silvergun's sword eats bullets to charge an attack. R-Type's Force is a shield and a weapon at once. Cave's bullet cancels turn danger into gems. Surviving something gives you ammunition.

4. **Scoring is a second game played on top of survival.** Chains that must be planned (Ikaruga), kept alive with timers (DaiOuJou), or tied to weapon growth (Silvergun). Anyone can survive casually, while experts plan routes.

5. **Difficulty reacts to your power.** Garegga's rank, DaiOuJou's Hyper raising bullet speed, Futari's counter speeding bullets up, Galaga's escalating dives. The strongest moments come with extra danger, so a run never feels solved.

6. **Bosses are puzzles and spectacles, not damage sponges.** Part-breaking bonuses (Silvergun, Garegga), weak points that need a mode switch (Ikaruga's Buppousou), whole stages as bosses (R-Type Stage 3), named patterns (Touhou), time bonuses (Ikaruga, Ketsui), and secret bosses gated by skill (Hibachi, Evaccaneer DOOM, Larsa).

7. **Readability is protected deliberately.** Bright two-colour bullets on flat backgrounds (DaiOuJou), the two-colour rule (Ikaruga), a visible hitbox (Touhou). Garegga's muddy bullets are the well-known counterexample.

8. **Companions you can position.** Gradius Options you can freeze or rotate, Garegga's formations, R-Type's Force and Bits, Galaga's captured twin. Positioning your helpers adds a layer of expression without adding buttons.

## Ideas for Hive Overdrive

These are original adaptations for our neon insect-hive fiction. "Inspired by" names the principle, not anything to copy. Effort: S = a day or two, M = about a week, L = multi-week.

| # | Idea | Inspired by | Effort |
|---|---|---|---|
| 1 | **Nectar Hue swap.** Enemy bullets come in two neon hues (amber and violet). A two-finger tap (or a tap with your free hand) swaps your carapace hue. Same-hue bullets are absorbed into a "Venom" meter, and other-hue bullets hurt. | Ikaruga polarity; defence turns into offence | L |
| 2 | **Venom release as a swarm.** When the Venom meter is full, the next homing missile salvo becomes a big "stinger swarm" (one stinger per 10 absorbed bullets). This ties #1 into the homing missiles we already have. | Ikaruga Energy Release | S (after #1) |
| 3 | **Sting proximity bonus.** Kills made within a short radius of the ship drop gems graded 1 to 5 by distance, with a glowing ring under the ship that shows the zone. It rewards the aggressive dragging that touch already encourages. | Ketsui chips; risk you choose pays more | S |
| 4 | **Hover focus.** When the finger stays nearly still for about 0.25 s, the ship "hovers": the spread narrows into the piercing laser, the hitbox dot lights up, and movement is damped. Any fast drag returns to spread. Mode switching with no extra button. | DaiOuJou tap/hold laser; Touhou focus | M |
| 5 | **Hive Alert meter (visible rank).** A HUD meter rises with weapon level, chain length and gem hoarding, and drives enemy count and bullet speed. Losing a life or spending gems in the shop lowers it. Unlike Garegga, it is shown on screen and explained. | Garegga rank; difficulty reacts to power | M |
| 6 | **Swarm Frenzy.** A full chain gauge lets you trigger Frenzy (tap the gauge): weapons jump a level and the activation clears bullets into gems, but enemy bullets get faster while it lasts. Refilling during Frenzy triggers another bullet-to-gem clear. | DaiOuJou Hyper / Hyper cancel | M |
| 7 | **Caste chains that feed weapon XP.** Enemies belong to castes shown by colour trim (worker, soldier, drone). Three same-caste kills in a row earn chain XP for the weapon you're currently using, so playing in colour order speeds up the 5 power levels. | Radiant Silvergun chain levelling; Ikaruga threes | M |
| 8 | **Chain gauge "bridging" on large enemies.** While you are damaging a tank or a boss, the chain timer stops draining, so a skilled player can carry a chain through a lull. | DaiOuJou chain gauge | S |
| 9 | **Named boss phases with a flawless bonus.** Each phase of our 3-phase boss gets a neon title card (for example "Phase II: Comb Lattice") and a big bonus if you clear it without being hit. Phases you have cleared unlock in a practice menu. | Touhou spell cards and capture bonus | S to M |
| 10 | **Breakable boss anatomy.** Bosses have wings, mandibles and abdomen pods that can be shot off. Each break changes the boss's pattern and drops gems, and clearing every part before the core gives an "Exoskeleton Strip" bonus. | Silvergun and Garegga part-breaking | M |
| 11 | **The Hive Wall wave.** Once per world, a "boss" that is a giant scrolling honeycomb structure, cleared section by section (vents, brood cells, a queen chamber at the top). | R-Type Stage 3, the stage as the boss | L |
| 12 | **Rescue the captured drone.** A new "Snatcher" enemy grabs one of your wing drones (or a missile pod) with a tether beam. Kill it on its next dive to get the drone back plus a second, temporary one. Kill it too early and the captured drone shoots at you. | Galaga tractor beam and dual fighter | M |
| 13 | **Royal jelly streak.** Some enemies drop royal-jelly pickups whose value climbs with every one caught in a row (100 up to 5,000). Missing one, by letting it fall off the bottom, resets the streak. It rewards sweeping the screen. | Garegga medals | S |
| 14 | **Pollen ceiling.** Dragging the ship into the top fifth of the screen pulls in every gem on screen, and gems are worth more the higher you collect them. It is risky because enemies spawn there. | Touhou Point of Collection line | S |
| 15 | **Pollination Dance bonus wave.** Every few waves, a short wave where enemies fly in fancy formations without shooting. Kill them all for a "Perfect Pollination" bonus. It gives players a breather and a skill test. | Galaga Challenging Stages | S |
| 16 | **Boss speed bonus that shows live.** A visible countdown under the boss health bar converts remaining time into gems, so speedkills feed the shop economy. | Ikaruga and Ketsui time bonuses | S |

**If only five get built, start with:** #3 Sting proximity bonus, #4 Hover focus, #9 Named boss phases with a flawless bonus, #6 Swarm Frenzy, and #1 + #2 Nectar Hue swap with the swarm release (the biggest effort, but the most distinctive identity).

## Watch-outs for mobile

- **Your finger covers the ship and the bullets near it.** Classic shmups assume you can see your ship. Keep the ship offset above the touch point (usually 60 to 100 px) and use relative drag, not "teleport to finger". Cave's iOS ports (Futari scored 85 on Metacritic on iOS) show this works, but only with that offset.
- **There are no spare buttons.** Many of the best mechanics need a held button (DaiOuJou laser, Touhou focus, R-Type charge, Ikaruga switch, Gradius power-up). With auto-fire and one dragging thumb, every extra action must be a gesture (hover, two-finger tap, tapping a HUD element). Each added gesture costs learnability and risks accidental input, so keep to one or two.
- **Tiny hitboxes need more precision than a thumb gives.** A single-pixel hitbox works with a joystick, but a thumb drag has jitter. Use a small but forgiving hitbox, show it (glowing core), and consider light input smoothing. Do not copy DaiOuJou bullet density at phone scale.
- **The screen is small, so readability matters even more.** Garegga's muddy bullets would be unplayable on a 6-inch screen. Enemy bullets must be the brightest, highest-contrast objects, and backgrounds and particles should be dimmer and should never use bullet colours. Watch that screen shake and particles don't hide bullets.
- **Hidden systems feel unfair on mobile.** Garegga's invisible rank, secret unlock conditions and "let five items fall" tricks rely on arcade players reading guides. Casual mobile players need visible meters and short in-game explanations.
- **Session length.** Arcade games are 30 to 60 minute single-credit runs with second loops. Phone sessions are often 3 to 10 minutes. Waves, mid-run checkpoints, and Silvergun-style carry-over progression fit better than "beat it all on one life".
- **Horizontal games don't map to portrait.** R-Type and Gradius stage layouts assume a wide screen. Borrow their mechanics (the Force, Options, the stage-as-boss), not their layouts.
- **Performance.** Bullet hell means hundreds of bullets plus particles. On iPhone browsers with WebGL, use object pooling, simple circular hit checks and capped particle counts. Slowdown felt intentional in arcade games but feels like lag on a phone.
- **Thumb reach and the safe area.** The "pollen ceiling" (#14) and the top-of-screen collection line ask the thumb to reach far up, and on tall phones that means a stretch plus your hand covering the screen. Test it on real devices and keep HUD buttons out of the notch and home-indicator areas.
- **Aiming does not exist with auto-fire.** Lock-on and aimed-weapon mechanics (Ketsui, Silvergun hybrids) should be automatic or tied to position, not to aiming input.

---

## Main sources

- Shmups forum poll threads: [19th](https://shmups.system11.org/viewtopic.php?t=69744), [18th](https://shmups.system11.org/viewtopic.php?amp=&f=1&t=68147), [17th](https://shmups.system11.org/viewtopic.php?p=1401469), [20th](https://shmups.system11.org/viewtopic.php?p=1549851) (read through search excerpts; full pages blocked)
- Critic lists: [Arcade Sushi](https://arcadesushi.com/best-shoot-em-ups/), [WatchMojo](https://www.watchmojo.com/amp/articles/top-10-classic-shoot-em-up-video-games), [Eneba](https://www.eneba.com/hub/?p=45808), [Comicbook.com 1980s](https://comicbook.com/gaming/list/10-best-arcade-shooters-of-the-1980s-ranked)
- Shmups Wiki: [Ikaruga](https://shmups.wiki/library/Ikaruga), [Battle Garegga](https://shmups.wiki/library/Battle_Garegga), [DaiOuJou](https://shmups.wiki/library/DoDonPachi_DaiOuJou), [Mushihimesama Futari](https://shmups.wiki/library/Mushihimesama_Futari), [Ketsui](https://shmups.wiki/library/Ketsui)
- Wikipedia: [Ikaruga](https://en.wikipedia.org/wiki/Ikaruga), [Battle Garegga](https://en.wikipedia.org/wiki/Battle_Garegga), [Ketsui](https://en.wikipedia.org/wiki/Ketsui:_Kizuna_Jigoku_Tachi), [DaiOuJou](https://en.wikipedia.org/wiki/DoDonPachi_DaiOuJou), [Futari](https://en.wikipedia.org/wiki/Mushihimesama_Futari), [Radiant Silvergun](https://en.wikipedia.org/wiki/Radiant_Silvergun), [R-Type](https://en.wikipedia.org/wiki/R-Type), [Gradius V](https://en.wikipedia.org/wiki/Gradius_V), [Galaga](https://en.wikipedia.org/wiki/Galaga), [Touhou Project](https://en.wikipedia.org/wiki/Touhou_Project)
- Other: [Danboland on Black Heart](https://danboland.net/2021/07/20/black-heart.html), [Game Developer on Ikaruga](https://gamedeveloper.com/design/ikaruga-practicing-faith), [Destructoid on Radiant Silvergun](https://www.destructoid.com/reviews/review-radiant-silvergun-xbla/), [R-Type Wiki laser crystals](https://rtype.fandom.com/wiki/Laser_Crystal), [Touhou Wiki](https://touhou.fandom.com/wiki/Mountain_of_Faith/Gameplay)
