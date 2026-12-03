// Builds the public web version for Netlify: dist/index.html.
// The game's own code is obfuscated (scrambled so it is hard to read or reuse) and locked to the site's
// domain, so a saved copy will not run anywhere else. Phaser (open source, MIT) and the font stay as they are.
// The readable original stays in index.html in the repository.
//   npm install && npm run build          -> dist/index.html (locked to the domains below)
//   UNLOCKED=1 npm run build              -> same, without the domain lock (for local testing)
const fs = require('fs');
const path = require('path');
const JavaScriptObfuscator = require('javascript-obfuscator');

const DOMAINS = ['hive-overdrive.netlify.app'];
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

// find the game's script block (the one that defines the Game scene), not the embedded Phaser engine
const re = /<script>([\s\S]*?)<\/script>/g;
let m, game = null;
while ((m = re.exec(html))) if (m[1].includes('class Game extends Phaser.Scene')) game = m;
if (!game) throw new Error('game script not found in index.html');

// our own lock as well: the tool's lock skips pages opened from a saved file, this one doesn't
const guard = `if (!${JSON.stringify(DOMAINS)}.includes(location.hostname)) { location.replace('about:blank'); throw new Error('locked'); }\n`;
const code = (process.env.UNLOCKED ? '' : guard) + game[1];
const out = JavaScriptObfuscator.obfuscate(code, {
  compact: true,
  identifierNamesGenerator: 'hexadecimal',
  renameGlobals: false,            // the game talks to Phaser and the browser by name
  stringArray: true, stringArrayEncoding: ['base64'], stringArrayThreshold: 0.75,
  splitStrings: false,
  controlFlowFlattening: false,    // off: it slows games down noticeably on phones
  deadCodeInjection: false,
  selfDefending: false,
  numbersToExpressions: false,
  transformObjectKeys: false,
  unicodeEscapeSequence: false,
  domainLock: process.env.UNLOCKED ? [] : DOMAINS,
  domainLockRedirectUrl: 'about:blank',
}).getObfuscatedCode();

let page = html.slice(0, game.index) + '<script>' + out + '</script>' + html.slice(game.index + game[0].length);
// Home Screen icons: link to real files (iPhone and Android both look for these) and add a web app manifest
page = page.replace(/<link rel="apple-touch-icon" href="data:[^"]*">/, '<link rel="apple-touch-icon" href="/apple-touch-icon.png">')
  .replace(/<link rel="icon" type="image\/png" href="data:[^"]*">/, '<link rel="icon" type="image/png" href="/favicon-32.png">\n<link rel="manifest" href="/manifest.json">');
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });   // start clean, so old files never linger
fs.mkdirSync(dist, { recursive: true });
for (const f of ['apple-touch-icon.png', 'favicon-32.png', 'icon-192.png', 'icon-512.png']) fs.copyFileSync(path.join(root, 'icons', f), path.join(dist, f));
fs.writeFileSync(path.join(dist, 'manifest.json'), JSON.stringify({
  name: 'Hive Overdrive', short_name: 'Hive Overdrive', start_url: '/', display: 'fullscreen', orientation: 'portrait',
  background_color: '#05030f', theme_color: '#05030f',
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2));
fs.writeFileSync(path.join(dist, 'index.html'), page);
fs.copyFileSync(path.join(root, 'web', 'admin.html'), path.join(dist, 'admin.html'));   // the private leaderboard admin page, at /admin
console.log(`dist/index.html: game code ${game[1].length} -> ${out.length} bytes, ${process.env.UNLOCKED ? 'no domain lock' : 'locked to ' + DOMAINS.join(', ')}`);
