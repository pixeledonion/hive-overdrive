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

const page = html.slice(0, game.index) + '<script>' + out + '</script>' + html.slice(game.index + game[0].length);
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'index.html'), page);
console.log(`dist/index.html: game code ${game[1].length} -> ${out.length} bytes, ${process.env.UNLOCKED ? 'no domain lock' : 'locked to ' + DOMAINS.join(', ')}`);
