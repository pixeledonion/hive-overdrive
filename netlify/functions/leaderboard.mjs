// Hive Overdrive world leaderboard: a Netlify Function with its data in Netlify Blobs (both part of the Netlify site).
//   GET    /api/scores?diff=easy  top 100 scores for one difficulty (easy, the default, or normal = HARD in the game)
//   POST   /api/run               a signed "run ticket", asked for when a game starts
//   POST   /api/scores            submit a score with its run ticket and 3 initials
//   DELETE /api/scores?id=...     remove an entry (needs the LB_ADMIN_KEY environment variable as the x-admin-key header)
// Scores are worked out on the player's device, so no leaderboard like this is cheat-proof. These checks make faking
// a score hard and easy to clean up: signed one-use run tickets, sense checks on score against level and time played,
// rate limits per connection (stored as a one-way hash, never the address itself) and a filter for rude initials.
import { getStore as netlifyGetStore } from '@netlify/blobs';
import { createHmac, createHash, randomBytes, timingSafeEqual } from 'node:crypto';

export const config = { path: ['/api/scores', '/api/run'] };

const MAX_ENTRIES = 100;
const SHIPS = ['hornet', 'dragonfly', 'bumble', 'nightwasp'];
const DIFFS = ['easy', 'normal'];
const ORIGINS = ['https://hive-overdrive.netlify.app', 'capacitor://localhost', 'https://localhost', 'http://localhost'];
const allowedOrigin = o => !!o && (ORIGINS.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(o));   // the site, the apps, local testing
// Sense checks. Generous on purpose for now; tighten them once real scores come in.
const LIMITS = {
  maxScorePerLevel: 400000,   // score can't exceed this times the level reached
  pointsPerSecond: 2500,      // score gained since the run ticket can't exceed this rate
  secondsPerLevel: 60,        // each level takes at least this long to clear
  ticketHours: 12,            // a run ticket expires after this long
  runsPerHour: 60,            // run tickets per connection per hour
  submitsPerHour: 6,          // score submissions per connection per hour
};
// Initials that aren't allowed (exact 3-character matches).
const BLOCKED = new Set(['ASS', 'FUK', 'FUC', 'FCK', 'FKU', 'FAG', 'CUM', 'COK', 'DIK', 'DIC', 'DCK', 'KKK', 'NIG', 'NGR', 'NGA', 'SEX', 'JIZ',
  'TIT', 'VAG', 'PIS', 'SHT', 'CNT', 'KUM', 'NAZ', 'HOE', 'KYK', 'SPK', 'WOP', 'GOK', 'XXX', 'POO', 'WTF', 'STD', 'GAS', 'HIV']);

export function makeHandler(getStore) {
  const store = name => getStore({ name, consistency: 'strong' });

  const cors = req => {
    const o = req.headers.get('origin');
    return allowedOrigin(o) ? { 'access-control-allow-origin': o, 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'content-type', vary: 'origin' } : {};
  };
  const reply = (req, body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...cors(req) } });

  async function secret() {
    const cfg = store('hive-config');
    let s = await cfg.get('secret');
    if (!s) { const fresh = randomBytes(32).toString('hex'); const w = await cfg.set('secret', fresh, { onlyIfNew: true }); s = w.modified ? fresh : await cfg.get('secret'); }
    return s;
  }
  const sign = (sec, data) => createHmac('sha256', sec).update(data).digest('base64url');
  const sameSig = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };

  // read-modify-write with a version check, retried if two writes race
  async function update(st, key, fn, empty) {
    for (let i = 0; i < 5; i++) {
      const cur = await st.getWithMetadata(key, { type: 'json' });
      const { value, result } = fn(cur ? cur.data : empty);
      if (value === undefined) return result;
      const w = cur ? await st.setJSON(key, value, { onlyIfMatch: cur.etag }) : await st.setJSON(key, value, { onlyIfNew: true });
      if (w.modified) return result;
    }
    throw new Error('busy');
  }
  // a simple per-connection, per-hour counter; false once the limit is reached
  async function allow(kind, who, limit) {
    const key = `${kind}/${who}/${Math.floor(Date.now() / 3.6e6)}`;
    return update(store('hive-limits'), key, d => (d.n >= limit ? { result: false } : { value: { n: d.n + 1 }, result: true }), { n: 0 });
  }
  // one top-100 board per difficulty ('top-easy', 'top-normal'). The first version kept a single mixed board ('top'):
  // until a difficulty's own board is first written, it is read from that old board's entries for that difficulty.
  const oldBoard = async diff => ({ entries: (((await store('hive-leaderboard').get('top', { type: 'json' })) || { entries: [] }).entries).filter(e => (e.d || 'easy') === diff) });
  const board = async diff => ((await store('hive-leaderboard').get('top-' + diff, { type: 'json' })) || (await oldBoard(diff))).entries;
  const publicEntry = e => ({ id: e.id, i: e.i, s: e.s, sh: e.sh, lv: e.lv, d: e.d, c: e.c, t: e.t });

  return async function handler(req, context = {}) {
    const url = new URL(req.url), path = url.pathname;
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(req) });
    try {
      if (path === '/api/scores' && req.method === 'GET') {
        const diff = url.searchParams.get('diff') || 'easy';
        if (!DIFFS.includes(diff)) return reply(req, { error: 'bad request' }, 400);
        return reply(req, { entries: (await board(diff)).map(publicEntry) });
      }

      if (path === '/api/scores' && req.method === 'DELETE') {
        const key = process.env.LB_ADMIN_KEY, given = req.headers.get('x-admin-key') || '';
        if (!key || key.length < 16 || !sameSig(given, key)) return reply(req, { error: 'forbidden' }, 403);
        const id = url.searchParams.get('id');
        let removed = false;
        for (const diff of DIFFS) removed = (await update(store('hive-leaderboard'), 'top-' + diff, d => { const e = d.entries.filter(x => x.id !== id); return e.length === d.entries.length ? { result: false } : { value: { entries: e }, result: true }; }, await oldBoard(diff))) || removed;
        return reply(req, { removed });
      }

      if (req.method !== 'POST') return reply(req, { error: 'not found' }, 404);
      const origin = req.headers.get('origin');
      if (!allowedOrigin(origin)) return reply(req, { error: 'forbidden' }, 403);
      const sec = await secret();
      const who = createHash('sha256').update(sec + (context.ip || req.headers.get('x-nf-client-connection-ip') || 'unknown')).digest('hex').slice(0, 24);
      let body = {}; try { body = await req.json(); } catch (e) { return reply(req, { error: 'bad request' }, 400); }

      if (path === '/api/run') {
        if (!(await allow('run', who, LIMITS.runsPerHour))) return reply(req, { error: 'slow down' }, 429);
        const l0 = Math.max(1, Math.min(999, Math.floor(+body.level || 1)));
        const s0 = Math.max(0, Math.min(LIMITS.maxScorePerLevel * (l0 - 1), Math.floor(+body.score || 0)));   // a continued run carries its score
        const data = Buffer.from(JSON.stringify({ id: randomBytes(9).toString('base64url'), t0: Date.now(), l0, s0 })).toString('base64url');
        return reply(req, { token: data + '.' + sign(sec, data) });
      }

      // submit a score
      const [data, sig] = String(body.token || '').split('.');
      if (!data || !sig || !sameSig(sig, sign(sec, data))) return reply(req, { error: 'invalid ticket' }, 400);
      const run = JSON.parse(Buffer.from(data, 'base64url').toString());
      const age = (Date.now() - run.t0) / 1000;
      const initials = String(body.initials || '').toUpperCase(), score = Math.floor(+body.score), level = Math.floor(+body.level);
      if (age < 0 || age > LIMITS.ticketHours * 3600) return reply(req, { error: 'ticket expired' }, 400);
      if (!/^[A-Z0-9]{3}$/.test(initials)) return reply(req, { error: 'initials must be 3 letters or numbers' }, 400);
      if (BLOCKED.has(initials)) return reply(req, { error: 'those initials are not allowed' }, 400);
      if (!SHIPS.includes(body.ship) || !DIFFS.includes(body.diff)) return reply(req, { error: 'bad request' }, 400);
      if (!(level >= run.l0 && level <= run.l0 + Math.floor(age / LIMITS.secondsPerLevel) + 1)) return reply(req, { error: 'score not accepted' }, 400);
      if (!(score > 0 && score <= LIMITS.maxScorePerLevel * level && score - run.s0 <= LIMITS.pointsPerSecond * age + 20000)) return reply(req, { error: 'score not accepted' }, 400);
      if (!(await allow('post', who, LIMITS.submitsPerHour))) return reply(req, { error: 'slow down' }, 429);
      const fresh = await store('hive-tickets').set('used/' + run.id, '1', { onlyIfNew: true });       // each ticket posts once
      if (!fresh.modified) return reply(req, { error: 'already posted' }, 400);

      const entry = { id: run.id, i: initials, s: score, sh: body.ship, lv: level, d: body.diff, c: (context.geo && context.geo.country && context.geo.country.code) || '', t: Date.now() };
      const rank = await update(store('hive-leaderboard'), 'top-' + entry.d, d => {
        const e = [...d.entries, entry].sort((a, b) => b.s - a.s || a.t - b.t).slice(0, MAX_ENTRIES);
        const r = e.findIndex(x => x.id === entry.id) + 1;
        return r ? { value: { entries: e }, result: r } : { result: 0 };
      }, await oldBoard(entry.d));
      return reply(req, { rank, id: entry.id });
    } catch (e) {
      return reply(req, { error: 'server error' }, 500);
    }
  };
}

export default makeHandler(netlifyGetStore);
