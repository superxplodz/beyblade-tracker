// Builds meta-beycrate.json from https://meta.beycrate.com (blade rankings from tournament podiums).
// robots.txt allows crawling ("Allow: /", Content-Signal use=reference). We credit and link the site,
// send a clear User-Agent, wait between requests and keep the old file if anything looks wrong.
import { readFile, writeFile } from 'node:fs/promises';

const BASE = 'https://meta.beycrate.com';
const UA = 'BeyVault/1.0 (+https://beyvault.superxplodz.biz.id; personal Beyblade collection tracker)';
const REGIONS = { wbo: 'WBO (mostly USA & Canada)', de: 'Germany', uk: 'UK' };
const WINDOWS = ['2w', '1m', '3m', '12m', 'all'];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const slug = s => s.toLowerCase().replace(/&amp;/g, '&').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const text = s => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
const num = s => (s == null ? null : Number(String(s).replace(/[^0-9.]/g, '')) || 0);

function url(region, win) {
  const q = new URLSearchParams();
  if (region !== 'wbo') q.set('region', region);
  if (win !== '1m' && win !== 'all') q.set('window', win);
  return `${BASE}${win === 'all' ? '/all-time' : '/'}${q.toString() ? '?' + q : ''}`;
}

async function get(u) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(u, { headers: { 'user-agent': UA, accept: 'text/html' } });
      if (r.ok) return await r.text();
      console.log('HTTP', r.status, u);
    } catch (e) { console.log('fetch failed', u, e.message); }
    await sleep(3000);
  }
  return null;
}

// One ranking page -> { updated, range, tournaments, decks, blades: [...] }
function parse(html, tag = '') {
  html = html.replace(/ data-astro-cid-[a-z0-9]+(="[^"]*")?/g, '');
  const out = { blades: [] };
  out.updated = (html.match(/Updated\s+([0-9]{1,2}\s+[A-Z][a-z]{2,8}(?:\s+\d{4})?)/) || [])[1] || null;
  const body = text(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, ''));
  // Summary line under the period menu: "<range> · 84 tournaments · 244 podium decks" (all-time has no range)
  const sum = body.match(/(?:(\d{1,2} [A-Z][a-z]{2}(?: \d{4})? [–-] \d{1,2} [A-Z][a-z]{2}(?: \d{4})?) · )?([\d,]+) tournaments · ([\d,]+) podium decks/);
  out.range = sum?.[1] || null; out.tournaments = num(sum?.[2]); out.decks = num(sum?.[3]);
  // Since 26 Dec 2026 period pages say "89 tournaments, 11 Dec to 24 Dec" and give no deck total
  if (!sum) {
    const s2 = body.match(/([\d,]+) tournaments, (\d{1,2} [A-Z][a-z]{2}(?: \d{4})?) to (\d{1,2} [A-Z][a-z]{2}(?: \d{4})?)/);
    if (s2) { out.tournaments = num(s2[1]); out.range = `${s2[2]} – ${s2[3]}`; }
  }
  if (process.env.DEBUG) console.log('DEBUG', tag, '\n', body.slice(0, 2500), '\nROW', (html.split('<li data-rank="')[1] || '').slice(0, 3000));
  const rows = html.split('<li data-rank="').slice(1);
  for (const raw of rows) {
    const row = raw.slice(0, raw.indexOf('</details>') + 10);
    const s = (row.match(/data-slug="([^"]+)"/) || [])[1];
    if (!s) continue;
    const name = text((row.match(/class="nt"[^>]*>([\s\S]*?)<\/span>/) || [])[1] || s);
    const hasbro = text((row.match(/class="hb"[^>]*>([\s\S]*?)<\/span>/) || [])[1] || '').replace(/^Hasbro:\s*/, '') || null;
    const shareTxt = text((row.match(/data-num="share-[^"]*"[^>]*>([\s\S]*?)<\/b>/) || [])[1] || '');
    const decks = num(text((row.match(/class="dk"[^>]*>([\s\S]*?)<\/span>\s*<\/span>|class="dk"[^>]*>([^<]*)/) || [])[1] || (row.match(/class="dk"[^>]*>([^<]*)/) || [])[1] || ''));
    const frM = row.match(/class="fr ([a-z]+)"[^>]*>\s*<span>([\d.]+)%/);
    const frN = text((row.match(/class="fr [a-z]+"[^>]*>([\s\S]*?)<\/span>\s*<\/span>/) || [])[1] || '').match(/1st in (\d+) of (\d+)/);
    const rate = Number((raw.match(/data-rate="([\d.]+)"/) || [])[1]);
    const move = (row.match(/class="mv [a-z]+" aria-label="([^"]+)"/) || [])[1] || null;
    const combos = [];
    for (const li of (row.match(/<ul class="builds">([\s\S]*?)<\/ul>/) || ['', ''])[1].split('<li').slice(1)) {
      const bs = [...((li.match(/class="bn"[^>]*>([\s\S]*?)<\/span>/) || [])[1] || '').matchAll(/<b[^>]*>([\s\S]*?)<\/b>/g)].map(m => text(m[1]));
      const of = num((li.match(/class="of"[^>]*>([\d.]+)%/) || [])[1]);
      if (!bs.length) continue;
      const ratchet = bs.length > 1 ? bs[0] : null, bit = bs[bs.length - 1];
      combos.push({ ratchet, bit, of });
    }
    out.blades.push({
      rank: Number(raw.match(/^(\d+)/)?.[1]) || out.blades.length + 1,
      slug: s, name, hasbro,
      share: /%/.test(shareTxt) ? num(shareTxt) : null,
      decks: decks || (/%/.test(shareTxt) ? null : num(shareTxt)),
      first: frM ? Math.round((rate || Number(frM[2])) * 10) / 10 : frN ? Math.round(frN[1] / frN[2] * 1000) / 10 : null,
      firstOf: frN ? [Number(frN[1]), Number(frN[2])] : null,
      firstVsTypical: frM ? frM[1] : null,
      move, combos,
    });
  }
  // No total on the page: work it out from the blades (decks / share), which agree with each other
  if (!out.decks) {
    const k = out.blades.filter(b => b.decks && b.share);
    const share = k.reduce((t, b) => t + b.share, 0);
    if (share) out.decks = Math.round(k.reduce((t, b) => t + b.decks, 0) / share * 100);
  }
  return out;
}

const prev = JSON.parse(await readFile('meta-beycrate.json', 'utf8').catch(() => 'null'));
const data = { source: 'BeyCrate Meta', url: BASE, fetchedAt: new Date().toISOString(), regions: REGIONS, data: {} };
let ok = 0, failed = 0;
for (const region of Object.keys(REGIONS)) {
  data.data[region] = {};
  for (const win of WINDOWS) {
    if (win === 'all' && region !== 'wbo') continue; // all-time is WBO only
    const u = url(region, win);
    const html = await get(u);
    const p = html ? parse(html, region + ' ' + win) : null;
    if (p && p.blades.length >= 5) { data.data[region][win] = p; ok++; console.log(`${region} ${win}: ${p.blades.length} blades, ${p.tournaments} tournaments, ${p.decks} decks, updated ${p.updated}`); }
    else { failed++; console.log(`${region} ${win}: no rows from ${u}`); if (prev?.data?.[region]?.[win]) data.data[region][win] = prev.data[region][win]; }
    await sleep(1500);
  }
}
if (!ok) { console.log('Nothing parsed. Keeping the old file.'); process.exit(0); }
data.updated = data.data.wbo?.['1m']?.updated || null;
await writeFile('meta-beycrate.json', JSON.stringify(data));
console.log(`Wrote meta-beycrate.json: ${ok} pages ok, ${failed} kept or missing.`);
