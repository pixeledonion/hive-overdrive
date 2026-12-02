// Tests for netlify/functions/leaderboard.mjs with an in-memory stand-in for Netlify Blobs.  Run: node tools/test-leaderboard.mjs
import { makeHandler } from '../netlify/functions/leaderboard.mjs';
import assert from 'node:assert/strict';

const stores = new Map(); let tick = 0;
const getStore = ({ name }) => {
  if (!stores.has(name)) stores.set(name, new Map());
  const m = stores.get(name);
  const write = (key, v, o = {}) => {
    const cur = m.get(key);
    if (o.onlyIfNew && cur) return { modified: false };
    if (o.onlyIfMatch && (!cur || cur.etag !== o.onlyIfMatch)) return { modified: false };
    const etag = 'e' + (++tick); m.set(key, { v, etag }); return { modified: true, etag };
  };
  return {
    async get(key, o = {}) { const c = m.get(key); if (!c) return null; return o.type === 'json' ? JSON.parse(c.v) : c.v; },
    async getWithMetadata(key, o = {}) { const c = m.get(key); if (!c) return null; return { data: o.type === 'json' ? JSON.parse(c.v) : c.v, etag: c.etag, metadata: {} }; },
    async set(key, v, o) { return write(key, String(v), o); },
    async setJSON(key, v, o) { return write(key, JSON.stringify(v), o); },
  };
};
const h = makeHandler(getStore);
const O = 'https://hive-overdrive.netlify.app';
const call = async (method, path, body, { origin = O, ip = '1.2.3.4', headers = {}, country = 'GB' } = {}) => {
  const r = await h(new Request('https://hive-overdrive.netlify.app' + path, { method, headers: { 'content-type': 'application/json', ...(origin ? { origin } : {}), ...headers }, body: body ? JSON.stringify(body) : undefined }), { ip, geo: { country: { code: country } } });
  return { status: r.status, body: await r.json().catch(() => null), headers: r.headers };
};
const ticket = async (o = {}) => (await call('POST', '/api/run', { level: 1, score: 0 }, o)).body.token;
const realNow = Date.now; const later = s => { Date.now = () => realNow() + s * 1000; };
let n = 0; const ok = (name) => { n++; console.log('  ok', name); };

// empty board
assert.deepEqual((await call('GET', '/api/scores')).body, { entries: [] }); ok('empty board');
// normal submission after 5 minutes at level 3
let t = await ticket(); later(300);
let r = await call('POST', '/api/scores', { token: t, initials: 'dls', score: 52000, ship: 'hornet', level: 3, diff: 'easy' });
assert.equal(r.status, 200); assert.equal(r.body.rank, 1); ok('accepted, rank 1');
r = await call('GET', '/api/scores'); assert.equal(r.body.entries[0].i, 'DLS'); assert.equal(r.body.entries[0].c, 'GB'); assert.equal(r.body.entries[0].sh, 'hornet'); ok('stored initials, country, ship');
// ticket can only be used once
r = await call('POST', '/api/scores', { token: t, initials: 'DLS', score: 52000, ship: 'hornet', level: 3, diff: 'easy' }); assert.equal(r.status, 400); ok('ticket reuse refused');
// forged ticket
r = await call('POST', '/api/scores', { token: t.split('.')[0] + '.abc', initials: 'AAA', score: 10, ship: 'hornet', level: 1, diff: 'easy' }); assert.equal(r.body.error, 'invalid ticket'); ok('forged ticket refused');
// impossible score for the time played, and level too high for the time
Date.now = realNow; t = await ticket(); later(30);
r = await call('POST', '/api/scores', { token: t, initials: 'BOT', score: 9000000, ship: 'bumble', level: 1, diff: 'easy' }); assert.equal(r.body.error, 'score not accepted'); ok('huge score refused');
r = await call('POST', '/api/scores', { token: t, initials: 'BOT', score: 1000, ship: 'bumble', level: 9, diff: 'easy' }); assert.equal(r.body.error, 'score not accepted'); ok('level too high for time refused');
// rude initials, bad initials, bad ship
r = await call('POST', '/api/scores', { token: t, initials: 'ASS', score: 1000, ship: 'bumble', level: 1, diff: 'easy' }); assert.equal(r.body.error, 'those initials are not allowed'); ok('blocked initials refused');
r = await call('POST', '/api/scores', { token: t, initials: 'A!', score: 1000, ship: 'bumble', level: 1, diff: 'easy' }); assert.match(r.body.error, /initials/); ok('bad initials refused');
r = await call('POST', '/api/scores', { token: t, initials: 'ABC', score: 1000, ship: 'xwing', level: 1, diff: 'easy' }); assert.equal(r.status, 400); ok('unknown ship refused');
// wrong origin
r = await call('POST', '/api/run', {}, { origin: 'https://evil.example' }); assert.equal(r.status, 403); ok('other website refused');
r = await call('POST', '/api/run', {}, { origin: null }); assert.equal(r.status, 403); ok('no origin refused');
// continued run carries its score
Date.now = realNow; t = (await call('POST', '/api/run', { level: 5, score: 200000 })).body.token; later(200);
r = await call('POST', '/api/scores', { token: t, initials: 'CON', score: 260000, ship: 'dragonfly', level: 7, diff: 'normal' }); assert.equal(r.body.rank, 1); ok('continued run accepted');
// separate boards: the HARD run is on the normal board only
r = await call('GET', '/api/scores?diff=normal'); assert.deepEqual(r.body.entries.map(e => e.i), ['CON']); ok('hard board has the hard run');
r = await call('GET', '/api/scores?diff=easy'); assert.ok(!r.body.entries.some(e => e.i === 'CON')); ok('easy board leaves it out');
r = await call('GET', '/api/scores?diff=silly'); assert.equal(r.status, 400); ok('unknown difficulty refused');
// rate limit: 6 submissions per hour per connection
Date.now = realNow; let limited = false;
for (let i = 0; i < 8; i++) { const tk = await ticket({ ip: '9.9.9.9' }); later(400 + i); const x = await call('POST', '/api/scores', { token: tk, initials: 'RLT', score: 1000 + i, ship: 'hornet', level: 1, diff: 'easy' }, { ip: '9.9.9.9' }); if (x.status === 429) limited = true; Date.now = realNow; }
assert.ok(limited); ok('rate limit kicks in');
// top 100 only
for (let i = 0; i < 120; i++) { const ip = '10.0.' + i; const tk = await ticket({ ip }); later(1000); await call('POST', '/api/scores', { token: tk, initials: 'Q' + String(i % 100).padStart(2, '0'), score: 2000 + i * 10, ship: 'hornet', level: 2, diff: 'easy' }, { ip }); Date.now = realNow; }
r = await call('GET', '/api/scores'); assert.equal(r.body.entries.length, 100); assert.ok(r.body.entries.every((e, j, a) => !j || a[j - 1].s >= e.s)); ok('keeps the top 100, highest first');
const low = r.body.entries[99].s; let tk = await ticket({ ip: '7.7.7.7' }); later(500);
r = await call('POST', '/api/scores', { token: tk, initials: 'LOW', score: Math.max(1, low - 1), ship: 'hornet', level: 1, diff: 'easy' }, { ip: '7.7.7.7' }); assert.equal(r.body.rank, 0); ok('score below the top 100 is not added');
// admin delete
Date.now = realNow; const id = (await call('GET', '/api/scores')).body.entries[0].id;
r = await call('DELETE', '/api/scores?id=' + id); assert.equal(r.status, 403); ok('delete without key refused');
process.env.LB_ADMIN_KEY = 'test-admin-key-1234567890';
r = await call('DELETE', '/api/scores?id=' + id, null, { headers: { 'x-admin-key': 'test-admin-key-1234567890' } }); assert.equal(r.body.removed, true); ok('admin delete works');
// CORS for the app versions
r = await call('GET', '/api/scores', null, { origin: 'capacitor://localhost' }); assert.equal(r.headers.get('access-control-allow-origin'), 'capacitor://localhost'); ok('app origin allowed');
// the first version's single mixed board is split by difficulty until each board is written
{ const lb = stores.get('hive-leaderboard'); lb.clear(); lb.set('top', { v: JSON.stringify({ entries: [{ id: 'a', i: 'OLD', s: 900, d: 'easy', t: 1 }, { id: 'b', i: 'HRD', s: 800, d: 'normal', t: 2 }] }), etag: 'old' }); }
r = await call('GET', '/api/scores'); assert.deepEqual(r.body.entries.map(e => e.i), ['OLD']); ok('old board: easy entries');
r = await call('GET', '/api/scores?diff=normal'); assert.deepEqual(r.body.entries.map(e => e.i), ['HRD']); ok('old board: hard entries');
Date.now = realNow; tk = await ticket({ ip: '6.6.6.6' }); later(600);
r = await call('POST', '/api/scores', { token: tk, initials: 'NEW', score: 1000, ship: 'hornet', level: 2, diff: 'normal' }, { ip: '6.6.6.6' }); assert.equal(r.body.rank, 1);
r = await call('GET', '/api/scores?diff=normal'); assert.deepEqual(r.body.entries.map(e => e.i), ['NEW', 'HRD']); ok('new hard score joins the old hard entries');
console.log(`all ${n} leaderboard checks passed`);
