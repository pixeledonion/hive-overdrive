# Hive Overdrive

An original neon vertical shooter built with Phaser 3. The goal is to get player feedback on iPhone, then publish to the Apple App Store.

Read `docs/PROJECT_OVERVIEW.md` at the start of a session. It covers what's been built, the decisions made, parked items (hosting, choosing a Mac) and the ideas backlog.

## Files

- `index.html`: the game. One self-contained file that works offline: Phaser 3.80.1 (minified, MIT) and the Oxanium font (base64 woff2, OFL) are embedded in it, art is drawn in code at startup, sound is synthesized with the Web Audio API. No asset files. The embedded Phaser sits on one very long line near the top: search or read by line offset rather than reading the whole file. Add `?dev=1` to the URL for developer mode (level skip, secret ship, debug hooks).
- `tools/build-web.js`, `package.json`, `netlify.toml`: the public web build. Netlify (https://hive-overdrive.netlify.app/, deploys from `release/1.0`) runs `npm run build`, which obfuscates the game code and locks it to that domain, and publishes only `dist/index.html`. Edit `index.html`, never `dist/`. `UNLOCKED=1 npm run build` makes an unlocked copy for local testing.
- `icons/`: the app icon (Hornet in a neon hive hexagon) at 1024, 512, 192, 180 (`apple-touch-icon.png`) and 32 px. `index.html` embeds the 180 and 32 px versions; the Netlify build links to the files and adds a web app manifest (`manifest.json`).
- `web/admin.html`: the private leaderboard admin page, published at `/admin` on the Netlify site (copied in by `tools/build-web.js`). Unlock it with the `LB_ADMIN_KEY` password to see both boards and delete scores; it works from an iPad or phone.
- `netlify/functions/leaderboard.mjs`: the world leaderboard (top 100), a Netlify Function storing data in Netlify Blobs. Signed one-use run tickets, sense checks on score/level/time (`LIMITS`), per-connection rate limits, blocked initials, admin delete with the `LB_ADMIN_KEY` environment variable. `node tools/test-leaderboard.mjs` runs its tests. The game talks to it through `LB` in `index.html`; it only works on the Netlify site (and later the apps), not on the Claude test link.
- `prototypes/hive-descent.html`: the first, classic-style prototype (plain JS canvas). Kept for reference.
- `docs/PROJECT_OVERVIEW.md`: project history, decisions and backlog.

## How to work

- **Branches:** day-to-day work goes on `dev` and is tested on the Claude test link (artifact https://claude.ai/artifact/KCTwQedyaGJKM82tx99jKV). Netlify publishes every push to `release/1.0`, so merge `dev` into `release/1.0` and push only when the user says to deploy. Before deploying, make sure the temporary test switches near the top of `index.html` (`TEST_BUMBLE_HONEY`, `TEST_BOSSES` and any other `TEST_*`) are 0 and `SECRET_UNLOCKED_FOR_TESTING` is false, unless the user says to keep one on.
- Build on the existing `index.html` rather than starting over, unless asked for something new.
- Keep everything original: own names, art, characters and music. Don't recreate existing games or use their names or trademarks.
- Keep the single-file approach unless we decide to change it.
- Make it work well on iPhone: portrait, touch controls, smooth performance.
- After changing the game, run a headless browser check for script errors before saying it works, and give the user a playable link to test, with a short list of what changed.
- Explain technical things in plain language. The user is learning as we go.
- Update `docs/PROJECT_OVERVIEW.md` when a feature is finished or a decision is made.

## Testing note

The game needs no network: open `index.html` directly in Playwright. For tests that need the game object, copy it to a scratch file with `sed 's/const boot = () => new Phaser.Game({/const boot = () => window.hiveGame = new Phaser.Game({/'`. Block all network requests in the offline check to prove nothing loads from the internet.
