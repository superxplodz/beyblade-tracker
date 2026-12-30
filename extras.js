// Adds images, official stats, meta ratings and colour/release variants to window.CATALOG.
// Images: BeybladeHub (img.beybladehub.app). Stats: byybladebuilder.com (official ATK/DEF/STA).
// Meta: BEYWATCH.GG Nov 2026 report, BBX Weekly 4-week rankings (May 2026),
//       Beyblade Kingdom tier list (Jul 2026), note.com/bey_bee tier list (Jun 2026).
(() => {
  const C = window.CATALOG;
  const IMG = 'https://img.beybladehub.app/';

  // ---------- Part images ----------
  const BLADE_IMG = { 'Cyclops Eye': 'CyEy',
    'Dran Sword': 'DrSw', 'Hells Scythe': 'HlSc', 'Wizard Arrow': 'WzAr', 'Knight Shield': 'KnSh', 'Knight Lance': 'KnLn',
    'Shark Edge': 'ShEd', 'Leon Claw': 'LnCl', 'Viper Tail': 'VpTl', 'Rhino Horn': 'RhHr', 'Dran Dagger': 'DrDg', 'Hells Chain': 'HlCh',
    'Phoenix Wing': 'PhWn', 'Wyvern Gale': 'WyGl', 'Unicorn Sting': 'UnSt', 'Sphinx Cowl': 'SpCw', 'Tyranno Beat': 'TyBt',
    'Weiss Tiger': 'WsTg', 'Cobalt Dragoon': 'CbDg', 'Black Shell': 'BlSh', 'Whale Wave': 'WhWv', 'Bear Scratch': 'BrSc',
    'Crimson Garuda': 'CrGr', 'Shelter Drake': 'ShDr', 'Tricera Press': 'TrPr', 'Samurai Calibur': 'SmCl', 'Cobalt Drake': 'CbDr',
    'Goat Tackle': 'GtTc', 'Dran Strike': 'DrSt', 'Heavens Ring': 'HvRg', 'Luster Dragoon': 'LuDr', 'Sieg Superion': 'SgSp-v2',
    'Horus Shatter': 'HrSh', 'Phoenix Feather': 'PhFt', 'Shinobi Knife': 'ShKn', 'Samurai Steel': 'SmSt', 'Ptera Swing': 'PtSw',
    'Mammoth Tusk': 'MmTs', 'Croc Crunch': 'CrCr', 'Tyranno Roar': 'TyRr', 'Shark Gill': 'ShGl', 'Dran Buster': 'DrBs',
    'Hells Hammer': 'HlHm', 'Wizard Rod': 'WzRd', 'Shinobi Shadow': 'ShSh', 'Leon Crest': 'LnCr', 'Phoenix Rudder': 'PhRd',
    'Silver Wolf': 'SlWl', 'Samurai Saber': 'SmSb', 'Knight Mail': 'KnMl', 'Impact Drake': 'ImDr', 'Ghost Circle': 'GhCr',
    'Golem Rock': 'GlRc', 'Scorpio Spear': 'ScSp', 'Shark Scale': 'ShSc', 'Clock Mirage': 'ClMr', 'Meteor Dragoon': 'MtDg',
    'Mummy Curse': 'MmCr', 'Bullet Griffon': 'BlGr', 'Glory Valkyrie': 'GlVl', 'Hells Nether': 'HlNt_official',
    'Vanish Lucifer': 'VnLc-v2', 'Bison Burrow': 'BsBr-v2', 'Orochi Cluster': 'OrCl', 'Aero Pegasus': 'ArPg', 'Wyvern Hover': 'WyHv',
    'Dranzer Spiral': 'DrSp', 'Driger Slash': 'DrSl', 'Lightning L-Drago': 'LtLdU', 'Draciel Shield': 'DrSh', 'Xeno Xcalibur': 'XnXc',
    'Dran Sword 2.0': 'DrSw2', 'Wizard Arrow 2.0': 'WzAr2', 'Knight Shield 2.0': 'KnSh2', 'Hells Scythe 2.0': 'HlSc',
    'Rock Leone': 'RkLn', 'Storm Spriggan': 'S2', 'Dragoon Storm': 'DgSt', 'Storm Pegasis': 'StPg', 'Victory Valkyrie': 'V2',
  };
  const LOCK_IMG = { Dran: 'Dr', Wizard: 'Wz', Perseus: 'Pr', Hells: 'Hl', Rhino: 'Rh', Fox: 'Fx', Pegasus: 'Pg', Cerberus: 'Cr', Whale: 'Wh',
    Sol: 'Sl', Wolf: 'Wl', Emperor: 'Em', Phoenix: 'Ph', Bahamut: 'Bh', Knight: 'Kn', Valkyrie: 'Vl', Ragna: 'Rg', Unicorn: 'Un',
    Brachio: 'Br', Croco: 'Co', Kid: 'Kd', Leon: 'Ln', Tiga: 'Tg',
    // BeybladeHub file names for the EVA chips do not follow the unit numbers (checked by alt text 2026-12-21)
    'EVA-01': 'Ev-02', 'EVA-00': 'Ev-01', 'EVA-02': 'Eva02' };
  // Parts BeybladeHub has no photo for: Fandom part-page images (checked 2026-11-30). Path after .../beyblade/images/
  const FW = 'https://static.wikia.nocookie.net/beyblade/images/', FS = '/revision/latest/scale-to-width-down/200';
  const FANDOM_IMG = {
    'tt:lock:bucks': 'd/d9/LockChipStag.png', 'hb:lock:stag': 'd/d9/LockChipStag.png', 'tt:lock:hornet': '8/88/LockChipHornet.png', 'hb:lock:hornet': '8/88/LockChipHornet.png',
    'tt:lock:kraken': 'd/d4/LockChipKraken.png', 'hb:lock:kraken': 'd/d4/LockChipKraken.png', 'tt:lock:drake': '7/71/LockChipDrake.png', 'hb:lock:enlil': 'b/bf/LockChipEnlil.png',
    'tt:main:antlers': 'f/fd/MainBladeAntler.png', 'hb:main:antler': 'f/fd/MainBladeAntler.png', 'tt:main:fort': '3/3b/MainBladeFort.png', 'hb:main:fort': '3/3b/MainBladeFort.png',
    'tt:main:wriggle': '1/12/MainBladeWriggle.png', 'hb:main:wriggle': '1/12/MainBladeWriggle.png', 'hb:metal:hurricane': '6/67/MetalBladeHurricane.png', 'hb:metal:armor': '8/81/MetalBladeFortress.png',
    'hb:over:i': '9/91/OverBladeI.png', 'hb:blade:yell-kong': '0/03/Yell_Kong_3-60GB.jpeg', 'hb:blade:gust-bat': 'c/cc/BladeBatGust.png', 'hb:blade:glare-cyclops': '8/86/BladeCyclopsEye.png',
    'hb:blade:hack-viking': '0/02/BladeHackViking.png', 'hb:blade:clamp-crab': 'a/a7/BladeClampCrab.png', 'hb:rblade:seize-jaguar': '4/4f/RatchetBladeSeizeJaguar.png',
    'hb:rblade:cutter-shinobi': 'f/fc/RatchetBladeCutterShinobi.png', 'hb:rblade:rampart-aegis': '3/35/RatchetBladeRampartAegis.png', 'hb:blade:stun-medusa': 'd/dd/Stun_Medusa_9-60GB.jpeg',
    'tt:blade:victory-valkyrie': '6/6b/VictoryValkyrie_2-60RA.jpeg', 'hb:blade:victory-valkyrie': '6/6b/VictoryValkyrie_2-60RA.jpeg',
    // Hasbro collab tops and Hasbro stadiums
    'hb:blade:spider-man': 'a/a5/BladeSpiderMan.png', 'hb:blade:venom': 'f/fb/Venom_3-80N.jpeg', 'hb:blade:iron-man': 'c/c8/Iron_Man_4-80B.jpeg', 'hb:blade:thanos': 'a/af/Thanos_4-60P.jpeg',
    'hb:blade:captain-america': '8/8d/Captain_America_4-70GB.jpeg', 'hb:blade:red-hulk': 'e/ed/Red_Hulk_1-80R.jpeg', 'hb:blade:miles-morales': '1/19/Miles_Morales_1-60GN.jpeg',
    'hb:blade:green-goblin': '9/95/Green_Goblin_9-80HT.jpeg', 'hb:blade:doctor-doom': '2/2e/Doctor_Doom_0-80LO.jpeg', 'hb:blade:hulk': '2/2a/BladeHulk.png',
    'hb:blade:the-mandalorian': '9/96/The_Mandalorian_3-60F.jpeg', 'hb:blade:moff-gideon': '6/6f/Moff_Gideon_3-80N.jpeg', 'hb:blade:luke-skywalker': 'a/a0/Luke_Skywalker_4-80B.jpeg',
    'hb:blade:darth-vader': 'b/bb/Darth_Vader_4-60P.jpeg', 'hb:blade:obi-wan-kenobi': 'b/ba/Obi-Wan_Kenobi_4-60P.jpeg', 'hb:blade:general-grievous': '5/5e/General_Grievous_3-80HN.jpeg',
    'hb:blade:chewbacca': '3/3f/Chewbacca_4-80LF.jpeg', 'hb:blade:stormtrooper': '1/14/Stormtrooper_5-70B.jpeg', 'hb:blade:grogu': '6/6c/BladeGrogu.png',
    'hb:blade:optimus-primal': '9/9a/Optimus_Primal_3-60F.jpeg', 'hb:blade:starscream': 'c/c1/Starscream_3-80N.jpeg', 'hb:blade:optimus-prime': '2/20/Optimus_Prime_4-60P.jpeg',
    'hb:blade:megatron': '9/97/Megatron_4-80B.jpeg', 'hb:blade:bumblebee': 'a/aa/Bumblebee_3-60GP.jpeg', 'hb:blade:shockwave': '1/19/Shockwave_5-80O.jpeg',
    'hb:stadium:beystadium': '3/3c/XBS_2.jpeg', 'hb:stadium:tournament-beystadium': '0/07/Xtreme_Stadium.jpeg', 'hb:stadium:clash-and-carry-stadium': 'f/f8/CCB_1.jpeg',
    'hb:stadium:drop-attack-stadium': '1/15/Drop_Attack_Beystadium.jpeg', 'hb:stadium:sneak-attack-beystadium': '5/58/Sneak_Attack_Beystadium.jpg',
    'hb:stadium:infinity-rail-beystadium': '4/46/Infinity_Rail_Beystadium.jpeg', 'hb:stadium:double-xtreme-motorized-stadium': 'a/ae/Double_Xtreme_Stadium_Main.jpg',
    'hb:stadium:wide-xtreme-stadium': '1/1e/Wide_Xtreme_Stadium.jpeg', 'hb:launcher:entry-launcher': 'b/b1/Beyblade_X_Entry_Launcher.jpeg', 'hb:launcher:ripcord-launcher': 'b/b1/Beyblade_X_Entry_Launcher.jpeg',
    'hb:lock:nfc': '1/1e/NFL_CX_Top_Pack_Box.jpeg', 'hb:lock:afc': '1/1e/NFL_CX_Top_Pack_Box.jpeg',
  };
  const MAIN_IMG = { Brave: 'Br', Courage: 'Br', Arc: 'Ar', Dark: 'Dr', Reaper: 'Rp', Brush: 'Bs', Blast: 'Bl', Flame: 'Fl', Eclipse: 'Ec',
    Hunt: 'Hn', Might: 'Mg', Flare: 'Fr', Volt: 'Vl', Fang: 'Fn' };
  const METAL_IMG = { Blitz: 'Bl', Fortress: 'Fr', Rage: 'Rg', Delta: 'Dl', Whip: 'Wh', Tread: 'Tr-v2', Force: 'Fc-v2' };

  // Hasbro blade name -> Takara Tomy name (images and stats come from the Takara Tomy part)
  const H2T = {};
  for (const p of Object.values(C.parts)) if (p.brand === 'tt' && p.alt) H2T[p.alt.replace('Hasbro: ', '')] = p.name;

  function partImage(p) {
    const n = p.brand === 'hb' && (p.kind === 'blade' || p.kind === 'rblade') ? (H2T[p.name] || p.name) : p.name;
    const lockName = n.replace(' (Metal)', '').trim();
    switch (p.kind) {
      case 'blade': case 'rblade': return BLADE_IMG[n] ? `${IMG}blades-db/${BLADE_IMG[n]}.webp` : '';
      case 'ratchet': return `${IMG}ratchets/${p.name === '8-80' ? '8-80-v2' : p.name}.webp`;
      case 'bit': case 'rbit': return `${IMG}bits/${p.code === 'LC' ? 'LC_z5m' : p.code}.webp`;
      case 'lock': return LOCK_IMG[lockName] ? `${IMG}blades-cx/chip-${LOCK_IMG[lockName]}.webp` : '';
      case 'main': return MAIN_IMG[n] ? `${IMG}blades-cx/main-${MAIN_IMG[n]}.webp` : '';
      case 'metal': return METAL_IMG[n] ? `${IMG}blades-cx/metal-${METAL_IMG[n]}.webp` : '';
      case 'assist': return `${IMG}blades-cx/assist-${p.code === 'G' ? 'G-v2' : p.code}.webp`;
      case 'over': return `${IMG}blades-cx/over-${p.code}.webp`;
    }
    return '';
  }

  // ---------- Product images (photo of that release, so it shows the colourway) ----------
  const PROD_IMG = {
    'BX-05': 'combos/BX-05', 'BX-06': 'combos/BX-06', 'BX-07': 'combos/BX-07', 'BX-08': 'combos/BX08-hlsc', 'BX-14': 'combos/BX-14-v01',
    'BX-16': 'combos/BX-16-v01', 'BX-17': 'combos/BX-17', 'BX-19': 'combos/BX-19', 'BX-23': 'combos/BX-23', 'BX-24': 'combos/BX-24-v01',
    'BX-26': 'combos/BX-26', 'BX-37': 'combos/BX-37', 'BX-46': 'combos/BX-46', 'BX-48': 'combos/BX48-v01', 'BX-50': 'combos/BX-50',
    'BX-53': 'combos/BX-53/card_7we', 'BX-55': 'combos/BX-55-v01', 'UX-04': 'combos/UX-04', 'UX-12': 'combos/UX-12-v02',
    'UX-18': 'combos/UX-18-v02', 'CX-01': 'combos/CX01', 'CX-02': 'combos/CX02', 'CX-03': 'combos/CX03', 'CX-04': 'combos/CX-04',
    'CX-05': 'combos/CX05', 'CX-06': 'combos/CX06', 'CX-07': 'combos/CX07', 'CX-08': 'combos/CX08', 'CX-09': 'combos/CX09',
    'CX-10': 'combos/CX10', 'CX-11': 'combos/CX11', 'CX-12': 'combos/CX12', 'CX-13': 'combos/CX13', 'CX-14': 'combos/CX14',
    'CX-15': 'combos/CX15', 'CX-16': 'combos/CX-16', 'CX-17': 'combos/CX17', 'CX-18': 'combos/CX18', 'CX-19': 'combos/CX19',
    'CX-20': 'combos/CX20-phoenixforce',
    // Added 2026-12-17 from BeybladeHub product pages (main product photo)
    'BX-01': 'combos/BX-01/raw/BX01', 'BX-02': 'combos/BX-02/raw/BX02', 'BX-03': 'combos/BX-03/raw/BX03', 'BX-04': 'combos/BX-04/raw/BX04',
    'BX-13': 'combos/BX-13/raw/BX13', 'BX-15': 'combos/BX-15/raw/BX15', 'BX-20': 'combos/BX-20/raw/main', 'BX-21': 'combos/BX-21/raw/main',
    'BX-27': 'combos/BX-27/variants/01', 'BX-31': 'combos/BX-31/variants/01', 'BX-33': 'combos/BX-33/raw/BX33', 'BX-34': 'combos/BX-34/raw/BX34',
    'BX-35': 'combos/BX-35/variants/01', 'BX-36': 'combos/BX-36/variants/01', 'BX-38': 'combos/BX-38/raw/BX38', 'BX-39': 'combos/BX-39/variants/01',
    'BX-44': 'combos/BX-44/raw/BX44', 'BX-45': 'combos/BX-45/raw/BX45', 'BX-49': 'combos/BX-49/raw/01', 'BX-52': 'combos/BX-52/raw/BX52_z5m',
    'BX-54': 'combos/BX-54/raw/BX54', 'UX-01': 'combos/UX-01/raw/UX01', 'UX-02': 'combos/UX-02/raw/UX02', 'UX-03': 'combos/UX-03/raw/UX03',
    'UX-05': 'combos/UX-05-v01', 'UX-06': 'combos/UX-06/raw/UX06', 'UX-07': 'combos/UX-07/raw/main', 'UX-08': 'combos/UX-08/raw/UX08',
    'UX-09': 'combos/UX-09/raw/UX09', 'UX-10': 'combos/UX-10/raw/main', 'UX-11': 'combos/UX-11/raw/UX11', 'UX-13': 'combos/UX-13/raw/UX13',
    'UX-14': 'combos/UX-14/raw/UX14', 'UX-15': 'combos/UX-15/raw/main', 'UX-16': 'combos/UX-16-v01', 'UX-17': 'combos/UX-17/raw/UX17',
    'UX-19': 'combos/UX-19/raw/UX19', 'UX-20': 'combos/UX-20/raw/UX20', 'UX-21': 'combos/UX-21/raw/UX21_set', 'UX-22': 'combos/UX-22/raw/UX22',
  };
  // One photo per random-booster pull, in our pull order (index 0 = pull 01). Matched to BeybladeHub's pull pages by bey name,
  // since their numbering differs from ours for BX-31 (03/04 swapped). UX-12 and UX-18 have an extra angled shot at -v01.
  const PULL_IMG = (() => { const m = {}, seq = (code, f, n, from = 1) => { m[code] = Array.from({ length: n }, (_, i) => f(String(i + from).padStart(2, '0'))); };
    for (const c of ['BX-27', 'BX-36', 'BX-39']) seq(c, n => `combos/${c}/variants/${n}`, 3);
    for (const c of ['BX-35', 'BX-50', 'BX-55']) seq(c, n => `combos/${c}/variants/${n}`, 6);
    m['BX-31'] = ['01', '02', '04', '03', '05', '06'].map(n => `combos/BX-31/variants/${n}`);
    seq('UX-05', n => `combos/UX-05-v${n}`, 3); seq('UX-16', n => `combos/UX-16-v${n}`, 3);
    seq('UX-12', n => `combos/UX-12-v${n}`, 6, 2); m['UX-18'] = ['02', '03', '06', '07', '04', '05'].map(n => `combos/UX-18-v${n}`); // BeybladeHub alt text: v06 Pegasus Brush, v07 Sol Brave, v04 Dran Dagger, v05 Weiss Tiger
    for (const [c, n] of [['CX-05', 6], ['CX-06', 3], ['CX-08', 6], ['CX-17', 6], ['CX-18', 3], ['CX-19', 3]]) seq(c, x => `combos/${c.replace('-', '')}-v${x}`, n);
    return m; })();
  // Known colourways of a pull (brand|code#index). Others can be named in the app.
  const BEY_COLOR = {
    // Random booster pulls (index 0 = 01). Cross-checked across Otakumart, BeysAndBricks, Mall of Toys,
    // BeyWarehouse and eBay listings, Nov 2026. Pulls no retailer names a colour for are left blank.
    // A trailing '?' marks a colour where sources disagree; the app shows it as unconfirmed.
    'tt|BX-14#0': 'Purple', 'tt|BX-14#1': 'Orange', 'tt|BX-14#2': 'Black', 'tt|BX-14#3': 'Green', 'tt|BX-14#4': 'Blue', 'tt|BX-14#5': 'Copper red?',
    'tt|BX-16#1': 'Black / pink', 'tt|BX-16#2': 'Yellow',
    'tt|BX-24#0': 'Green / black', 'tt|BX-24#1': 'Yellow', 'tt|BX-24#2': 'Black', 'tt|BX-24#3': 'Blue', 'tt|BX-24#4': 'Red', 'tt|BX-24#5': 'Purple',
    'tt|BX-27#1': 'Black', 'tt|BX-27#2': 'White',
    'tt|BX-31#1': 'Green', 'tt|BX-31#2': 'Orange', 'tt|BX-31#3': 'Blue', 'tt|BX-31#4': 'Black', 'tt|BX-31#5': 'Purple',
    'tt|BX-35#0': 'Black', 'tt|BX-35#1': 'Yellow', 'tt|BX-35#2': 'Red', 'tt|BX-35#3': 'Green', 'tt|BX-35#4': 'Blue', 'tt|BX-35#5': 'Purple',
    'tt|BX-36#0': 'Teal', 'tt|BX-36#1': 'Black', 'tt|BX-36#2': 'White',
    'tt|BX-39#1': 'Yellow', 'tt|BX-39#2': 'Green',
    'tt|BX-48#0': 'Black', 'tt|BX-48#1': 'Blue', 'tt|BX-48#2': 'Black', 'tt|BX-48#3': 'Gold', 'tt|BX-48#4': 'Red',
    'tt|BX-50#1': 'Black', 'tt|BX-50#2': 'White / green', 'tt|BX-50#3': 'Red', 'tt|BX-50#4': 'Gold', 'tt|BX-50#5': 'Purple',
    // BX-55 checked after release (2026-12-30): BeybladeHub photos plus retailer listings. 03 rests on the photo only.
    'tt|BX-55#0': 'Silver / clear green', 'tt|BX-55#1': 'Silver / white', 'tt|BX-55#2': 'Gold / black?', 'tt|BX-55#3': 'Blue', 'tt|BX-55#4': 'Red / silver', 'tt|BX-55#5': 'Lime green',
    'tt|UX-05#0': 'Purple', 'tt|UX-05#1': 'Black', 'tt|UX-05#2': 'Yellow',
    'tt|UX-12#0': 'Pink / purple', 'tt|UX-12#1': 'Green', 'tt|UX-12#2': 'Blue', 'tt|UX-12#3': 'Yellow', 'tt|UX-12#4': 'Black', 'tt|UX-12#5': 'Red',
    'tt|UX-16#0': 'Teal / green', 'tt|UX-16#1': 'Black / silver', 'tt|UX-16#2': 'Pink / yellow',
    'tt|UX-18#1': 'Lime green', 'tt|UX-18#2': 'Purple?', 'tt|UX-18#3': 'Red?', 'tt|UX-18#4': 'Blue?', 'tt|UX-18#5': 'White / pink?',
    'tt|CX-05#2': 'Blue', 'tt|CX-05#3': 'Silver / orange', 'tt|CX-05#4': 'Black', 'tt|CX-05#5': 'Yellow',
    'tt|CX-06#1': 'Black', 'tt|CX-06#2': 'Gold',
    'tt|CX-08#2': 'Green', 'tt|CX-08#3': 'Blue / purple', 'tt|CX-08#4': 'Magenta', 'tt|CX-08#5': 'Yellow',
    'tt|CX-17#0': 'Blue / purple', 'tt|CX-17#1': 'White / pink', 'tt|CX-17#2': 'Red', 'tt|CX-17#3': 'Yellow / blue', 'tt|CX-17#4': 'Pink', 'tt|CX-17#5': 'Green',
    'tt|CX-18#0': 'Purple', 'tt|CX-18#1': 'Gold', 'tt|CX-18#2': 'Black',
    'tt|CX-19#0': 'Gold / green', 'tt|CX-19#1': 'Red / blue', 'tt|CX-19#2': 'Grey / red',
    'tt|BX-16#0': 'Red / blue',
    'tt|BX-27#0': 'Gold / cyan',
    'tt|BX-39#0': 'Red',
    'tt|BX-50#0': 'Yellow',
    'tt|UX-18#0': 'Bronze',
    'tt|CX-05#0': 'Red / pink',
    'tt|CX-05#1': 'Turquoise / green?',
    'tt|CX-06#0': 'White',
    'tt|CX-08#0': 'Red / orange',
    'tt|CX-08#1': 'Blue',
    'tt|BX-31#0': 'Red',
    // Code-00 releases (BX-00/UX-00/CX-00) share one code, so they are keyed by product id instead.
    'tt:p:bx-00-random-booster-lightning-l-drago-1-60f#0': 'Upper Form', 'tt:p:bx-00-random-booster-lightning-l-drago-1-60f#1': 'Barrage Form',
  };
  // Colour of one pull. Shared -00 codes never use the code key; their name can carry the colour
  // ("Metal Coat: Black", "Gunmetal Ver.", "Red Ver.").
  const pullColor = (prod, i) => {
    if (BEY_COLOR[`${prod.id}#${i}`]) return BEY_COLOR[`${prod.id}#${i}`];
    if (!/-00H?$/.test(prod.code)) return BEY_COLOR[`${prod.brand}|${prod.code}#${i}`] || '';
    const coat = prod.name.match(/Metal Coat: ([^(]+?)\s*(\(|$)/);
    if (coat) return `Metal coat ${coat[1].trim().toLowerCase()}`;
    const ver = prod.name.match(/\(?([A-Z][a-z]+) Ver\.\)?/);
    return ver ? ver[1] : '';
  };
  // Single beys inside multi-bey sets that have their own photo
  const BEY_IMG = { 'UX-15#1': 'combos/UX15-tyrr', 'CX-11#2': 'combos/CX11-sharkgill', 'UX-10#1': 'combos/UX10-pteraswing',
    'BX-53#0': 'blades-color/ArPg-bx53-blue-cyan_7we', 'BX-53#1': 'blades-db/WzAr2', 'BX-53#2': 'blades-db/KnSh2' };

  // ---------- Official stats (ATK / DEF / STA) ----------
  const STATS = {
    'Aero Pegasus': [60, 25, 30], 'Bahamut Blitz': [65, 20, 15], 'Bear Scratch': [25, 45, 30], 'Cobalt Dragoon': [60, 15, 25],
    'Cobalt Drake': [65, 30, 20], 'Croc Crunch': [65, 27, 23], 'Dragoon Storm': [55, 30, 15], 'Dran Buster': [70, 20, 10],
    'Dran Dagger': [50, 25, 25], 'Dran Sword': [55, 25, 20], 'Glory Valkyrie': [85, 35, 25], 'Impact Drake': [75, 25, 10],
    'Lightning L-Drago': [55, 25, 20], 'Meteor Dragoon': [75, 15, 35], 'Phoenix Feather': [50, 20, 30], 'Phoenix Wing': [65, 30, 20],
    'Samurai Saber': [65, 20, 25], 'Shark Edge': [60, 25, 15], 'Shark Scale': [70, 15, 15], 'Shinobi Knife': [28, 55, 32],
    'Storm Pegasis': [55, 15, 30], 'Dran Strike': [58, 25, 17], 'Tyranno Beat': [65, 30, 5], 'Tyranno Roar': [60, 28, 12],
    'Victory Valkyrie': [55, 20, 25], 'Xeno Xcalibur': [65, 25, 10], 'Black Shell': [10, 65, 25], 'Draciel Shield': [30, 50, 20],
    'Golem Rock': [30, 60, 10], 'Heavens Ring': [10, 60, 30], 'Knight Lance': [25, 60, 15], 'Knight Mail': [10, 65, 35],
    'Knight Shield': [20, 55, 25], 'Leon Crest': [15, 70, 15], 'Mummy Curse': [30, 60, 20], 'Rhino Horn': [20, 50, 30],
    'Rock Leone': [30, 55, 15], 'Shinobi Shadow': [10, 70, 20], 'Sphinx Cowl': [35, 55, 10], 'Tricera Press': [20, 65, 15],
    'Wyvern Hover': [13, 60, 27], 'Clock Mirage': [10, 10, 80], 'Ghost Circle': [5, 40, 55], 'Phoenix Rudder': [15, 40, 60],
    'Ptera Swing': [27, 23, 50], 'Shark Gill': [20, 25, 55], 'Silver Wolf': [15, 30, 65], 'Viper Tail': [30, 20, 50],
    'Wizard Arrow': [15, 30, 55], 'Wizard Rod': [15, 25, 60], 'Wyvern Gale': [10, 40, 50], 'Crimson Garuda': [45, 25, 30],
    'Dranzer Spiral': [35, 30, 35], 'Driger Slash': [40, 35, 25], 'Goat Tackle': [13, 65, 22], 'Hells Chain': [35, 40, 25],
    'Hells Hammer': [50, 25, 25], 'Hells Scythe': [30, 35, 35], 'Leon Claw': [40, 40, 20], 'Mammoth Tusk': [38, 40, 37],
    'Bullet Griffon': [45, 45, 40], 'Samurai Calibur': [40, 30, 30], 'Scorpio Spear': [25, 55, 30], 'Shelter Drake': [25, 40, 35],
    'Storm Spriggan': [30, 40, 30], 'Samurai Steel': [45, 42, 28], 'Unicorn Sting': [35, 35, 30], 'Weiss Tiger': [45, 30, 25],
    'Whale Wave': [45, 35, 20], 'Brave': [40, 10, 10], 'Brush': [60, 30, 10], 'Blast': [50, 10, 15], 'Might': [25, 25, 25],
    'Eclipse': [47, 33, 20], 'Reaper': [40, 20, 40], 'Dark': [10, 40, 10], 'Arc': [10, 10, 40], 'Flame': [5, 15, 40], 'Hunt': [20, 10, 30],
    'Fang': [35, 10, 15], 'Flare': [25, 40, 10], 'Volt': [45, 15, 15], 'assist:S': [10, 20, 10], 'assist:A': [25, 10, 5],
    'assist:T': [35, 20, 45], 'assist:Z': [22, 15, 3],
  };
  const RATCHET_STATS = { '0-60': [3, 14, 13], '0-70': [3, 13, 14], '0-80': [3, 12, 15], '1-50': [18, 9, 3], '1-60': [17, 9, 4], '1-70': [17, 6, 7],
    '1-80': [17, 7, 6], '2-60': [16, 8, 6], '2-70': [10, 12, 8], '2-80': [10, 11, 9], '3-60': [15, 9, 6], '3-70': [15, 8, 7], '3-80': [15, 7, 8],
    '3-85': [5, 15, 10], '4-50': [12, 13, 5], '4-55': [7, 11, 12], '4-60': [11, 13, 6], '4-70': [11, 12, 7], '4-80': [11, 11, 8], '5-60': [12, 9, 9],
    '5-70': [12, 8, 10], '5-80': [12, 8, 10], 'M-85': [8, 19, 13], '6-60': [14, 8, 8], '6-70': [14, 7, 9], '6-80': [14, 6, 10], '7-55': [6, 14, 10],
    '7-60': [8, 14, 8], '7-70': [8, 12, 10], '7-80': [7, 14, 9], '8-70': [8, 10, 12], '9-60': [13, 10, 7], '9-65': [13, 10, 7], '9-70': [13, 10, 7], '9-80': [13, 10, 7] };
  const BIT_STATS = { A: [40, 10, 10], B: [15, 25, 50], BS: [5, 60, 30], C: [40, 5, 10], DB: [15, 20, 55], DS: [5, 55, 40], D: [10, 55, 25],
    E: [30, 15, 20], F: [40, 15, 10], FB: [10, 25, 60], FF: [55, 5, 5], GB: [10, 15, 45], GF: [50, 5, 5], GN: [20, 40, 10], GP: [30, 25, 15],
    GR: [45, 10, 10], GU: [30, 20, 20], G: [20, 10, 55], H: [30, 35, 20], HN: [15, 55, 20], HT: [30, 25, 20], I: [50, 15, 5], J: [35, 10, 15],
    K: [35, 25, 15], L: [40, 5, 15], LF: [45, 5, 10], LO: [5, 25, 55], LR: [45, 5, 15], M: [50, 20, 10], MN: [8, 57, 30], Nr: [5, 20, 62],
    N: [10, 50, 30], O: [10, 30, 50], Op: [20, 50, 50], P: [25, 25, 25], Q: [55, 15, 5], RA: [60, 17, 3], R: [40, 10, 20], S: [10, 45, 35],
    T: [35, 20, 20], TK: [35, 30, 20], TP: [35, 25, 25], Tr: [30, 30, 60], UF: [55, 5, 5], UN: [10, 60, 20], U: [25, 25, 30], V: [45, 10, 5],
    WB: [15, 30, 45], WW: [5, 60, 25], W: [5, 55, 30], Y: [8, 25, 58], Z: [30, 20, 15] };

  // ---------- Meta ----------
  // Refreshed 2026-11-30 from three kinds of source:
  // usage = share of top-cut decks, BEYWATCH.GG last 30 days to Nov 30 2026 (132 WBO tournaments, 1,236 combos).
  //   Blades: BEYWATCH win share. Ratchets/bits: share of top-cut beys × 3 (one deck = 3 beys), capped at 100.
  // bbx = BBX Weekly score. Their rankings stopped at 2026-W18 (early May 2026), so treat as older context.
  // tier = Bey Vault consensus: BEYWATCH tiers and usage, then November 2026 YouTube creator testing (MBBC, HobbyTalk Haru Ren,
  //   LeftSpinBeys, Jacob Pomegranate, Anti Wizard Wizard Club, BeyMac, jaxtyy), then BBX Weekly.
  const META = {
    blade: {
      'Shark Scale': { tier: 'S+', usage: 73.4, bbx: 90, notes: 'X tier on BEYWATCH. 3-60 Narrow is the top build ("Shark Scale on Narrow is broken", HobbyTalk Haru Ren, Nov 2026)' },
      'Wizard Rod': { tier: 'S+', usage: 62.5, bbx: 84, notes: 'Most-played build: 1-60 Hexa (111 top cuts in 30 days)' },
      'Aero Pegasus': { tier: 'S', usage: 31.3, bbx: 66, notes: 'Top build 1-50 Rush' }, 'Glory Valkyrie': { tier: 'S', usage: 28.1, notes: 'Top build Kick, then Rush' },
      'Sieg Superion': { tier: 'S', usage: 18.0, notes: 'Rising fast: "Superion is suppressing the meta" (Anti Wizard Wizard Club, Nov 2026). 9-60 Hexa (Jacob Pomegranate)' },
      'Cobalt Dragoon': { tier: 'S', usage: 19.5, bbx: 47, notes: 'Left spin, counters Wizard Rod. Main build 9-60 Elevate (37.9% 1st place)' },
      'Hells Nether': { tier: 'A', usage: 9.4 }, 'Knight Shield': { tier: 'A', usage: 7.8, notes: 'Knight Shield V2 combos tested by Dabz and HobbyTalk Haru Ren (Nov 2026)' },
      'Wyvern Hover': { tier: 'A', usage: 7.0, bbx: 51, notes: '45% 1st-place rate in the last 30 days' }, 'Meteor Dragoon': { tier: 'A', usage: 6.3, bbx: 57 },
      'Phoenix Wing': { tier: 'B', usage: 4.7, bbx: 44 }, 'Silver Wolf': { tier: 'B', usage: 3.9, bbx: 44, notes: 'Down from 8.1% over 90 days' },
      'Dran Strike': { tier: 'B', usage: 3.1 }, 'Bullet Griffon': { tier: 'B', usage: 2.3, notes: 'Dropped: 15% 1st-place rate in the last 30 days' },
      'Golem Rock': { tier: 'B', usage: 2.3, bbx: 35 }, 'Clock Mirage': { tier: 'B', usage: 2.3, bbx: 33 }, 'Knight Mail': { tier: 'B', notes: 'Little tournament use since May' },
      'Tyranno Beat': { tier: 'B', bbx: 41, notes: '3-60 Level in an off-meta tournament deck (jaxtyy, Nov 2026)' },
      'Luster Dragoon': { tier: 'B', usage: 1.6, notes: 'Balanced builds tested by LeftSpinBeys and CrazyAries (Nov 2026)' },
      'Mummy Curse': { tier: 'B', usage: 1.6 }, 'Scorpio Spear': { tier: 'C', bbx: 34 }, 'Heavens Ring': { tier: 'C' }, 'Bison Burrow': { tier: 'C', usage: 0.8 },
    },
    metal: { Delta: { tier: 'A', usage: 2.3, notes: 'Unicorn Delta Flow-Heavy 1-60 Low Rush (MBBC, Nov 2026)' }, Rage: { tier: 'B', bbx: 50 }, Blitz: { tier: 'B', usage: 2.3, bbx: 50 },
      Tread: { tier: 'B', usage: 2.3 }, Fortress: { tier: 'C' } },
    main: { Blast: { tier: 'A', usage: 3.9, bbx: 43 }, Volt: { tier: 'B', notes: 'Sol Volt Heavy 7-60 Rush: 77% wins over several hundred test rounds (LeftSpinBeys, Nov 2026)' } },
    ratchet: {
      '1-60': { tier: 'S+', usage: 78 }, '9-60': { tier: 'S', usage: 54 }, '1-50': { tier: 'S', usage: 19, notes: '40.5% 1st-place rate, best of any ratchet' },
      '3-60': { tier: 'A', usage: 40 }, '7-60': { tier: 'A', usage: 16 }, '1-70': { tier: 'A', usage: 10.5 }, '5-60': { tier: 'B', usage: 7.8 },
      '7-70': { tier: 'B', usage: 6 }, '5-50': { tier: 'B', usage: 4.5 }, '3-70': { tier: 'B', usage: 1.2 }, '9-70': { tier: 'B', usage: 2.4 },
      '6-60': { tier: 'B', usage: 2.1 }, '4-50': { tier: 'B' }, '1-80': { tier: 'C' }, '4-55': { tier: 'C' }, '7-55': { tier: 'C' }, '8-70': { tier: 'C' },
    },
    bit: {
      R: { tier: 'S+', usage: 40, notes: 'X tier on BEYWATCH, 38% 1st-place rate' }, Nr: { tier: 'S+', usage: 47, notes: 'X tier on BEYWATCH' },
      H: { tier: 'S', usage: 46 }, FB: { tier: 'S', usage: 37 }, LR: { tier: 'S', usage: 30 }, K: { tier: 'A', usage: 34 },
      E: { tier: 'A', usage: 22 }, L: { tier: 'A', usage: 15 }, J: { tier: 'B', usage: 5.4 }, B: { tier: 'B', usage: 4.5 }, W: { tier: 'B', usage: 3.3 },
      RA: { tier: 'B', usage: 3 }, LO: { tier: 'B', usage: 2.7 }, P: { tier: 'B' }, U: { tier: 'B' }, T: { tier: 'C' }, UN: { tier: 'C' },
    },
    assist: { H: { tier: 'A', notes: 'In Emperor Might, Sol Volt Heavy and Unicorn Delta Flow-Heavy' }, K: { tier: 'B' }, W: { tier: 'B' } },
    over: { B: { tier: 'A', notes: '66.7% 1st-place rate, small sample' }, F: { tier: 'A' }, T: { tier: 'B' } },
  };
  const TOP_BUILDS = [['Wizard Rod 1-60H', 111], ['Shark Scale 3-60Nr', 60], ['Glory Valkyrie K', 52], ['Wizard Rod 1-60FB', 40], ['Aero Pegasus 1-50R', 37]];

  // ---------- Apply to parts ----------
  for (const p of Object.values(C.parts)) {
    p.img = FANDOM_IMG[p.id] ? FW + FANDOM_IMG[p.id] + FS : partImage(p);
    const ttName = p.brand === 'hb' && (p.kind === 'blade' || p.kind === 'rblade') ? (H2T[p.name] || p.name) : p.name;
    let st = null, meta = null;
    if (p.kind === 'blade' || p.kind === 'rblade') { st = STATS[ttName]; meta = META.blade[ttName]; }
    else if (p.kind === 'main' || p.kind === 'metal') { st = STATS[p.name]; meta = (META[p.kind] || {})[p.name]; }
    else if (p.kind === 'ratchet') { st = RATCHET_STATS[p.name]; meta = META.ratchet[p.name]; }
    else if (p.kind === 'bit' || p.kind === 'rbit') { st = BIT_STATS[p.code]; meta = META.bit[p.code]; }
    else if (p.kind === 'assist') { st = STATS['assist:' + p.code]; meta = META.assist[p.code]; }
    else if (p.kind === 'over') meta = META.over[p.code];
    if (st) p.stats = { atk: st[0], def: st[1], sta: st[2] };
    if (meta) p.meta = meta;
  }

  // ---------- Variants: every release of a part is its own colourway ----------
  // Colours of single loose parts inside a set, when the set name doesn't say. CX-20: Mall of Toys and BeysAndBricks both list
  // "WizardRod (Metal Coat: Blue)" and "HellsScythe (Version 2.0)".
  const EX_COLOR = { 'CX-20|tt:blade:wizard-rod': 'Metal coat blue' };
  // Photos of limited -00 releases from their BeybladeHub product pages (matched by name, colour and combo, 2026-12-21)
  const LIM_IMG = {
    'tt:p:bx-00-booster-dranzer-spiral-3-80t': 'combos/BXG-01/raw/BXG01',
    'tt:p:bx-00-booster-driger-slash-4-80p': 'combos/BXG-04/raw/BXG04',
    'tt:p:bx-00-booster-draciel-shield-7-60d': 'combos/BXG-11/raw/BXG11',
    'tt:p:bx-00-random-booster-lightning-l-drago-1-60f': 'combos/BXG-07/raw/01-set',
    'tt:p:bx-00-booster-rock-leone-6-80gn': 'combos/BXG20',
    'tt:p:bx-00-starter-xeno-xcalibur-3-60gf': 'combos/BXG13',
    'tt:p:bx-00-booster-dragoon-storm-4-60ra': 'combos/BXG-22/raw/01-main',
    'tt:p:bx-00-starter-storm-spriggan-2-70m': 'combos/BX-00-ss/raw/01',
    'tt:p:bx-00-starter-storm-pegasis-3-70ra': 'combos/BX-00-bxg47/raw/BXG47',
    'tt:p:ux-00-wyvern-hover-2-80gn': 'combos/UX00-wyvern-hover',
    'tt:p:ux-00-bison-burrow-db': 'combos/UX-00-bison-db/raw/BISON_01',
    'tt:p:ux-00-bison-burrow-db-metal-coat-white-dmm-last-prize': 'combos/UX-00-bison-db-white/raw/BISONW_01',
    'tt:p:ux-00-samurai-saber-5-60k-metal-coat-samurai-blue-japan-national-team': 'combos/BXG54-top',
    'tt:p:ux-00-booster-scorpio-spear-0-70z-metal-coat-magenta': 'combos/UX-00-bxg61/raw/BXG61_xzh',
    'tt:p:bx-00-gold-ver-prize-knight-shield-blade-metal-coat-gold': 'combos/BX-00-b4g3-2023/raw/01',
    'tt:p:bx-00-gold-ver-prize-ratchet-3-80-gold-ver': 'combos/BX-00-b4g3-2023/raw/01',
    'tt:p:bx-00-gold-ver-prize-bit-needle-gold-ver': 'combos/BX-00-b4g3-2023/raw/01',
    'tt:p:bx-00-booster-cobalt-drake-4-60f-metal-coat-blue': 'combos/BX-00-cobalt-drake-blue/raw/01',
    'tt:p:bx-00-booster-hells-scythe-4-60t-metal-coat-gold': 'combos/BX-00-bxg03/raw/BXG03_g7b',
    'tt:p:bx-00-g1-prize-dran-sword-3-60f-metal-coat-bronze': 'combos/BX-00-g1-2023-bronze/raw/g1_6',
    'tt:p:bx-00-g1-prize-dran-sword-3-60f-metal-coat-silver': 'combos/BX-00-g1-2023-silver/raw/g1_5',
    'tt:p:bx-00-g1-prize-dran-sword-3-60f-metal-coat-gold': 'combos/BX-00-g1-2023-gold/raw/g1_4',
    'tt:p:bx-00-b4-limited-dran-sword-3-60f-version-2-0': 'combos/BX-00-bxg49/raw/BXG49_00',
    'tt:p:bx-00-booster-dran-sword-3-60f-version-2-0': 'combos/BX-00-bxg49/raw/BXG49_00',
    'tt:p:bx-00-booster-hells-scythe-3-80f-sp-x-bey': 'combos/BX-00-hells-scythe-spx/raw/01',
    'tt:p:bx-00-booster-leon-claw-5-60p-metal-coat-gold': 'combos/BX-00-bxg05/raw/BXG05_9mx',
    'tt:p:bx-00-booster-shark-edge-5-60gf-metal-coat-blue': 'combos/BXG06',
    'tt:p:bx-00-booster-hells-chain-5-60ht-metal-coat-black': 'combos/BX-00-bxg08/raw/BXG08_vzx',
    'tt:p:bx-00-corocoro-dran-sword-blade-metal-coat-blue': 'combos/BX-00-dran-sword-blue-corocoro/raw/01',
    'tt:p:bx-00-bit-set-f-t-b-n-gold-black': 'combos/BX-00-bit01/raw/BXG_bit01_2ys',
    'tt:p:bx-00-bit-set-f-t-b-n-silver-white': 'combos/BX-00-bit02/raw/BX00_bit_silver_white_v3w',
    'tt:p:bx-00-starter-dran-dagger-2-80gp-metal-coat-black-giants-ver': 'combos/BX-00-bxg09/raw/BXG09_7hc',
    'tt:p:bx-00-booster-dranzer-spiral-3-80t-black-ver': 'combos/BX-00-bxg15/raw/BXG15_8yq',
    'tt:p:bx-00-starter-cobalt-dragoon-2-60c-metal-coat-black': 'combos/BX-00-bxg14/raw/BXG14_qx6',
    'tt:p:bx-00-booster-shinobi-knife-4-60lf-metal-coat-blue': 'combos/BX-00-shinobi-knife-blue/raw/01',
    'tt:p:bx-00-booster-cobalt-drake-4-60f-clear-ver': 'combos/BX-00-bxg23/raw/BXG23_nsp',
    'tt:p:bx-00-starter-phoenix-wing-9-60gf-metal-coat-black-tatsuya-kitani-ver': 'combos/BX-00-bxg35/raw/BXG35_4v6',
    'tt:p:bx-00-booster-shark-edge-2-60gp-metal-coat-black-fishing-spirits': 'combos/BX-00-shark-edge-tsurispi/raw/01',
    'tt:p:bx-00-booster-whale-wave-1-80gf-metal-coat-blue-fishing-spirits': 'combos/BX-00-whale-wave-tsurispi/raw/01',
    'tt:p:bx-00-starter-dran-sword-1-60v-metal-coat-black-j-league-ver': 'combos/BX-00-bxg52/raw/BXG52_qpv',
    'tt:p:bx-00-starter-cobalt-dragoon-9-60f-metal-coat-white-j-league-ver': 'combos/BX-00-bxg53/raw/BXG53_xrb',
    'tt:p:ux-00-booster-dran-buster-1-60a-metal-coat-red': 'combos/UX-00-dran-buster-red/raw/01',
    'tt:p:ux-00-gold-ver-prize-wizard-rod-blade-metal-coat-gold': 'combos/UX-00-b4g3-2024/raw/01',
    'tt:p:ux-00-gold-ver-prize-ratchet-5-70-gold-ver': 'combos/UX-00-b4g3-2024/raw/01',
    'tt:p:ux-00-gold-ver-prize-bit-disc-ball-gold-ver': 'combos/UX-00-b4g3-2024/raw/01',
    'tt:p:ux-00-dran-buster-1-60a-color-choice-booster': 'combos/UX-00-bxg31/raw/BXG31_e6p',
    'tt:p:ux-00-starter-dran-buster-1-60a-metal-coat-blue-fc-barcelona-ver': 'combos/UX-00-bxg18/raw/BXG18_96k',
    'tt:p:ux-00-booster-knight-mail-3-85bs-metal-coat-navy': 'combos/UX-00-bxg42/raw/BXG42_nzv',
    'tt:p:ux-00-booster-wyvern-hover-2-80gn-metal-coat-violet': 'combos/UX-00-dmm-wyvern-violet/raw/01',
    'tt:p:ux-00-booster-aero-pegasus-3-70a-red-ver': 'combos/BXG24-top',
    'tt:p:ux-00-starter-glory-valkyrie-lf-metal-coat-blue': 'combos/UX-00-bxg63/raw/BXG63_00',
    'tt:p:cx-00-valkyrie-volt-s4-70v': 'combos/CX00-valkyrievolt',
    'tt:p:cx-00-valkyrie-volt-s4-70v-gunmetal-ver': 'combos/CX-00-bxg65/raw/BXG65',
    'tt:p:cx-00-starter-tiga-rage-ft3-60t': 'combos/cx-00-tiga/raw/01',
    'tt:p:cx-00-evangelion-deck-set-collab': 'combos/CX-00-eva/raw/main',
    'tt:p:cx-00-leon-fang-t4-60a-red-ver': 'combos/CX-00-leon-fang-red/raw/01',
    'tt:p:cx-00-kid-hunt-k4-70tk': 'combos/CX-00-kidhunt/raw/KIDHUNT_01',
    'tt:p:cx-00-gold-ver-prize-perseus-dark-b-metal-coat-gold': 'combos/CX-00-b4g3-2025/raw/01',
    'tt:p:cx-00-gold-ver-prize-ratchet-6-80-gold-ver': 'combos/CX-00-b4g3-2025/raw/01',
    'tt:p:cx-00-gold-ver-prize-bit-wedge-gold-ver': 'combos/CX-00-b4g3-2025/raw/01',
    'tt:p:cx-00-prize-assist-blade-jaggy': 'combos/CX-00-assist-j-corocoro/raw/JAGGY_01_977',
    'tt:p:cx-00-starter-pegasus-blast-atr-metal-coat-red': 'combos/CX-00-bxg45/raw/BXG45_n73',
    'tt:p:cx-00-booster-wizard-arc-r4-55lo-metal-coat-black': 'combos/CX-00-bxg43/raw/BXG43_8xr',
    'tt:p:cx-00-booster-dran-brave-s6-60v-metal-coat-black': 'combos/BXG51-top',
    'tt:p:cx-00-booster-bucks-antlers-b2-60d-metal-coat-orange': 'combos/BXG81',
    'tt:p:cx-00-booster-hornet-fort-r7-60t-metal-coat-yellow': 'combos/BXG79',
    'tt:p:cx-00-booster-kraken-wriggle-s3-70o-metal-coat-blue': 'combos/BXG80',
    'tt:p:cx-00-booster-drake-brave-g4-70i-metal-coat-blue': 'combos/CX-00-bxh23/raw/BXH23',
    'tt:p:bx-00-custom-grip-clear-black-ver': 'accessories/BX-00-cg', 'tt:p:bx-00-xtreme-stadium-light-package-takara-tomy-mall': 'accessories/BXG-02',
    'tt:p:cx-00-starter-bahamut-blitz-bk1-50i-metal-coat-black': 'combos/CX-00-bxg64/raw/BXG64',
    'tt:p:bx-00-booster-cyclops-eye-7-55fb-metal-coat-green': 'combos/BX-00-bxg72/raw/BXG72', 'tt:p:ux-00-booster-meteor-dragoon-3-70j-metal-coat-orange': 'combos/UX-00-bxg76/raw/BXG76', 'tt:p:bx-00-string-launcher-white-gold': 'accessories/BXG-84',
  };
  // Accessory boxes, and the launcher / grip / stadium inside a set, from BeybladeHub's accessory page (alt text names colour and set, 2026-12-21)
  Object.assign(PROD_IMG, { 'BX-09': 'accessories/BX-09', 'BX-10': 'accessories/BX-10', 'BX-11': 'accessories/BX-11', 'BX-12': 'accessories/BX-12', 'BX-18': 'accessories/BX-18', 'BX-25': 'accessories/BX-25', 'BX-28': 'accessories/BX-28', 'BX-29': 'accessories/BX-29', 'BX-30': 'accessories/BX-30', 'BX-32': 'accessories/BX-32', 'BX-40': 'accessories/BX-40', 'BX-41': 'accessories/BX-41', 'BX-42': 'accessories/BX-42', 'BX-43': 'accessories/BX-43', 'BX-47': 'accessories/BX-47', 'BX-51': 'accessories/BX-51', 'BX-56': 'accessories/BX-56', 'BX-57': 'accessories/BX-57' });
  const XIMG = {
    'BX-01|launcher': 'combos/BX-01/raw/BX01_05',
    'BX-02|launcher': 'combos/BX-02/raw/BX02_05',
    'BX-03|launcher': 'combos/BX-03/raw/BX03_05',
    'BX-04|launcher': 'combos/BX-04/raw/BX04_05',
    'BX-15|launcher': 'combos/BX-15/raw/BX15_05',
    'BX-17|launcher': 'combos/BX-17/raw/BX17_05',
    'UX-01|launcher': 'combos/UX-01/raw/UX01_05',
    'UX-02|launcher': 'combos/UX-02/raw/UX02_05',
    'UX-04|launcher': 'combos/UX-04/raw/UX04_05',
    'UX-08|launcher': 'combos/UX-08/raw/UX08_05',
    'BX-37|launcher': 'combos/BX-37/raw/BX37_07',
    'CX-04|launcher': 'combos/CX-04/raw/CX04_04',
    'CX-01|launcher': 'combos/CX-01/raw/08',
    'CX-02|launcher': 'combos/CX-02/raw/08',
    'CX-09|launcher': 'combos/CX-09/raw/CX09_12',
    'CX-13|launcher': 'combos/CX-13/raw/09',
    'CX-14|launcher': 'combos/CX-14/raw/09',
    'BX-49|launcher': 'combos/BX-49/raw/06',
    'UX-17|launcher': 'combos/UX-17/raw/UX17_05',
    'UX-14|launcher': 'combos/UX-14/raw/UX14_05',
    'CX-07|launcher': 'combos/CX-07/raw/07',
    'UX-19|launcher': 'combos/UX-19/raw/UX19_06',
    'UX-22|launcher': 'combos/UX-22/raw/UX22_06',
    'BX-52|launcher': 'combos/BX-52/raw/BX52_05_z5m',
    'BX-07|launcher': 'combos/BX-07/raw/BX07_06',
    'BX-23|launcher': 'combos/BX-23/raw/BX23_05',
    'UX-11|launcher': 'combos/UX-11/raw/UX11_05',
    'UX-20|launcher': 'combos/UX-20/raw/UX20_04',
    'BX-34|launcher': 'combos/BX-34/raw/BX34_05',
    'UX-09|launcher': 'combos/UX-09/raw/UX09_05',
    'tt:p:bx-00-starter-dran-dagger-2-80gp-metal-coat-black-giants-ver|launcher': 'combos/BX-00-bxg09/raw/BXG09_06_7hc',
    'tt:p:ux-00-starter-dran-buster-1-60a-metal-coat-blue-fc-barcelona-ver|launcher': 'combos/UX-00-bxg18/raw/BXG18_05_96k',
    'tt:p:bx-00-starter-phoenix-wing-9-60gf-metal-coat-black-tatsuya-kitani-ver|launcher': 'combos/BX-00-bxg35/raw/BXG35_05_4v6',
    'tt:p:bx-00-starter-dran-sword-1-60v-metal-coat-black-j-league-ver|launcher': 'combos/BX-00-bxg52/raw/BXG52_05_qpv',
    'tt:p:bx-00-starter-cobalt-dragoon-9-60f-metal-coat-white-j-league-ver|launcher': 'combos/BX-00-bxg53/raw/BXG53_05_xrb',
    'tt:p:cx-00-starter-tiga-rage-ft3-60t|launcher': 'combos/cx-00-tiga/raw/12',
    'tt:p:cx-00-starter-bahamut-blitz-bk1-50i-metal-coat-black|launcher': 'combos/CX-00-bxg64/raw/BXG64_09',
    'tt:p:cx-00-starter-pegasus-blast-atr-metal-coat-red|launcher': 'combos/CX-00-bxg45/raw/BXG45_07_n73',
    'tt:p:cx-00-evangelion-deck-set-collab|launcher': 'combos/CX-00-eva/raw/22',
    'tt:p:ux-00-starter-glory-valkyrie-lf-metal-coat-blue|launcher': 'combos/UX-00-bxg63/raw/BXG63_04',
    'tt:p:bx-00-starter-cobalt-dragoon-2-60c-metal-coat-black|launcher': 'combos/BX-00-bxg14/raw/BXG14_05_qx6',
    'tt:p:bx-00-starter-xeno-xcalibur-3-60gf|launcher': 'accessories/bundled-hold-bxg-13',
    'BX-07|gear': 'combos/BX-07/raw/BX07_05',
    'CX-16|gear': 'combos/CX-16/raw/CX16_10',
    'BX-07|stadium': 'combos/BX-07/raw/BX07_07',
    'BX-17|stadium': 'combos/BX-17/raw/BX17_07',
    'UX-04|stadium': 'combos/UX-04/raw/UX04_07',
    'CX-04|stadium': 'combos/CX-04/raw/CX04_05',
    'CX-16|stadium': 'accessories/bundled-xtreme-stadium-cx-16',
    'BX-37|stadium': 'combos/BX-37/raw/BX37_02',
  };
  const PART_COLORS = window.PART_COLORS || {};
  C.variants = {};
  for (const prod of C.products) {
    const prodImg = prod.brand === 'tt' && LIM_IMG[prod.id] ? IMG + LIM_IMG[prod.id] + '.webp' : prod.brand === 'tt' && PROD_IMG[prod.code] ? IMG + PROD_IMG[prod.code] + '.webp' : '';
    prod.img = prodImg || (prod.beys[0] && C.parts[prod.beys[0].parts[0]]?.img) || '';
    prod.beys.forEach((bey, i) => {
      let img = '';
      if (prod.brand === 'tt' && BEY_IMG[`${prod.code}#${i}`]) img = IMG + BEY_IMG[`${prod.code}#${i}`] + '.webp';
      else if (prod.brand === 'tt' && PULL_IMG[prod.code]?.[i]) img = IMG + PULL_IMG[prod.code][i] + '.webp';
      else if (prod.random && prodImg && /-v0\d\.webp$/.test(prodImg)) img = prodImg.replace(/-v0\d\.webp$/, `-v0${i + 1}.webp`);
      bey.img = img || prodImg;
      for (const pid of bey.parts) {
        const vid = `${pid}@${prod.id}#${i}`;
        // Real part colour from the Available Colors sheet (colors.js) beats the whole-bey pull colour
        const real = PART_COLORS[`${/-00H?$/.test(prod.code) ? prod.id : prod.code}#${i}|${pid}`];
        const col = real || pullColor(prod, i);
        C.variants[vid] = { id: vid, part: pid, product: prod.id, bey: i, label: `${prod.code} · ${bey.name}`, img: bey.img || C.parts[pid].img, color: col.replace(/\?$/, ''), colorUnsure: /\?$/.test(col), partColor: !!real };
      }
    });
    // Loose parts (launchers, grips, prize parts) take their colour from the product name:
    // "Metal Coat: Gold", "(White Ver.)", "(Black×Green)"
    const coat = prod.name.match(/Metal Coat: ([^(]+?)\s*(\(|$)/), ver = prod.name.match(/\(([A-Z][a-z]+(?: [A-Z][a-z]+)?) Ver\.\)/), two = prod.name.match(/\(([A-Z][a-z]+)×([A-Z][a-z]+)\)/);
    const exColor = coat ? `Metal coat ${coat[1].trim().toLowerCase()}` : two ? `${two[1]} / ${two[2].toLowerCase()}` : ver ? ver[1] : '';
    prod.extra.forEach(pid => {
      const vid = `${pid}@${prod.id}#x`;
      const xi = prod.brand === 'tt' && (XIMG[`${prod.code}|${C.parts[pid].kind}`] || XIMG[`${prod.id}|${C.parts[pid].kind}`]);
      C.variants[vid] = { id: vid, part: pid, product: prod.id, bey: 'x', label: `${prod.code} · loose part`, img: xi ? IMG + xi + '.webp' : prodImg || C.parts[pid].img, color: EX_COLOR[`${prod.code}|${pid}`] || PART_COLORS[`${/-00H?$/.test(prod.code) ? prod.id : prod.code}#x|${pid}`] || exColor, partColor: !!PART_COLORS[`${/-00H?$/.test(prod.code) ? prod.id : prod.code}#x|${pid}`] };
    });
  }
  C.partVariants = {};
  for (const v of Object.values(C.variants)) (C.partVariants[v.part] = C.partVariants[v.part] || []).push(v);
  C.topBuilds = TOP_BUILDS;
  C.metaUpdated = 'Nov 30, 2026';

  // Creator picks: combos named in YouTube videos from Nov 2026 (video descriptions and chapter titles), plus older picks that still hold up
  C.picksUpdated = 'December 2026';
  C.creatorPicks = [
    { name: 'Croco Tread Weight Heavy 9-60 Metal Taper', src: 'Gengis Chad BBX · underused CX build, tested vs meta · Dec 27' },
    { name: 'Valkyrie Delta Peak Heavy 9-60 Narrow', src: 'Gengis Chad BBX · underused CX build, tested vs meta · Dec 27' },
    { name: 'Bahamut Blitz Break Heavy 1-50 Low Rush', src: 'Gengis Chad BBX · underused CX build, tested vs meta · Dec 27' },
    { name: 'Pegasus Blast Heavy 3-60 Jolt', src: 'LegendBlader Ronan · double elimination tournament deck · Dec 25' },
    { name: 'Silver Wolf 5-60 Ball', src: 'LegendBlader Ronan · double elimination tournament deck · Dec 25' },
    { name: 'Shark Scale 1-60 Kick', src: 'LegendBlader Ronan · double elimination tournament deck · Dec 25' },
    { name: 'Golem Rock 9-60 Free Ball', src: 'WILLY & GIGI · beginner 3v3 deck, also their finale deck · Dec 25' },
    { name: 'Phoenix Force Weight Heavy 3-60 Kick', src: 'HobbyTalk Haru Ren · favourite Phoenix Force combo · Dec 24' },
    { name: 'Phoenix Force Weight Wheel 9-60 Low Orb', src: 'HobbyTalk Haru Ren · favourite Phoenix Force combo · Dec 24' },
    { name: 'Phoenix Force Weight Assault 1-60 Low Point', src: 'HobbyTalk Haru Ren · favourite Phoenix Force combo · Dec 24' },
    { name: 'Emperor Blast Heavy 9-60 Free Ball', src: 'BeyXFamilyQC · 69-player tournament deck · Dec 23' },
    { name: 'Shark Scale 1-70 Low Rush', src: 'BeyXFamilyQC · 69-player tournament deck · Dec 23' },
    { name: 'Aero Pegasus 1-70 Rush', src: 'WILLY & GIGI · season finale deck · Dec 23' },
    { name: 'Shark Scale 7-60 Low Rush', src: 'WILLY & GIGI · season finale deck · Dec 23' },
    { name: 'Meteor Dragoon 7-60 Level', src: 'BeyMac · 24 wins, 5 losses over 4 tournaments · Dec 22' },
    { name: 'Sieg Superion 9-60 Kick', src: 'LeftSpinBeys · main since release, tested vs meta · Dec 20' },
    { name: 'Hells Scythe 2.0 3-60 Free Ball', src: 'jaxtyy · ranked tournament deck · Dec 18' },
    { name: 'Shark Scale 1-60 Narrow', src: 'jaxtyy · ranked tournament deck · Dec 18' },
    { name: 'Wizard Rod 1-60 Free Ball', src: 'Emperor Kaji · 80-player tournament deck · Dec 16' },
    { name: 'Shark Scale 9-60 Narrow', src: 'Emperor Kaji · 80-player tournament deck · Dec 16' },
  ];

  // Battle types for CX main/metal blades and a few blades, from BEYWATCH's type column
  const TYPE_FILL = {"tt:main:flame":"Stamina","tt:main:reaper":"Balance","tt:blade:horus-shatter":"Stamina","tt:main:fang":"Attack","tt:main:blast":"Attack","tt:main:brave":"Attack","tt:main:brush":"Attack","tt:main:arc":"Stamina","tt:main:dark":"Defense","tt:main:eclipse":"Balance","tt:main:hunt":"Stamina","tt:main:might":"Balance","tt:main:flare":"Defense","tt:metal:blitz":"Attack","tt:metal:fortress":"Defense","tt:metal:rage":"Stamina","tt:metal:delta":"Balance","tt:metal:whip":"Stamina","tt:main:volt":"Attack","tt:rblade:bison-burrow":"Stamina","tt:rblade:vanish-lucifer":"Defense","tt:metal:tread":"Defense","hb:metal:tread":"Defense","tt:metal:force":"Balance","hb:main:arc":"Stamina","hb:main:blast":"Attack","hb:main:fang":"Attack","hb:main:reaper":"Balance","hb:main:flame":"Stamina","hb:blade:stun-medusa":"Stamina","hb:metal:rage":"Stamina","hb:metal:blitz":"Attack","hb:main:might":"Balance","hb:main:courage":"Attack","tt:main:antlers":"Stamina","tt:main:fort":"Balance","tt:main:wriggle":"Stamina",
    "hb:main:dark":"Defense","hb:main:brush":"Attack","hb:main:fort":"Balance","hb:main:wriggle":"Stamina","hb:main:antler":"Stamina","hb:main:hunt":"Stamina",
    "hb:metal:delta":"Balance","hb:metal:whip":"Stamina","hb:metal:armor":"Defense","hb:metal:hurricane":"Balance","hb:blade:shatter-horus":"Stamina",
    "hb:rblade:cutter-shinobi":"Balance","hb:rblade:rampart-aegis":"Defense"};
  for (const [id, t] of Object.entries(TYPE_FILL)) if (C.parts[id] && !C.parts[id].type) C.parts[id].type = t;

  // Japanese release dates. Numbered codes: beycommunity.com product list, checked against beybxdb.com (BX-01 to UX-04 agree)
  // and toy-people.com / Mall of Toys for BX-52, BX-53, BX-54, UX-22 (Dec 2026). Limited -00 releases are keyed by product id,
  // matched by name to the beycommunity list; unmatched ones stay undated. Dragoon Storm booster: toy-people says 27 Dec 2025
  // (beycommunity lists 21 Mar 2025, which is the 25th Anniversary Set).
  // Official Japanese retail price (yen, tax included) from the Takara Tomy lineup pages, 22 Dec 2026. Prize-only items have none.
  C.msrp = {
    "tt:p:bx-01-starter-dran-sword-3-60f": 1980,
    "tt:p:bx-02-starter-hells-scythe-4-60t": 1980,
    "tt:p:bx-03-starter-wizard-arrow-4-80b": 1980,
    "tt:p:bx-04-starter-knight-shield-3-80n": 1980,
    "tt:p:bx-05-booster-wizard-arrow-4-80b": 1400,
    "tt:p:bx-06-booster-knight-shield-3-80n": 1400,
    "tt:p:bx-07-start-dash-set": 5720,
    "tt:p:bx-09-bey-battle-pass": 3300,
    "tt:p:bx-10-xtreme-stadium": 2750,
    "tt:p:bx-11-launcher-grip": 700,
    "tt:p:bx-12-3on3-deck-case": 990,
    "tt:p:bx-18-string-launcher": 990,
    "tt:p:bx-08-3on3-deck-set": 3960,
    "tt:p:bx-13-booster-knight-lance-4-80hn": 1400,
    "tt:p:bx-14-random-booster-vol-1": 1400,
    "tt:p:bx-15-starter-leon-claw-5-60p": 1980,
    "tt:p:bx-16-random-booster-viper-tail-select": 1400,
    "tt:p:bx-17-battle-entry-set": 6050,
    "tt:p:bx-19-booster-rhino-horn-3-80s": 1400,
    "tt:p:bx-20-dran-dagger-deck-set": 3960,
    "tt:p:bx-21-hells-chain-deck-set": 3960,
    "tt:p:bx-22-dran-sword-3-60f-entry-package": 1400,
    "tt:p:bx-23-starter-phoenix-wing-9-60gf": 2420,
    "tt:p:bx-24-random-booster-vol-2": 1400,
    "tt:p:bx-25-gear-case": 4000,
    "tt:p:bx-26-booster-unicorn-sting-5-60gp": 1400,
    "tt:p:bx-27-random-booster-sphinx-cowl-select": 1400,
    "tt:p:bx-28-string-launcher-white-ver": 990,
    "tt:p:bx-29-custom-grip-white-ver": 1100,
    "tt:p:bx-30-custom-grip-red-ver": 1100,
    "tt:p:bx-31-random-booster-vol-3": 1400,
    "tt:p:bx-32-wide-xtreme-stadium": 4400,
    "tt:p:bx-33-booster-weiss-tiger-3-60u": 1400,
    "tt:p:bx-34-starter-cobalt-dragoon-2-60c": 2321,
    "tt:p:bx-35-random-booster-vol-4": 1400,
    "tt:p:bx-36-random-booster-whale-wave-select": 1400,
    "tt:p:bx-37-double-xtreme-stadium-set": 8200,
    "tt:p:bx-38-booster-crimson-garuda-4-70tp": 1400,
    "tt:p:bx-39-random-booster-shelter-drake-select": 1400,
    "tt:p:bx-40-winder-launcher-l": 880,
    "tt:p:bx-41-rubber-custom-grip-gunmetal-ver": 1320,
    "tt:p:bx-42-rubber-custom-grip-blue-ver": 1320,
    "tt:p:bx-43-gear-case-white-ver": 4000,
    "tt:p:bx-44-booster-tricera-press-m-85bs": 1500,
    "tt:p:bx-45-booster-samurai-calibur-6-70m": 1500,
    "tt:p:bx-46-battle-entry-set": 7500,
    "tt:p:bx-47-string-launcher-l-red": 990,
    "tt:p:bx-48-random-booster-vol-9": 1600,
    "tt:p:bx-49-starter-dran-strike-4-50ff": 2200,
    "tt:p:bx-50-random-booster-vol-11": 1600,
    "tt:p:bx-51-string-launcher-black-green": 1100,
    "tt:p:bx-52-starter-luster-dragoon-6-60lc": 2300,
    "tt:p:bx-53-all-in-one-set": 7480,
    "tt:p:bx-56-string-launcher-l-white-violet": 1100,
    "tt:p:bx-57-3on3-deck-case-black-ver": 1100,
    "tt:p:bx-54-booster-sieg-superion-0-70lp": 1600,
    "tt:p:bx-55-random-booster-vol-12": 1600,
    "tt:p:bx-00-booster-driger-slash-4-80p": 1600,
    "tt:p:bx-00-booster-draciel-shield-7-60d": 1600,
    "tt:p:bx-00-random-booster-lightning-l-drago-1-60f": 1600,
    "tt:p:bx-00-booster-rock-leone-6-80gn": 1600,
    "tt:p:bx-00-starter-xeno-xcalibur-3-60gf": 3000,
    "tt:p:bx-00-booster-dragoon-storm-4-60ra": 1700,
    "tt:p:bx-00-starter-storm-spriggan-2-70m": 2300,
    "tt:p:bx-00-starter-storm-pegasis-3-70ra": 2620,
    "tt:p:bx-00-mammoth-tusk-2-80e-metal-coat-black": 1600,
    "tt:p:ux-00-samurai-saber-5-60k-metal-coat-samurai-blue-japan-national-team": 2500,
    "tt:p:ux-00-booster-scorpio-spear-0-70z-metal-coat-magenta": 1800,
    "tt:p:bx-00-booster-hells-scythe-4-60t-metal-coat-gold": 1600,
    "tt:p:bx-00-b4-limited-dran-sword-3-60f-version-2-0": 1600,
    "tt:p:bx-00-booster-leon-claw-5-60p-metal-coat-gold": 1600,
    "tt:p:bx-00-booster-shark-edge-5-60gf-metal-coat-blue": 1600,
    "tt:p:bx-00-booster-hells-chain-5-60ht-metal-coat-black": 1600,
    "tt:p:bx-00-bit-set-f-t-b-n-gold-black": 990,
    "tt:p:bx-00-starter-dran-dagger-2-80gp-metal-coat-black-giants-ver": 2400,
    "tt:p:bx-00-booster-dranzer-spiral-3-80t-black-ver": 1600,
    "tt:p:bx-00-starter-cobalt-dragoon-2-60c-metal-coat-black": 2420,
    "tt:p:bx-00-booster-cobalt-drake-4-60f-clear-ver": 1600,
    "tt:p:bx-00-starter-phoenix-wing-9-60gf-metal-coat-black-tatsuya-kitani-ver": 2400,
    "tt:p:bx-00-bit-set-f-t-b-n-silver-white": 990,
    "tt:p:bx-00-starter-dran-sword-1-60v-metal-coat-black-j-league-ver": 2500,
    "tt:p:bx-00-starter-cobalt-dragoon-9-60f-metal-coat-white-j-league-ver": 2500,
    "tt:p:bx-00-booster-dran-sword-3-60f-version-2-0": 1600,
    "tt:p:bx-00-custom-grip-clear-black-ver": 1200,
    "tt:p:bx-00-xtreme-stadium-light-package-takara-tomy-mall": 1980,
    "tt:p:ux-00-starter-dran-buster-1-60a-metal-coat-blue-fc-barcelona-ver": 2500,
    "tt:p:ux-00-booster-knight-mail-3-85bs-metal-coat-navy": 1800,
    "tt:p:ux-00-booster-aero-pegasus-3-70a-red-ver": 1600,
    "tt:p:ux-00-starter-glory-valkyrie-lf-metal-coat-blue": 2800,
    "tt:p:ux-01-starter-dran-buster-1-60a": 1980,
    "tt:p:ux-02-starter-hells-hammer-3-70h": 1980,
    "tt:p:ux-03-booster-wizard-rod-5-70db": 1400,
    "tt:p:ux-04-battle-entry-set-u": 6050,
    "tt:p:ux-05-random-booster-shinobi-shadow-select": 1400,
    "tt:p:ux-06-booster-leon-crest-7-60gn": 1400,
    "tt:p:ux-07-phoenix-rudder-deck-set": 4100,
    "tt:p:ux-08-starter-silver-wolf-3-80fb": 2080,
    "tt:p:ux-09-starter-samurai-saber-2-70l": 3300,
    "tt:p:ux-10-customize-set-u": 5700,
    "tt:p:ux-11-starter-impact-drake-9-60lr": 2420,
    "tt:p:ux-12-random-booster-vol-5": 1400,
    "tt:p:ux-13-booster-golem-rock-1-60un": 1400,
    "tt:p:ux-14-starter-scorpio-spear-0-70z": 2200,
    "tt:p:ux-15-shark-scale-deck-set": 4200,
    "tt:p:ux-16-random-booster-clock-mirage-select": 1400,
    "tt:p:ux-17-starter-meteor-dragoon-3-70j": 2300,
    "tt:p:ux-18-random-booster-vol-8": 1600,
    "tt:p:ux-19-starter-bullet-griffon-h": 2600,
    "tt:p:ux-20-starter-glory-valkyrie-lf": 2700,
    "tt:p:ux-21-hells-nether-deck-set": 4500,
    "tt:p:ux-22-starter-vanish-lucifer-ww": 2500,
    "tt:p:cx-01-starter-dran-brave-s6-60v": 2200,
    "tt:p:cx-02-starter-wizard-arc-r4-55lo": 2200,
    "tt:p:cx-03-booster-perseus-dark-b6-80w": 1600,
    "tt:p:cx-04-battle-entry-set-c": 6501,
    "tt:p:cx-05-random-booster-vol-6": 1600,
    "tt:p:cx-06-random-booster-fox-brush-select": 1600,
    "tt:p:cx-07-starter-pegasus-blast-atr": 2600,
    "tt:p:cx-08-random-booster-vol-7": 1600,
    "tt:p:cx-09-starter-sol-eclipse-d5-70tk": 2500,
    "tt:p:cx-10-booster-wolf-hunt-f0-60db": 1700,
    "tt:p:cx-11-emperor-might-deck-set": 5000,
    "tt:p:cx-12-booster-phoenix-flare-z9-80ww": 1700,
    "tt:p:cx-13-starter-bahamut-blitz-bk1-50i": 2200,
    "tt:p:cx-14-starter-knight-fortress-gv8-70un": 2200,
    "tt:p:cx-15-booster-ragna-rage-fe4-55y": 1600,
    "tt:p:cx-16-start-dash-set-c": 5650,
    "tt:p:cx-17-random-booster-vol-10": 1600,
    "tt:p:cx-18-random-booster-brachio-whip-select": 1600,
    "tt:p:cx-19-random-booster-croco-tread-select": 1600,
    "tt:p:cx-20-customize-set-c": 6600,
    "tt:p:cx-00-valkyrie-volt-s4-70v-gunmetal-ver": 1800,
    "tt:p:cx-00-starter-tiga-rage-ft3-60t": 2750,
    "tt:p:cx-00-evangelion-deck-set-collab": 7500,
    "tt:p:cx-00-starter-pegasus-blast-atr-metal-coat-red": 2700,
    "tt:p:cx-00-booster-wizard-arc-r4-55lo-metal-coat-black": 1800,
    "tt:p:cx-00-booster-dran-brave-s6-60v-metal-coat-black": 1800,
    "tt:p:cx-00-booster-bucks-antlers-b2-60d-metal-coat-orange": 1800,
    "tt:p:cx-00-booster-hornet-fort-r7-60t-metal-coat-yellow": 1800,
    "tt:p:cx-00-booster-kraken-wriggle-s3-70o-metal-coat-blue": 1800,
    "tt:p:cx-00-booster-drake-brave-g4-70i-metal-coat-blue": 1900,
    "tt:p:cx-00-starter-bahamut-blitz-bk1-50i-metal-coat-black": 2400,
    "tt:p:bx-00-booster-cyclops-eye-7-55fb-metal-coat-green": 1800,
    "tt:p:ux-00-booster-meteor-dragoon-3-70j-metal-coat-orange": 1800,
    "tt:p:bx-00-string-launcher-white-gold": 1200,
    "tt:p:bx-00-booster-dranzer-spiral-3-80t": 1600,
    "tt:p:ux-00-dran-buster-1-60a-color-choice-booster": 1600,
  };
  C.msrpRate = 110; // rupiah per yen, mid-market 22 Dec 2026 (Wise, Revolut, Pluang: 110 to 112)
  C.releases = { 'tt|BX-01': '2023-07-15', 'tt|BX-02': '2023-07-15', 'tt|BX-03': '2023-07-15', 'tt|BX-04': '2023-07-15', 'tt|BX-05': '2023-07-15', 'tt|BX-06': '2023-07-15', 'tt|BX-07': '2023-07-15', 'tt|BX-08': '2023-07-15', 'tt|BX-09': '2023-07-15', 'tt|BX-10': '2023-07-15', 'tt|BX-11': '2023-07-15', 'tt|BX-12': '2023-07-15', 'tt|BX-13': '2023-08-10', 'tt|BX-14': '2023-09-09', 'tt|BX-15': '2023-10-07', 'tt|BX-16': '2023-10-07', 'tt|BX-17': '2023-10-07', 'tt|BX-18': '2023-10-07', 'tt|BX-19': '2023-11-02', 'tt|BX-20': '2023-11-02', 'tt|BX-21': '2023-11-02', 'tt|BX-22': '2023-12-02', 'tt|BX-23': '2023-12-27', 'tt|BX-24': '2023-12-27', 'tt|BX-25': '2023-12-27', 'tt|BX-26': '2024-01-27', 'tt|BX-27': '2024-02-22', 'tt|BX-28': '2024-03-30', 'tt|BX-29': '2024-03-30', 'tt|BX-30': '2024-03-30', 'tt|UX-01': '2024-03-30', 'tt|UX-02': '2024-03-30', 'tt|UX-03': '2024-03-30', 'tt|BX-31': '2024-04-27', 'tt|UX-04': '2024-04-27', 'tt|UX-05': '2024-05-18', 'tt|BX-33': '2024-06-15', 'tt|BX-32': '2024-07-13', 'tt|BX-34': '2024-07-13', 'tt|BX-35': '2024-07-13', 'tt|UX-06': '2024-08-10', 'tt|UX-07': '2024-08-10', 'tt|BX-36': '2024-09-14', 'tt|BX-37': '2024-10-12', 'tt|UX-08': '2024-10-12', 'tt|BX-38': '2024-11-02', 'tt|UX-09': '2024-11-02', 'tt|UX-10': '2024-11-02', 'tt|UX-11': '2024-12-28', 'tt|UX-12': '2024-12-28', 'tt|UX-13': '2025-01-25', 'tt|BX-39': '2025-02-15', 'tt|BX-40': '2025-03-29', 'tt|BX-41': '2025-03-29', 'tt|BX-42': '2025-03-29', 'tt|BX-43': '2025-03-29', 'tt|CX-01': '2025-03-29', 'tt|CX-02': '2025-03-29', 'tt|CX-03': '2025-03-29', 'tt|CX-04': '2025-03-29', 'tt|CX-05': '2025-04-26', 'tt|UX-14': '2025-04-26', 'tt|CX-06': '2025-05-17', 'tt|BX-44': '2025-06-28', 'tt|CX-07': '2025-07-19', 'tt|CX-08': '2025-07-19', 'tt|BX-45': '2025-08-09', 'tt|UX-15': '2025-08-09', 'tt|CX-09': '2025-09-27', 'tt|BX-46': '2025-10-11', 'tt|BX-47': '2025-10-11', 'tt|UX-16': '2025-10-11', 'tt|CX-10': '2025-11-01', 'tt|CX-11': '2025-11-01', 'tt|UX-17': '2025-12-27', 'tt|UX-18': '2025-12-27', 'tt|CX-12': '2026-01-24', 'tt|BX-48': '2026-02-14', 'tt|CX-13': '2026-03-28', 'tt|CX-14': '2026-03-28', 'tt|CX-15': '2026-03-28', 'tt|CX-16': '2026-03-28', 'tt|CX-17': '2026-04-25', 'tt|UX-19': '2026-04-25', 'tt|BX-49': '2026-05-16', 'tt|BX-51': '2026-06-13', 'tt|CX-18': '2026-06-13', 'tt|BX-50': '2026-07-11', 'tt|UX-20': '2026-07-11', 'tt|UX-21': '2026-08-08', 'tt|CX-19': '2026-09-12', 'tt|BX-52': '2026-10-10', 'tt|BX-53': '2026-10-10', 'tt|BX-56': '2026-10-10', 'tt|BX-54': '2026-11-21', 'tt|CX-20': '2026-11-21', 'tt|BX-55': '2026-12-26', 'tt|UX-22': '2026-12-26',
    'tt:p:bx-00-booster-dranzer-spiral-3-80t': '2023-07-15', 'tt:p:bx-00-booster-dranzer-spiral-3-80t-black-ver': '2023-07-15', 'tt:p:bx-00-booster-hells-scythe-4-60t-metal-coat-gold': '2023-09-11', 'tt:p:bx-00-booster-cobalt-drake-4-60f-metal-coat-blue': '2023-09-14', 'tt:p:bx-00-corocoro-phoenix-feather-blade': '2023-12-15', 'tt:p:bx-00-booster-hells-scythe-3-80f-sp-x-bey': '2024-01-27', 'tt:p:bx-00-booster-leon-claw-5-60p-metal-coat-gold': '2024-02-22', 'tt:p:bx-00-booster-shark-edge-5-60gf-metal-coat-blue': '2024-03-23', 'tt:p:ux-00-booster-dran-buster-1-60a-metal-coat-red': '2024-04-15', 'tt:p:bx-00-booster-driger-slash-4-80p': '2024-04-27', 'tt:p:bx-00-booster-hells-chain-5-60ht-metal-coat-black': '2024-05-16', 'tt:p:bx-00-corocoro-dran-sword-blade-metal-coat-blue': '2024-06-14', 'tt:p:ux-00-aero-pegasus-3-70a': '2024-07-30', 'tt:p:ux-00-booster-aero-pegasus-3-70a-red-ver': '2024-07-30', 'tt:p:bx-00-starter-dran-dagger-2-80gp-metal-coat-black-giants-ver': '2024-08-03', 'tt:p:bx-00-starter-cobalt-dragoon-2-60c-metal-coat-black': '2024-08-31', 'tt:p:bx-00-random-booster-lightning-l-drago-1-60f': '2024-09-14', 'tt:p:bx-00-booster-shinobi-knife-4-60lf-metal-coat-blue': '2024-11-14', 'tt:p:bx-00-booster-phoenix-wing-9-80db-bladers-select': '2024-11-18', 'tt:p:bx-00-booster-cobalt-drake-4-60f-clear-ver': '2024-11-28', 'tt:p:bx-00-mammoth-tusk-2-80e-metal-coat-black': '2024-12-27', 'tt:p:bx-00-booster-draciel-shield-7-60d': '2024-12-28', 'tt:p:ux-00-starter-dran-buster-1-60a-metal-coat-blue-fc-barcelona-ver': '2025-01-25', 'tt:p:bx-00-croc-crunch-2-60q': '2025-02-05', 'tt:p:ux-00-booster-samurai-saber-2-70l-metal-coat-orange': '2025-02-15', 'tt:p:bx-00-starter-phoenix-wing-9-60gf-metal-coat-black-tatsuya-kitani-ver': '2025-03-15', 'tt:p:bx-00-starter-xeno-xcalibur-3-60gf': '2025-03-29', 'tt:p:cx-00-booster-dran-arc-s2-70k-metal-coat-blue': '2025-06-13', 'tt:p:bx-00-booster-samurai-steel-5-70gf': '2025-06-15', 'tt:p:cx-00-booster-valkyrie-volt-s4-70v-metal-coat-gold': '2025-07-17', 'tt:p:cx-00-valkyrie-volt-s4-70v': '2025-07-17', 'tt:p:cx-00-valkyrie-volt-s4-70v-gunmetal-ver': '2025-07-17', 'tt:p:ux-00-booster-knight-mail-3-85bs-metal-coat-navy': '2025-07-17', 'tt:p:bx-00-booster-rock-leone-6-80gn': '2025-07-19', 'tt:p:cx-00-starter-pegasus-blast-atr-metal-coat-red': '2025-08-03', 'tt:p:cx-00-booster-wizard-arc-r4-55lo-metal-coat-black': '2025-08-09', 'tt:p:ux-00-booster-wyvern-hover-2-80gn-metal-coat-violet': '2025-10-24', 'tt:p:ux-00-wyvern-hover-2-80gn': '2025-10-24', 'tt:p:cx-00-leon-fang-t4-60a-red-ver': '2025-11-13', 'tt:p:bx-00-booster-dragoon-storm-4-60ra': '2025-12-27', 'tt:p:ux-00-booster-orochi-cluster-6-60lf': '2026-01-21', 'tt:p:bx-00-booster-shark-edge-2-60gp-metal-coat-black-fishing-spirits': '2026-02-18', 'tt:p:bx-00-starter-storm-spriggan-2-70m': '2026-03-28', 'tt:p:cx-00-booster-bucks-antlers-b2-60d-metal-coat-orange': '2026-07-09', 'tt:p:cx-00-booster-drake-brave-g4-70i-metal-coat-blue': '2026-07-09', 'tt:p:cx-00-booster-hornet-fort-r7-60t-metal-coat-yellow': '2026-07-09', 'tt:p:cx-00-booster-kraken-wriggle-s3-70o-metal-coat-blue': '2026-07-09', 'tt:p:bx-00-starter-storm-pegasis-3-70ra': '2026-07-11', 'tt:p:cx-00-starter-tiga-rage-ft3-60t': '2026-09-12', 'tt:p:bx-00-string-launcher-green-ver': '2026-10-23', 'tt:p:ux-00-bison-burrow-db': '2026-10-23', 'tt:p:ux-00-bison-burrow-db-metal-coat-white-dmm-last-prize': '2026-10-23' };
  const now = new Date().toISOString().slice(0, 10);
  for (const p of C.products) { const r = C.releases[p.id] || (/-00$/.test(p.code) ? null : C.releases[p.brand + '|' + p.code]); if (r) p.released = r; if (r && r > now) p.upcoming = r; }
  for (const part of Object.values(C.parts)) {
    const prods = (part.products || []).map(id => C.products.find(x => x.id === id)).filter(Boolean);
    if (prods.length && prods.every(x => x.upcoming)) part.upcoming = prods.map(x => x.upcoming).sort()[0];
  }

  // Accessory photos: the Takara Tomy release photo of the standalone accessory, else of the first set with it
  for (const part of Object.values(C.parts)) {
    if (!part.acc || part.img) continue;
    const prods = (part.products || []).map(id => C.products.find(x => x.id === id)).filter(Boolean);
    const pick = prods.find(x => x.acc && /^(BX|UX|CX)-\d{2}$/.test(x.code) && !x.code.endsWith('00')) || prods.find(x => /^(BX|UX|CX)-\d{2}$/.test(x.code) && !x.code.endsWith('00'));
    if (pick) part.img = `https://beyblade.takaratomy.co.jp/beyblade-x/lineup/_image/${pick.code.replace('-', '')}_list.png`;
  }
  // Hasbro launchers and grips look like the Takara Tomy ones: reuse that photo
  for (const part of Object.values(C.parts)) if (part.brand === 'hb' && part.acc && !part.img) part.img = C.parts[part.id.replace(/^hb:/, 'tt:')]?.img || '';
  // Products with no photo of their own fall back to their first part with one
  for (const prod of C.products) if (!prod.img) prod.img = [...prod.beys.flatMap(b => b.parts), ...prod.extra].map(id => C.parts[id]?.img).find(Boolean) || '';
})();
