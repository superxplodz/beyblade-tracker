# Bey Vault — Beyblade X collection tracker

Static site at **https://beyvault.superxplodz.biz.id**, served by GitHub Pages from this repo.

| File | What it is |
|---|---|
| `index.html` | The whole app: collection, parts library, products, deck builder, stats. |
| `data.js` | Parts and product catalog. Takara Tomy and Hasbro are tracked separately. |
| `extras.js` | Part photos (BeybladeHub), official ATK/DEF/STA stats, meta ratings, and release/colour variants. |
| `collection.json` | Your collection, written by the site when GitHub sync is on. Not encrypted. |
| `CLAUDE.md` | Project handoff notes. Claude Code reads it at the start of every session. |
| `meta.json` | Live tournament meta from BEYWATCH.GG (30d / 90d / 6mo / all time). Rebuilt every Monday by `.github/workflows/meta.yml` running `scripts/fetch-meta.mjs`. |
| `prices.json` | Snapshot of Indonesian listings (Tokopedia, Shopee, FB buy/sell groups). Refreshed by hand, not by the weekly job. |
| `CNAME` | Custom domain for GitHub Pages. |

## Features
- Separate Takara Tomy and Hasbro catalogs (different moulds), switch at the top.
- Track quantity per part: blades, ratchets, bits, and CX lock chips / main / metal / over / assist blades.
- “I bought this” on a set adds all its parts. Random boosters ask which bey you pulled.
- Colour variants: every release of a part is tracked separately (e.g. Wyvern Hover from UX-21 vs UX-00).
- Parts split by type like BEYWATCH: blades, lock chips, main, metal, over and assist blades, ratchets, bits.
- Meta tab: top combos, best parts per type and YouTube creator picks, for 30 days, 90 days, 6 months or all time.
- Sets shown as boxes with the official Takara Tomy release photo, a bought counter (+/−) and a ★ shopping list.
- Deck builder: best legal 3on3 meta deck from your parts, best overall deck with a shopping list, and “Use” on any combo.
- Wishlist, per-part notes, purchase log with undo.
- 3on3 deck builder that flags repeated parts and shows bey weight.
- Custom parts for anything missing from the catalog.
- Export / import JSON backup.

## Sync between devices
Settings → Connect GitHub with a fine-grained token: Only select repositories → `beyblade-tracker`,
Permissions → Contents: Read and write. Edits are then saved to `collection.json`.
Without a token, edits stay in that browser.

## Adding new releases
Add a line to `TT_PRODUCTS` or `H_PRODUCTS` in `data.js`. Notation is documented at the top of the file.

## Sign-in
None. Sign-in was removed. If the repo is public, anyone can read `collection.json`.
