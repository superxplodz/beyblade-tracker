// One-off probe (2): find the data structures. Not used by the site.
const UA = 'BeyVault/1.0 (+https://beyvault.superxplodz.biz.id; personal collection tracker)';
const clean = s => s.replace(/ data-astro-cid-[a-z0-9]+/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '<svg/>');
for (const u of ['https://meta.beycrate.com/', 'https://meta.beycrate.com/blade/shark-scale', 'https://meta.beycrate.com/combo-finder']) {
  const t = await (await fetch(u, { headers: { 'user-agent': UA } })).text();
  console.log('\n#####', u);
  const inl = [...t.matchAll(/<script(?![^>]*src)([^>]*)>([\s\S]*?)<\/script>/g)];
  inl.forEach((m, i) => { const s = m[2].trim(); console.log(`-- script ${i} attrs=[${m[1].trim()}] len=${s.length} head=`, s.slice(0, 300).replace(/\s+/g, ' ')); if (s.length > 5000) console.log('   tail=', s.slice(-400).replace(/\s+/g, ' ')); });
  const props = [...t.matchAll(/<astro-island[^>]*props="([^"]{0,600})/g)].map(m => m[1]); console.log('islands', props.length, props.slice(0, 3));
  const b = clean(t.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, ''));
  const idx = [...b.matchAll(/href="\/blade\/[a-z0-9-]+"/g)].map(m => m.index);
  console.log('blade links', idx.length);
  for (const i of idx.slice(2, 5)) console.log('>>>', b.slice(i - 700, i + 1300));
  const tr = b.search(/<tr|<li class="(row|combo)/); if (tr > 0) console.log('ROW>>>', b.slice(tr, tr + 2500));
  await new Promise(r => setTimeout(r, 1500));
}
