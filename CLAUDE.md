# Hive Overdrive

An original neon vertical shooter built with Phaser 3. The goal is to get player feedback on iPhone, then publish to the Apple App Store.

Read `docs/PROJECT_OVERVIEW.md` at the start of a session. It covers what's been built, the decisions made, parked items (hosting, choosing a Mac) and the ideas backlog.

## Files

- `index.html`: the game. One self-contained file: Phaser 3.80.1 from cdnjs, art drawn in code at startup, sound synthesized with the Web Audio API. No asset files.
- `prototypes/hive-descent.html`: the first, classic-style prototype (plain JS canvas). Kept for reference.
- `docs/PROJECT_OVERVIEW.md`: project history, decisions and backlog.

## How to work

- Build on the existing `index.html` rather than starting over, unless asked for something new.
- Keep everything original: own names, art, characters and music. Don't recreate existing games or use their names or trademarks.
- Keep the single-file approach unless we decide to change it.
- Make it work well on iPhone: portrait, touch controls, smooth performance.
- After changing the game, run a headless browser check for script errors before saying it works, and give the user a playable link to test, with a short list of what changed.
- Explain technical things in plain language. The user is learning as we go.
- Update `docs/PROJECT_OVERVIEW.md` when a feature is finished or a decision is made.

## Testing note

In cloud sessions, cdnjs may be blocked. Install `phaser@3.80.1` from npm into a scratch folder and route the cdnjs URL to that copy in Playwright.
