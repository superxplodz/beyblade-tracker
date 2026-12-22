// QueueX meta: pick rate and win rate per blade, ratchet, bit and combo, from rounds scored at QueueX events.
// Most QueueX rounds come from Indonesian events, so country=ID is the closest thing to local meta.
// Reads the public HTML pages at https://queuex.co/database/meta (robots.txt allows them; /api/ is not used).
// Writes meta-queuex.json. Run weekly by .github/workflows/queuex.yml.
import { writeFileSync } from 'node:fs';

const BASE = 'https://queuex.co/database/meta';
const VIEWS = [['ID', 30], ['ID', 90], ['ID', ''], ['', 30], ['', 90]];
const TABS = ['blade', 'ratchet', 'bit', 'combos'];
const TOP_COMBOS = 120;
const DEBUG = !!process.env.DEBUG;

const num = s => (s == null ? null : +String(s).replace(/[,%\s]/g, '') || 0);
const strip = s => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

async function get(url) {
  for (let i = 0; i < 3; i++) {
    const r = await fetch(url, { headers: { 'user-agent': 'BeyVault/1.0 (+https://beyvault.superxplodz.biz.id; weekly meta snapshot)' } });
    if (r.ok) return r.text();
    console.warn(url, r.status); await new Promise(res => setTimeout(res, 3000 * (i + 1)));
  }
  throw new Error('fetch failed ' + url);
}

function finishes(td) {
  const t = (td.match(/title="([^"]+)"/) || [])[1] || '';
  const o = {}; for (const m of t.matchAll(/(Spin|Over|Burst|Xtreme)\s+(\d+)/g)) o[m[1].toLowerCase()] = +m[2];
  return o;
}

function parse(html, tab) {
  const body = html.slice(html.indexOf('<tbody'), html.indexOf('</tbody>'));
  const rows = [...body.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map(m => m[1]);
  const out = [];
  for (const r of rows) {
    const tds = [...r.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(m => m[1]);
    if (tds.length < 4) continue;
    const href = (tds[0].match(/href="([^"]+)"/) || [])[1] || '';
    const name = strip(tds[0]);
    const pick = num(strip(tds[1]).match(/[\d.]+%/)?.[0]);
    if (tab === 'combos') {
      const id = +(href.match(/combo\/(\d+)/) || [])[1];
      const icons = [...tds[0].matchAll(/icons\/([a-z]+\/[a-z0-9-]+)\.webp/g)].map(m => m[1]);
      const code = strip((tds[0].match(/class="qdb-nb">([\s\S]*?)<\/span>/) || [])[1] || '');
      const w = strip(tds[2]); const rng = w.match(/(\d+)[–-](\d+)%/);
      out.push({ id, name, icons, code, pick, win: num(w.match(/[\d.]+%/)?.[0]), lo: rng ? +rng[1] : null, hi: rng ? +rng[2] : null,
        vsMeta: num(strip(tds[3]).match(/[\d.]+%/)?.[0]), rounds: num(strip(tds[4])), fin: finishes(tds[5] || '') });
    } else {
      const slug = href.replace(/^.*\/database\//, '');
      out.push({ slug, name, pick, win: num(strip(tds[2]).match(/[\d.]+%/)?.[0]), rounds: num(strip(tds[3])), fin: finishes(tds[4] || '') });
    }
  }
  return out;
}

const res = { source: 'QueueX (queuex.co/database/meta)', updated: new Date().toISOString().slice(0, 10), views: {} };
for (const [country, days] of VIEWS) {
  const key = `${country || 'all'}|${days || 'all'}`; const v = { country: country || 'all', days: days || 'all' };
  for (const tab of TABS) {
    const q = new URLSearchParams({ tab, ...(country && { country }), ...(days && { days: String(days) }), ...(tab === 'combos' && { sort: 'picks' }) });
    const html = await get(`${BASE}?${q}`);
    if (!v.rounds) { const m = strip(html).match(/([\d,]+) rounds across ([\d,]+) finished events/); if (m) { v.rounds = num(m[1]); v.events = num(m[2]); } }
    let rows = parse(html, tab);
    if (tab === 'combos') rows = rows.slice(0, TOP_COMBOS);
    v[tab] = rows;
    if (DEBUG) console.log(key, tab, rows.length, JSON.stringify(rows.slice(0, 2)));
    await new Promise(r => setTimeout(r, 1500)); // be gentle
  }
  if (!v.blade?.length) throw new Error('no rows for ' + key + ' (page layout changed?)');
  res.views[key] = v;
  console.log(key, 'events', v.events, 'rounds', v.rounds, 'blades', v.blade.length, 'combos', v.combos.length);
}
writeFileSync('meta-queuex.json', JSON.stringify(res));
