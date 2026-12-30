# Bey Vault: handoff for Claude Code

Read this first. It is the compacted history of the project so a new session can continue without the old chat.

## Owner and goal
- Owner: Nicholas (GitHub `superxplodz`), Cimahi, Indonesia. Collects and plays competitive Beyblade X (3on3 locals).
- Site: https://beyvault.superxplodz.biz.id (GitHub Pages from `main`, custom domain via `CNAME`).
- Purpose: track every part he owns (per colour/release), log purchases and spend, build meta decks, and find good Indonesian prices.

## How he wants replies
- Telegram-style, ADHD/dyslexia friendly: lead with the action/decision, short 1-2 sentence blocks, bullets for 3+ items, bold only for asks, numbers, dates, risks.
- Sentences under 15 words. No em dashes, no filler. End with the next action or one question.
- Always cross-check facts (contents, colours, release dates) on 2+ retailer sites and say when sources disagree.

## Files
| File | What it is |
|---|---|
| `index.html` | The whole app (~130 KB, vanilla JS, no build step). |
| `data.js` | Catalog: `TT_PRODUCTS` / `H_PRODUCTS`, accessories, H-only blades. Notation documented at top. |
| `extras.js` | Part photos, stats, battle types (`TYPE_FILL`), release dates (`C.releases`), creator picks, colourways (`BEY_COLOR`). |
| `collection.json` | His collection. Written by the app via GitHub sync. **Never edit or overwrite it from code changes.** |
| `meta.json` | BEYWATCH.GG meta, rebuilt Mondays by `.github/workflows/meta.yml` → `scripts/fetch-meta.mjs`. |
| `meta-beycrate.json` | BeyCrate Meta podium rankings, rebuilt Saturdays by `.github/workflows/beycrate.yml` → `scripts/fetch-beycrate.mjs`. Regions wbo/de/uk, windows 2w/1m/3m/12m, all-time WBO only. Top 20 blades per page (all-time 126) with share, decks, % 1st, move, top 5 combos. |
| `prices.json` | Indonesian price snapshot: Tokopedia, Shopee, 3 FB buy/sell groups. Refreshed weekly by the "Bey Vault weekly price scan" scheduled task (Sundays, commits locally, owner pushes). |
| `sw.js`, `manifest.webmanifest`, `icon.svg` | Offline mode / installable app. Network first for app files and data, cache first for photos. |

## Features added 2026-11-30 (index.html)
- Purchases: full editor (draft + diff save + undo), seller/platform/shipping, filters, spend per month, missing-price list.
- Sales: `S.sales` (Sell or trade from a copy or a purchase). Tournament log UI removed 2026-12-03 on request; `S.results` data is kept in collection.json but unused. Spares and price alerts (`S.target`) on Home.
- Meta: matchup helper (type triangle + spin + strength, no head-to-head data exists), creator picks parse CX names.
- Deck sharing: `#deck=<base64url JSON>` links, text, 1080px PNG.
- Filters: "More filters" on Parts and Sets, saved in localStorage.
- No Node/Python on this PC: test by serving with a PowerShell HttpListener and the built-in browser. The built-in browser cannot register service workers.

## Meta sources (added 2026-12-03)
- **Unified since 2026-12-03 evening:** no source or region switches. `ui.metaSrc` is fixed `mix`, `ui.bcRegion` fixed `all`. `bcBlend()` merges the WBO, Germany and UK BeyCrate pages (decks added, share and 1st weighted by decks). `mixW()` then averages that with BEYWATCH. The bw/bc code paths stay for debugging only.
- `srcWindow(win)` feeds `metaFor()`. `bcAsW()` turns BeyCrate into the BEYWATCH window shape. `mixW()` averages share and 1st rate, takes max counts (both lean on WBO, never add).
- Window map: 14d→2w, 30d→1m, 90d→3m, all→all (non-WBO falls back to 12m). The 6mo window was removed from the UI on 2026-12-11: BEYWATCH `range=6mo` returns all-time data (6mo and all had equal event counts in every meta.json since Nov). The scraper still fetches it; ignore it.
- 14 days (added 2026-12-11) is the default window (localStorage `beyvault-win2`). BEYWATCH has no 14d range (only 30d/90d/6mo/1yr/all), so 14d is BeyCrate only. `effSrc()` makes labels say "podium decks" / "BeyCrate" then.
- Combo type chips (All, Attack, Balance, Defense, Stamina, with counts) on Meta Top combos and Decks combo lists: `typeChips()`, `byType()`, `ui.comboType`.
- BeyCrate combo names use bit codes (1-60H, not 1-60 Hexa) via the catalog.
- meta.yml now pulls and rebases before push (it raced the BeyCrate workflow on 2026-12-11). Both workflows use checkout@v5, setup-node@v5, Node 22.
- App sync (`pushSync`): retries the PUT up to 2 times on 409/422 with a fresh sha, then retries the whole sync 3 times (20s, 40s, 60s). 401/403 shows "token rejected or expired". `__bv.save` exists in `?debug` for tests.
- BeyCrate tiers are ours, from podium share: X 40%+, S 20%+, A 10%+, B 5%+, under 12 decks untiered.
- Part dialog has a "BeyCrate podiums" block for blades.
- Site-wide: everything reads `metaFor()` (tiers, Parts sort/filters, Best deck, deck builder, matchup, gems, part dialog). Counts say "podium decks" in BeyCrate mode (`CUT()`, `CUTS_LONG()`). Loading checks use `metaReady()`, not `META`. Home has "Rising this week" (`moversHtml()`) from BeyCrate's week-on-week move, hidden in BEYWATCH-only mode.
- Added 2026-12-03 (Home): "Best next buy" (`nextBuys()`: gain in best owned 3-combo deck strength per rupiah, singles and 2-part bundles from the top 40 meta combos), "Meta alerts" (`alertsHtml()`: owned blades whose 30d tier is below their 90d A+ tier, BeyCrate drops of 3+, heating blades you lack that have a price), "Rising now" (`moversHtml()` with `bcHeat()`: BeyCrate 2w share minus 1m share, +3 pts and 5%+). Parts list rows get a "Heating up" tag.
- `buyPrice(pid)`: cheapest of the loose part and any non-random set containing it.
- "My locals" source was built and then removed on request (he won't log events). `r.seen` is kept on old results but unused. Indonesian locals publish winners, not combos, and Instagram needs a login, so there is no local data source.
- Other meta sources checked 2026-12-03: the WBO-thread analysis sheet (Ryan Woodman) is CC BY-NC-ND, so no derivative use. albertocabasvidani combo-finder is opinion-weighted. BEYWATCH and BeyCrate both come from the WBO Winners Thread, so adding more WBO-derived sites adds no new data.
- Price scan priority: Settings or Home → "Scan list", or open `/#scanlist`. `scanList()` = next buys, heating blades, top meta parts you lack, wishlist. **The weekly price scan must open https://beyvault.superxplodz.biz.id/#scanlist first and scan that list before anything else.**
- BeyCrate HTML: rows are `<li data-rank data-rate>` → `details.row[data-slug]`; Astro adds `data-astro-cid-*` attributes, stripped before parsing. Under 12 decks shows "1st in X of Y". Debug: dispatch the workflow with `debug=true`.
- Version 2.0 remolds (added 2026-12-10): `Knight Shield 2.0` and `Wizard Arrow 2.0` come from BX-53 All-in-One Set, `Dran Sword 2.0` from a BX-00 B4 store limited booster (BeyWarehouse, BeysAndBricks, Mall of Toys agree). Separate parts, weights unknown. BeyCrate slugs `*-2` map via `SLUG_ALIAS`. Still unmatched: Hasbro-only collabs and blades. Check with `?debug` and `__bv.resolve(slug)`.
- BeyCrate combos carry no 1st rate (`pct[1] = null`); BeyCrate only publishes % 1st per blade.

## Declutter (2026-12-10)
- Background rings removed (`body::before` is a soft glow only), hero rings hidden.
- `main.container` gets top padding. Bigger section gaps and list rows (12px 14px).
- Parts and Sets layout: search + Filters button (`findBar()`, badge = active count incl. Show/Type). Chips. Filter sheet (`filterSheet()`, `ui.pfOpen`/`ui.sfOpen`, Clear all + Done). Then `listhead`: count, "clear N filters" link, compact Sort (`sortPick()`). "Add a custom part" sits under the Parts list. Old `toolbar`/`toolSelect`/`filterPanel` are gone.
- Decks: empty slots hide the thumbnail row. Auto-fill buttons are 2 shortcut cards, then name + Save, then Only-owned toggle with Clear/Share. Slot fields are label-left grids.
- Home: hero holds counts (Unique parts tile opens owned Parts), money tiles 2-up, and a Completion bar (`details.complete`). Shortcut grid: Log a set, Loose parts, deals/spares/scan list (4 across on desktop). "Your collection" section removed. Purchases shows 3.
- Meta: source stamp moved to a note at the bottom. Top combos page 20 at a time (`ui.comboLimit`, `data-more="combos"`).
- Settings order: Theme, Sync, Colour copies, Backup, Meta and prices, Phone app, Reset.
- Footer credits collapse into a "Data sources and credits" details.
- Set price line hides "from" when it equals the market price. Meta watch text no longer repeats "Dropping".

## Sorting (2026-12-11)
- Sort menus support group headings: rows `['#', 'Label']` become `<optgroup>` (`sortOpts()`, `sortPick(group, opts, val)`). Sort state lives in `ui.pf/sf/cf/bf.sort`, saved as localStorage `beyvault-<group>`.
- Parts (`PART_SORTS`): Meta (rank, heating, cuts, 1st rate, value), Release (newest, oldest = when the part first came out), Name (A–Z, Z–A, kind), Price, My collection (most, fewest, recently bought via `lastBought()`), Specs. Missing values always sort last (`nullLast`).
- Sets (`SET_SORTS`): catalogue, newest, oldest, A–Z / Z–A (ignores "Starter"/"Booster" prefixes), price, most owned, most new parts, most meta, recently bought.
- Meta and Decks combo lists: `COMBO_SORTS` via `sortCombos()` (rank, cuts, 1st rate, type, A–Z, Z–A). The 1st-rate option hides when the window has no combo 1st rates (14d BeyCrate).
- Purchases (All purchases view): `BUY_SORTS` newest, oldest, price, A–Z. Home's latest 3 are sorted by date.
- Release dates: `C.releases` in extras.js now holds every numbered TT code plus matched -00 limiteds (by product id), and sets `p.released`. Sources: beycommunity.com list (BX-01 to UX-04 checked against beybxdb.com), toy-people + Mall of Toys for BX-52 (10 Oct 2026). 35 limited -00 items and BX-57 are undated and sort last. Hasbro has no dates.

## Lot logging by release (2026-12-11)
- Loose parts dialog has two modes (`ui.lot.mode`): "Search a part" and "Pick from a set" (`lotSetHtml()`, `setPartsRows()`): every pull of a set with its parts, "Add all" per pull or for the extras.
- Part search "+ Add" opens every release of that part (`releaseRows()`, `ui.relOpen`) so you add the exact copy. Same in the Edit purchase dialog.
- `partThumb(pid, colour)` shows the part's own photo (bit, ratchet, blade) with a colour dot. Used in lot rows, edit rows, copy picker.
- Copy picker has a palette (`paletteRow()`) that sets the release colour in `S.vcolor` (handler `data-setvcol`).
- Random-booster colours describe the whole bey. On ratchets and bits they read "<colour> pull" (`pullOnly()`) until he sets the part's real colour. Per-part colours for standard releases are not in the catalogue (no source lists bit/ratchet colours per set).
- Catalogue audit 2026-12-11: all 248 TT beys match their names (blade, ratchet, bit). CX-20 fixed: Hells Scythe is Version 2.0 (new part `Hells Scythe 2.0`, BeyCrate slug `hells-scythe-2`), Wizard Rod is Metal coat blue (`EX_COLOR` in extras.js). Mall of Toys and BeysAndBricks agree; toy-people names the blades only.

## Photos, colours, prices (2026-12-17)
- **img.beybladehub.app now refuses photos sent with a Referer.** index.html has `<meta name="referrer" content="no-referrer">`. Without it every photo breaks.
- New photos: 2.0 blades (`DrSw2`, `WzAr2`, `KnSh2`; Hells Scythe 2.0 reuses `HlSc`), product photos for ~40 sets in `PROD_IMG`, and one photo per random-booster pull in `PULL_IMG` (extras.js). BeybladeHub product pages: `beybladehub.app/parts/combos/<CODE>` list `combos/<CODE>/variants/0N` or `combos/<CODE>-v0N` with names and colour notes (Chinese). Crawl them from the built-in browser; the shell can't reach beybladehub.
- Pull images are matched by bey name. BeybladeHub numbers BX-31 03/04 the other way round. UX-12 and UX-18 have an extra angled shot at -v01, so pulls start at -v02.
- Colour check against those photos: changed BX-27 01 Gold / cyan, BX-50 05 Gold, UX-16 01 Teal / green and 02 Black / silver, CX-05 01 Red / pink and 04 Silver / orange, CX-08 04 Blue / purple, CX-19 03 Grey / red. UX-18 03-06 now Purple?, Red?, Blue?, White / pink? (photo order only). BX-55 02-06 filled with `?` from BeybladeHub (unreleased).
- CX-06 03 is Fox Brush J2-60U (was 2-70; BeybladeHub and a retailer listing agree).
- Still no photo: EVA lock chips, Evangelion storage box, Xtreme Stadium Red, most -00 limiteds (they show the blade photo).
- Prices 17 Dec: Tokopedia scan list (41 part rows, 13 set rows) + 1 FB row. FB group search finds few prices (most are in photos).

## Real part colours (2026-12-21)
- `colors.js` (`window.PART_COLORS`, loaded before extras.js, cached by sw.js) holds the real colour of each part per release: key `<code or -00 product id>#<bey index>|<part id>`, value main colour first ("Blue / orange / black").
- Source: Fabel'd Beyblades "Beyblade X Available Colors" Google Sheet (https://docs.google.com/spreadsheets/d/1WThlEwh0r5HhnjixXQ7TmN_4BRToVweYaiiFVT1UaKY/). Colour names only; its images are not ours to reuse. Credited in the footer.
- Rebuild: export the sheet as text, `python3 scripts/colors/parse.py <export>` (writes sheet.json in cwd), then `node scripts/colors/build.js` (writes colors.js, plus lim.txt / miss2.txt reports in cwd).
- build.js fixes known sheet typos (`FIXREL`: Shark Edge CX-14 → BX-14, Quake UX-31 → BX-31, Rush BX-34-5 → BX-35-4, Trans Point BX-37 → BX-38, Samurai Saber BX-17-3 → CX-17-3). When the sheet's pull number holds a different bey than ours (BX-31 03/04, BX-50 05/06, UX-12 ratchets/bits), the colour moves to the only pull of ours that has that part.
- -00 limiteds: one sheet release is picked for the bey's blade/lock (word overlap with our product name, colour must match "Metal Coat: X" / "X Ver."), then reused for its ratchet and bit.
- extras.js: `PART_COLORS` beats `pullColor()`; such variants get `partColor: true`, so `pullOnly()` no longer says "<colour> pull". `BEY_COLOR` is now only a fallback (BX-55, most -00 items, Hasbro gaps).
- Coverage 21 Dec: 1184 of 1421 bey parts. Missing: BX-55 (out 26 Dec), most -00 limiteds, a few Hasbro multi-packs (G1844, G4706, G1898), collab blades.
- Swatch map gained lavender, pearl, tan, mint, metal, steel.
- Loose parts and accessories (variant bey `x`) use keys `<code or -00 id>#x|<part id>`. Launchers get "<body colours>, <c> winder" from the sheet's launcher + winder rows; two options are joined with "or". Mapping table `ACC` in build.js. `EX_COLOR` still wins for CX-20 Wizard Rod.
- Coverage after accessories: 175 of 1639 copies without a colour (mostly Hasbro ripcord launchers the sheet doesn't list, BX-55, some -00 limiteds).
- Photos 21 Dec: all 481 photo URLs load. Fixed Force metal blade (`metal-Fc-v2`) and EVA chips (BeybladeHub files: EVA-01 = `chip-Ev-02`, EVA-00 = `chip-Ev-01`, EVA-02 = `chip-Eva02`, per alt text). `LIM_IMG` in extras.js gives 69 -00 releases their own BeybladeHub product photo (G1 prizes, Gunmetal Valkyrie Volt, metal coats, gold prize sets). Still blade-photo only: Mammoth Tusk, Croc Crunch, Orochi Cluster (BeybladeHub has no product photo).

## Collection vs Parts, set progress, launchers (2026-12-21)
- Tried and undone the same day at his request (too cluttered): view-only Parts and a "My parts" list in Collection. Parts rows and the part dialog keep their steppers.
- Set progress and the "Your parts" set filter count only that set's own copies (`setSlots(p)`: `${pid}@${prod.id}#i` / `#x`), so the same part bought elsewhere does not make a set look partly owned.
- `STARTER_LAUNCHER` in data.js: 10 starters ship with a non-default launcher (BX-23, UX-11, UX-20 String; BX-34 and Cobalt Dragoon black String L; UX-17, BX-52 Winder L; UX-09 and Xeno Xcalibur Hold Launcher; Glory Valkyrie metal blue String). UX-19 is Long Winder. New part `Hold Launcher`. `migrate()` moves old `#x` copies to the part of the same kind the set now lists (in memory; saved on next change).
- Photos: `XIMG` (extras.js) gives the launcher, grip or stadium inside a set its own BeybladeHub photo; accessory boxes use `accessories/<code>`. UX-18 pulls fixed by BeybladeHub alt text (v06 Pegasus Brush, v07 Sol Brave, v04 Dran Dagger, v05 Weiss Tiger). All other random boosters checked against alt text and match.
- Footer "Sources and credits" is a list by topic.
- Script tags carry `?v=<date><letter>` (index.html). Bump it whenever data.js, colors.js or extras.js change, or browsers keep the old file for up to 10 minutes.

## Simpler Parts and Collection (2026-12-21 afternoon)
- Parts rows (`partRow`, class `prow`): one-line name, then battle type, tier, left spin, Heating up, Deal and a ★ if wishlisted. Right side: green `×N` (`button.ownq`, opens the part dialog) and one round `+` (`.addbtn`, `data-inc`). Removing a copy happens in the dialog. Weight, price and podium count live in the dialog only. `useLine()` removed.
- Wishlist star moved into the part dialog (`.wishbtn`, updates itself on click).
- Collection hero (`.hero-c`): 3 count boxes (`.hstat`; `.stat` is taken by the deck stat bars), then a `details.moneyrow` "Spent · Worth" that opens the money tiles, then Completion.
- Shortcuts are one swipeable row (`.shortcuts.swipe`). Log a set and Loose parts moved to a floating + (`fabHtml()`, `ui.fabOpen`, `data-logset` / `data-loglot`).
- 2026-12-23: he couldn't find it. The button is now a labelled "+ Add purchase" pill on every tab (`renderFab()` into `#fabRoot`, called from `render()`), bottom-left so it never covers the Parts row + buttons. Purchases section also has Log a set / Loose parts buttons again.
- `foldSections()` turns every Collection section head into a tap-to-open `details.fold`. Open state per section title in localStorage `beyvault-fold` (`ui.fold`). All start closed.

## Parts and Sets polish (2026-12-21 evening)
- Parts: "✓ Owned" chip first in the chip row (`data-ownonly`, toggles `ui.pf.show` owned/all). List/grid toggle next to Sort (`viewToggle()`, `ui.pview`, localStorage `beyvault-pview`); grid uses `partCard()` (`.pgrid`, 2 across on phones, 4 on desktop).
- Swipe a Parts row left (touch, owned rows only, `data-swipe`) past 70px to remove one copy via `removeOne()` (same rule as the − button: unspecified copy first, else open the dialog to pick a colour; returns true only if it removed).
- Parts and Sets search bars are sticky under the header (`top: var(--hdr-h)`, set by `setHdr()` in `render()`).
- Set cards: contents fold into one line (`details.contents`, e.g. "6 pulls + 1 extra"); progress reads "X of Y parts owned".
- Phones (<560px): chips 42px, sort 42px, seg buttons 40px, Filters 46px tall.
- Auto theme is dark on phones: the light palette only applies with `prefers-color-scheme: light` and width ≥ 700px. Settings explains this under Theme.

## Phone layout (2026-12-17)
- `@media (max-width: 480px)` block after `.combo:first-child`: smaller list rows, thumbs 44px, steppers 30px, star 26px, section heads 1.08rem, combo thumbs 30px overlapped, hero title 1.3rem.
- Home "Best deck you own" (button "Decks"): thumbs overlap (`.bdthumbs`), source line sits under the name.

## UI cleanup (2026-12-03 evening)
- Parts: search, category chips, then a toolbar of 3 selects (Show, Type, Sort) stored in `ui.pf.show/type/sort` (localStorage `beyvault-pf`), then a "Filters" panel. `toolSelect()` builds toolbar selects; toolbar changes don't pop the panel open; "Clear filters" keeps show/type/sort.
- `PART_SORTS` (16): meta, heat, cuts, first (10+ cuts only), value (cuts per Rp), price lo/hi, A–Z, kind+name, newest (latest set position via `partNewness`), weight heavy/light, atk/def/sta stats, most owned.
- `PART_FILTERS` adds Trend (heating up / used in tournaments). Spin and weight filters only show for All or Blades (`BLADE_ONLY`).
- Sets: same toolbar (Show: all/bought/want, Sort). `SET_SORTS` adds price high-low, "most new parts for you", "most meta parts". 2-column cards under 560px.
- Home hero: 3 count tiles in one row, money tiles full width on mobile (`.hero-tiles`). Item and combo names wrap to 2 lines; combo codes use non-breaking hyphens (`nb()`).
- Removed dead code: `seal`, `pendingEnc`, `ACC_CATS`, `SRC`. Old `ui.partsShow/partsType` chip handlers remain but are unused.

## Catalog notation (data.js)
- Bey strings: `"Blade|ratchet|bit"`, `"Blade||bit"` (ratchet-integrated), `"@Lock/Main/Assist|r|b"`, `"@Lock/Metal/Over+Assist|r|b"`.
- Extras: `'lock:X','main:X','metal:X','over:X','assist:X','blade:X','ratchet:1-70','bit:K','acc:Name'`.
- Flags: `{ random, partial, limited, collab }`. Products with only `acc:` extras become accessories.
- Part ids: `${brand}:${kind}:${slug}`, kinds blade, rblade, ratchet, bit, rbit, lock, main, metal, over, assist, launcher, stadium, gear.
- Variant (copy) ids: `${partId}@${productId}#${beyIndex|x}`. User colour copies: `${partId}@c#${slug}` stored in `S.cvars`.

## Colour / variant system (latest work)
- `BEY_COLOR` in extras.js: key `brand|CODE#index` (index 0 = pull 01). Value is a colour name; trailing `?` = sources disagree, shown as an "unconfirmed" tag.
- Every random booster pull is its own selectable variant with a colour swatch. Pull 01 of a multi-pull booster gets a Prize tag.
- Sources used, in order of trust: BeysAndBricks per-pull "Primary Color", Otakumart booster lists, Mall of Toys, BeyWarehouse, eBay.
- User can still add an own colour copy ("Colour not listed?") or override a catalogue colour (`S.vcolor`).

## Conventions
- Brands are separate catalogs: Takara Tomy (`tt`) and Hasbro (`hb`). Never merge them.
- Prices in IDR. `parsePrice` understands 300k / 300rb / 1,2jt.
- Sign-in was removed on 2026-11-19 at his request. The one-time unlock for old encrypted data was deleted on 2026-12-10. Boot now clears the old `beyvault-enc-v1` / `beyvault-key-v1` localStorage keys. Do not re-add a password unless asked.
- Privacy: the GitHub token lives only in localStorage (`beyvault-gh`), never in the repo. `prices.json` keeps seller city only, never personal names.
- Before pushing, load the page headless (Playwright) and check for page errors and a clean mobile layout at 400px.
- Commit as `superxplodz <superxplodz@users.noreply.github.com>`. Pull/rebase first: the app pushes "Update collection" commits often.

## Open tasks (as of 2026-11-29)
1. Done 2026-11-29: BX-14 04 Green, BX-14 06 "Copper red?" (BeysAndBricks Red, Fandom brown), BX-36 01 Teal (Fandom + product photo only), UX-05 01 Purple, UX-12 01 Pink / purple, CX-17 01 Blue / purple. Still to do: BX-55 02-06 releases 2026-12-26, fill after release.
   - Network: this session uses the `beyblade-tracker` cloud environment, which allows beysandbricks.com, otakumart.co.nz, malloftoys.com, beyblade.fandom.com, wafuu.com, japan-figure.com, hlj.com. eBay blocks bots.
   - Fast lookups: BeysAndBricks `xmlsitemap.php?type=products` lists every per-pull page ("Primary Color" field). Fandom API `api.php?action=parse&prop=wikitext&page=<Bey name>` lists release colours. Shopify stores serve `/products/<handle>.json`.
2. Done 2026-11-29: BX-24 02 Yellow, BX-31 01 Red, BX-39 02 Yellow / 03 Green (were swapped), CX-08 01 Red / orange, CX-19 01 Gold / green, 02 Red / blue, 03 Black / red. Only `?` left: BX-14 06 "Copper red?".
   - Known retailer errors: BeysAndBricks CX-19 03 page shows the 01 photo and says Yellow. Otakumart lists unnumbered select pulls in a different order than the codes.
3. Done 2026-11-29 (code side): new "Move to release" action. Custom colour copies show a best-match button plus a release picker, in the part dialog and in Settings → Your colour copies ("Move all" when 2+). `moveCopy()` in index.html moves owned counts, purchase parts and deck refs, then drops the cvar. He confirmed; he still has to tap "Move to CX-05 02" for his Turquoise Reaper himself (collection.json stays untouched by code). CX-05 02 relabelled "Turquoise / green?" (BeysAndBricks Green, Fandom grey/blue, photo turquoise).
4. Done 2026-11-29: limited releases were already variants of the base part (same part id). Fixed a bug where every BX-00 product showed "Upper Form". `pullColor()` in extras.js now keys -00 products by product id (`'tt:p:<slug>#i'`) and reads "Metal Coat: X" / "X Ver." from the name.
5. Done 2026-11-29: Metal Taper (MT) set to Balance (Fandom bit infobox; official TT page and Mall of Toys call PhoenixForce WHM-65MT Balance). Weight left null: only Fandom gives 3.3 g.
6. Shopee price scan paused at a CAPTCHA. Never solve CAPTCHAs; ask him to clear it in the browser. FB groups scanned: Beyblade Indonesia Marketplace, Beyblade X Indonesia Community, FJBBI. Read-only, never post or message.

## Meta, MSRP, prices (2026-12-22)
- **QueueX** (queuex.co, the Indonesian tournament app) is the local meta source. `scripts/fetch-queuex.mjs` + `.github/workflows/queuex.yml` (Tuesdays 05:17 UTC) write `meta-queuex.json`: views `ID|30`, `ID|90`, `ID|all`, `all|30`, `all|90`, each with blade, ratchet, bit, combos (pick, win, rounds). robots.txt allows the pages, not `/api/`.
- Meta tab has an "Indonesia" view (`qxBody()`, tabs combos/blade/ratchet/bit, Indonesia/All QueueX toggle). Part dialog has `qxBlock(p)`. `qxResolve()` maps slugs (`QX_ALIAS`: diskball → discball).
- Dispatch workflows with REST: `gh api -X POST repos/superxplodz/beyblade-tracker/actions/workflows/queuex.yml/dispatches -f ref=main` (`gh workflow run` fails, GraphQL is blocked).
- BeyTrackr (beytrackr.com) checked and rejected: meta from 37 community decks only, data in Firestore.
- `C.msrp` (extras.js): official Takara Tomy price in yen, tax included, for 147 products (source: Takara Tomy lineup pages). `C.msrpRate = 110` IDR per yen (Wise, Revolut, Pluang showed 110-112). Set cards show "Official price ¥X · about RpY". BeybladeHub launch prices are older and lower; official wins.
- New 23 Dec limiteds: Cyclops Eye 7-55FB Metal Coat Green (new blade `Cyclops Eye`), Meteor Dragoon 3-70J Metal Coat Orange, String Launcher White×Gold.
- Creator picks: 3 BeyBase picks (5 Dec) added, 23 total.
- Prices 22 Dec: Tokopedia, 44 keys (36 sets, 8+ parts). Rows filtered: no Hasbro/KW/bundles, one set code per listing, outliers outside 0.4x-2.5x median dropped, max 4 per key. Shell can't reach Tokopedia; scan runs in the built-in browser with hidden iframes, then results are copied over.
- Colour sheet re-checked 22 Dec: still no BX-55, UX-22 or Cyclops Eye. 167 copies still have no colour.
- Takara Tomy set photos load slowly (5-10 s). They are not broken.
- UI 22 Dec: folded Collection sections show a one-line preview (`.foldprev`: item count + first 2 names, hidden when open). Decks: empty slots collapse into one "+ Add a bey" card (`.slot-add`, `data-slotopen`, `ui.slotOpen`, reset by Clear). Meta Top combos: Show and Type chips moved into a Filters sheet (`ui.mfOpen`, `data-ftoggle="mf"`, `data-mfclear`), listhead `.mhead`. Set box art shows a shimmer until the photo loads (`img.ld` via onload, `.box-art::before`).
- **23 Dec: a merge (creator picks from another session) dropped a comma in extras.js.** The whole file failed, so photos, MSRP, releases and picks were gone on the live site for about 10 hours. Fixed. New `.github/workflows/check.yml` runs `node --check` on all JS, the inline app script and every JSON file on each push, and checks extras.js finishes loading. A red run means the site is broken.
- 23 Dec audit: no page errors or phone overflow on any tab, meta view, dialog or settings. Weights added from BeybladeHub `/parts/blades` (matches ours within 0.3 g on 49 of 56 blades): Dran Sword 2.0 37.42 g, Orochi Cluster 36.62 g. Still no weight anywhere: Luster Dragoon, Sieg Superion, Horus Shatter, Cyclops Eye, Wizard Arrow 2.0, Knight Shield 2.0, Hells Scythe 2.0, and bits/ratchets Low Cyclone, Low Point, Metal Orb, 8-80, 5-50 (BeybladeHub bit page lists no weights; Fandom only has M-65 10.6 g and Metal Taper 3.3 g, single source). Dropped 3 Hasbro listings from Takara Tomy price keys (Phoenix Wing, Elevate, Kick). beybxdb.com stopped updating Feb 2025.

## Update 2026-12-30
- Prices: Tokopedia scan of the scan list and every numbered TT set, run in the built-in browser with hidden iframes (4 workers, about 8 s per search). Keys with no clean match keep their old rows. CX-11 and UX-18 left alone (only outliers found).
- Tokopedia traps: **Bikyu Toys lists 50% deposits ("Surat PO") as the price**, so read the description for the total. Hurricane Hobby prices (titles with ~) look like the cheapest variant, not the full set.
- Shopee and Facebook scanned later the same day once Claude in Chrome connected. Shopee shows a CAPTCHA after about 32 searches in a row, so keep runs near 25 and do the scan list first. The leftovers ran fine later at 8-9 s per search. Shopee searches for winder L and launcher grip return only knockoffs, and Bikyu Toys (Surabaya) lists the same deposit prices for BX-55 and UX-22 there. Shopee prices from Hurricane Hobby (Denpasar, titles with ~) are the cheapest variant too.
- BX-55 colours confirmed after release (BeybladeHub photos + retailers). 03 Leon Fang "Gold / black?" rests on the photo only. The Fabel'd sheet still has no BX-55, UX-22 or Horus Shatter.
- Added UX-00 Clock Mirage 4-55S Metal Coat: Black (CoroCoro Sept 2026 mail-order, 2,600 yen including shipping). Undated.
- No 2027 Takara Tomy release is official yet. WBO thread mentions UX-23 (Jan) and CX-21 (Feb): single source, not added. BEYWATCH lists Hasbro G4711 Tread Hedgehog NJ 4-55LF (1 Dec): single source, not added.
- The weekly task now finds git by itself in the newest GitHubDesktop\app-* folder.
- **BeyCrate dropped its deck total on 26 Dec** (summary line is now "89 tournaments, 11 Dec to 24 Dec"). Blended shares showed as 3600% and nearly every blade became tier X. `fetch-beycrate.mjs` reads the new line and derives decks from each blade's decks / share; `fillBcTotals()` in index.html does the same for files without a total. If a podium share ever tops 100%, check this first.
