// One-off: print page structure so the parser can be written. Not used by the site.
const UA = 'BeyVault/1.0 (+https://beyvault.superxplodz.biz.id; personal collection tracker)';
const urls = ['https://meta.beycrate.com/robots.txt', 'https://meta.beycrate.com/', 'https://meta.beycrate.com/?window=3m', 'https://meta.beycrate.com/blade/shark-scale', 'https://meta.beycrate.com/combo-finder?blade=shark-scale'];
for (const u of urls) {
  const r = await fetch(u, { headers: { 'user-agent': UA } }); const t = await r.text();
  console.log('\n=====', u, r.status, t.length, r.headers.get('content-type'));
  if (u.endsWith('robots.txt')) { console.log(t.slice(0, 1500)); continue; }
  console.log('NEXT_DATA', t.includes('__NEXT_DATA__'), 'nuxt', t.includes('__NUXT'), 'json-ld', t.includes('application/ld+json'), 'astro', t.includes('astro'), 'svelte', t.includes('svelte'));
  const scripts = [...t.matchAll(/<script[^>]*src="([^"]+)"/g)].map(m => m[1]).slice(0, 10); console.log('scripts', scripts);
  const body = t.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
  const i = body.search(/Wizard Rod|Shark Scale/); console.log('--- around first blade name ---');
  console.log(body.slice(Math.max(0, i - 2500), i + 4500));
  const inl = [...t.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]).filter(s => s.length > 200);
  console.log('--- inline scripts', inl.length, inl.map(s => s.length));
  inl.slice(0, 3).forEach(s => console.log(s.slice(0, 1500)));
  await new Promise(r => setTimeout(r, 1500));
}
