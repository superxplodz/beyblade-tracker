const C=require('./load.js'), D=require(process.cwd()+'/sheet.json'), fs=require('fs');
const cz=s=>s.toLowerCase().replace(/ v2$/,' 2.0').replace(/[^a-z0-9.]+/g,'');
const SHEETK={'Lock Chips':['lock'],'Over Blades':['over'],'Blades':['blade','rblade','main','metal'],'Assist Blades':['assist'],'Ratchets':['ratchet'],'Bits':['bit','rbit']};
const ALIAS_HB={'gloryvalkyrie':'gloryvalkerion','incendio':'hells','mrfantastic':'misterfantastic','drdoom':'doctordoom','ifullnameunknown':'i'};
const ALIAS={'yeilding':'yielding','discspike':'diskspike','supresssuperion':'suppresssuperion','diskball':'discball','lightningldragouppermode':'lightningldrago','lightningldragorapidhitmode':'lightningldrago','crococrunch':'croccrunch'};
const FIXCOL={Megenta:'Magenta',Cear:'Clear',Chartruese:'Chartreuse',ornage:'orange',Ornage:'Orange'};
// Sheet typos: [part name, wrong release, right release]
const FIXREL=[['SharkEdge',/^CX-14-(\d)/,'BX-14-$1'],['Quake',/UX-31/g,'BX-31'],['Rush',/^BX-34-5$/,'BX-35-4'],['Trans Point',/^BX-37$/,'BX-38'],['SamuraiSaber',/^BX-17-3$/,'CX-17-3']];
const sheetRows=[]; // {brand,pids,key or text,col}
const unmatched=[];
for(const [brand,pre] of [['tt','TT '],['hb','Hasbro ']]){
  const parts=Object.values(C.parts).filter(p=>p.brand===brand);
  for(const [sk,kinds] of Object.entries(SHEETK)) for(const b of D[pre+sk]||[]){
    const pn=p=>cz(p.name.replace(/\s*\(metal\)$/i,''));
    let ps=[];
    for(let n of b.name.split('/').map(cz)){
      n=(brand==='hb'&&ALIAS_HB[n])||ALIAS[n]||n;
      let q=parts.filter(p=>kinds.includes(p.kind)&&pn(p)===n);
      if(!q.length) q=parts.filter(p=>kinds.includes(p.kind)&&(pn(p).replace(/\./g,'')===n.replace(/\./g,'')||p.id.split(':')[2].replace(/-/g,'')===n));
      ps.push(...q);
    }
    if(!ps.length){unmatched.push(brand+' '+b.name);continue;}
    for(const r of b.rel){
      let cols=[...new Set(r.colors.map(c=>c.split(' ').map(w=>FIXCOL[w]||w).join(' ')))];
      if(!cols.length) continue;
      const col=cols.map((c,i)=>i?c.toLowerCase():c).join(' / ');
      let rel=r.release; for(const [nm,re,to] of FIXREL) if(nm===b.name) rel=rel.replace(re,to);
      const codes=[...rel.matchAll(/\b([BUC]X[A-Z]?)-(\d\d)(?:-0?(\d+))?/g)].map(m=>[m[1]+'-'+m[2],m[3]?m[3]-1:null])
        .concat(brand==='hb'?[...rel.matchAll(/\b([A-Z]\d{4})(?:-0?(\d+))?\b/g)].map(m=>[m[1],m[2]?m[2]-1:null]):[]);
      sheetRows.push({brand,pids:ps.map(p=>p.id),rel,codes:codes.filter(c=>!/-00$/.test(c[0])),col,name:b.name});
    }
  }
}
const OUT={}, how={};
const prodsBy={}; for(const p of C.products) (prodsBy[p.brand+'|'+p.code]=prodsBy[p.brand+'|'+p.code]||[]).push(p);
const kk=(prod,i,pid)=>`${/-00H?$/.test(prod.code)?prod.id:prod.code}#${i}|${pid}`;
// pass 1: direct hits; pass 2: unique leftover pull
const pending=[];
for(const r of sheetRows) for(const [code,j] of r.codes) for(const prod of prodsBy[r.brand+'|'+code]||[]) for(const pid of r.pids){
  const has=prod.beys.map((b,i)=>b.parts.includes(pid)?i:-1).filter(i=>i>=0);
  if(!has.length) continue;
  if(j==null){ for(const i of has) if(!OUT[kk(prod,i,pid)]){OUT[kk(prod,i,pid)]=r.col;how[kk(prod,i,pid)]=r.rel;} }
  else if(has.includes(j)) { OUT[kk(prod,j,pid)]=r.col; how[kk(prod,j,pid)]=r.rel; }
  else pending.push([prod,pid,has,r]);
}
for(const [prod,pid,has,r] of pending){ const free=has.filter(i=>!OUT[kk(prod,i,pid)]); if(free.length===1){OUT[kk(prod,free[0],pid)]=r.col;how[kk(prod,free[0],pid)]=r.rel+' (renumbered)';} }
// -00 limited releases: pick one sheet release for the bey's main piece, then use that release for every part
const STOP=new Set('the and ver ver. version prize booster starter set app present tbd collab edition coat metal random bey color colour choice lottery'.split(' '));
const toks=s=>new Set((s.toLowerCase().replace(/\bj\.?\s?league\b/g,'jleague').replace(/l-drago/g,'ldrago').match(/\bg[1-3]\b|[a-z0-9]{3,}/g)||[]).filter(w=>!STOP.has(w)));
const lim=[];
for(const prod of C.products.filter(p=>/-00$/.test(p.code))) prod.beys.forEach((bey,i)=>{
  const main=bey.parts.find(p=>/:(blade|rblade|lock):/.test(p)); if(!main) return;
  const nameW=new Set(bey.parts.flatMap(p=>C.parts[p].name.toLowerCase().match(/[a-z0-9]{3,}/g)||[]));
  const pt=new Set([...toks(prod.name)].filter(w=>!nameW.has(w)&&(!/\d/.test(w)||/^g[1-3]$/.test(w))&&!/^(black|white|red|blue|gold|silver|bronze|navy|orange|violet|magenta|yellow|green|pink|purple|gunmetal|clear)$/.test(w)));
  const X=(prod.name.match(/Metal Coat: ([A-Za-z]+)/)||prod.name.match(/\(([A-Z][a-z]+) Ver\.\)/)||[])[1];
  let cands=sheetRows.filter(r=>r.brand===prod.brand&&r.pids.includes(main)&&!r.codes.length);
  if(X) cands=cands.filter(r=>r.col.toLowerCase().startsWith(X.toLowerCase()));
  const sc=cands.map(r=>({r,s:[...toks(r.rel)].filter(w=>pt.has(w)).length})).sort((a,b)=>b.s-a.s);
  let pick=null, guess=false;
  if(sc.length&&sc[0].s>0&&(sc.length===1||sc[0].s>sc[1].s)) pick=sc[0].r;
  else if(X&&sc.length===1&&!pt.size){ pick=sc[0].r; guess=true; }
  if(!pick) return;
  const R=toks(pick.rel);
  for(const pid of bey.parts){
    const rows=sheetRows.filter(r=>r.brand===prod.brand&&r.pids.includes(pid)&&!r.codes.length);
    let row=rows.find(r=>r.rel===pick.rel);
    if(!row){const s2=rows.map(r=>{const t=toks(r.rel);const sh=[...t].filter(w=>R.has(w)).length;return {r,j:sh/Math.max(1,new Set([...t,...R]).size)};}).sort((a,b)=>b.j-a.j);if(s2.length&&s2[0].j>=0.5&&(s2.length===1||s2[0].j>s2[1].j))row=s2[0].r;}
    if(row){OUT[kk(prod,i,pid)]=row.col;how[kk(prod,i,pid)]=row.rel;lim.push(prod.name+' | '+C.parts[pid].name+' <= '+row.rel+' = '+row.col);}
  }
});
fs.writeFileSync('lim.txt',lim.join('\n'));
// ---- Loose parts and accessories in a set (variant bey "x") ----
const xk=(prod,pid)=>`${/-00H?$/.test(prod.code)?prod.id:prod.code}#x|${pid}`;
const codesOf=(rel,brand)=>[...rel.matchAll(/\b([BUC]X[A-Z]?)-(\d\d)\b/g)].map(m=>m[1]+'-'+m[2]).concat(brand==='hb'?[...rel.matchAll(/\b([A-Z]\d{4})\b/g)].map(m=>m[1]):[]);
const lc=c=>c.map((x,i)=>i?x.toLowerCase():x).join(' / ');
const fixc=c=>[...new Set(c.map(x=>x.split(' ').map(w=>FIXCOL[w]||w).join(' ')))];
// sheet accessory name -> [our part name, winder sheet name]
const ACC={tt:{'Winder Launcher R':['Winder Launcher','Winder'],'String Launcher R':['String Launcher'],'Launcher Grip':['Launcher Grip'],'Xtreme Stadium':['Xtreme Stadium'],
  'Battlepass':['Bey Battle Pass'],'3on3 Deck Case':['3on3 Deck Case|3on3 Deck Case (Black)'],'Gear Case':['Gear Case'],'Xtreme Stadium Wide Ver.':['Wide Xtreme Stadium'],
  'String Launcher L':['String Launcher L (left spin)'],'Double Xtreme Stadium':['Double Xtreme Stadium'],'Winder Launcher L':['Winder Launcher L','Dragon Winder'],
  'Infinity Stadium':['Infinity Stadium'],'Beyblade Storage Box':['Storage Box (Evangelion)'],'Hold Launcher':['Long Winder Launcher','Long Winder']},
  hb:{'Entry Launcher R':['Ripcord Launcher|Entry Launcher','Entry Winder'],'Winder Launcher R':['Winder Launcher','Winder'],'String Launcher R':['String Launcher'],
  'String Launcher L':['String Launcher L (left spin)'],'Left String Launcher':['String Launcher L (left spin)'],'Hasbro Xtreme Stadium':['Beystadium'],'Original Bucket Stadium':['Beystadium'],
  'Bucket Stadium 26':['Beystadium'],'Tournament Stadium':['Tournament Beystadium'],'Clash and Carry Stadium':['Clash and Carry Stadium'],'Drop Attack Stadium':['Drop Attack Stadium'],
  'Sneak Attack Stadium':['Sneak Attack Beystadium'],'Infinity Rail Beystadium':['Infinity Rail Beystadium'],'Launcher Grip':['Custom Grip']}};
// Long Winder Launchers use the Winder Launcher R body with a long winder
const LONGW={tt:['Winder Launcher R','Long Winder']};
const accRows=[];
for(const brand of ['tt','hb']){
  const sh=D[(brand==='tt'?'TT ':'Hasbro ')+'Launchers and Accessories']||[];
  const byName=Object.fromEntries(sh.map(b=>[b.name,b]));
  const winders=(wn,prod)=>{const b=byName[wn];if(!b)return [];return b.rel.filter(r=>matchRel(r.release,prod,brand)).map(r=>fixc(r.colors)[0]).filter(Boolean);};
  for(const [sn,[ours,wn]] of Object.entries(ACC[brand])){ const b=byName[sn]; if(!b) continue;
    for(const nm of ours.split('|')){ const pid=Object.values(C.parts).find(p=>p.brand===brand&&p.name===nm)?.id; if(pid) accRows.push({brand,pid,b,wn,byName,winders}); } }
  if(brand==='tt'){ const pid='tt:launcher:long-winder-launcher'; accRows.push({brand,pid,b:byName['Winder Launcher R'],wn:'Long Winder',byName,winders}); }
}
function matchRel(rel,prod,brand){
  if(!/-00H?$/.test(prod.code)) return codesOf(rel,brand).includes(prod.code);
  if(!/-00/.test(rel)&&!/mall|corocoro|barcelona|league|kitani|evangelion|ultraman|giants/i.test(rel)) return false;
  const pt=toks(prod.name), rt=toks(rel); return [...rt].some(w=>pt.has(w)&&!/^(stadium|launcher|winder|xtreme|starter|deck)$/.test(w));
}
const xmiss=[];
for(const prod of C.products) for(const pid of prod.extra||[]){
  const part=C.parts[pid]; let col='';
  if(/launcher|stadium|gear/.test(part.kind)){
    const rows=accRows.filter(a=>a.pid===pid);
    const cols=[];
    for(const a of rows) for(const r of a.b.rel) if(matchRel(r.release,prod,a.brand)){
      let c=lc(fixc(r.colors)); const w=a.wn?a.winders(a.wn,prod):[];
      if(w.length===1) c+=`, ${w[0].toLowerCase()} winder`;
      if(!cols.includes(c)) cols.push(c);
    }
    if(pid==='tt:launcher:long-winder-launcher'&&!cols.length) {}
    col=cols.slice(0,2).join(' or ');
  } else {
    // a real part sold loose in a set (Customize Sets, prizes, bonus bits)
    const X=(prod.name.match(/Metal Coat: ([A-Za-z]+)/)||prod.name.match(/\(([A-Z][a-z]+)(?: Ver\.|×)/)||[])[1];
    let rows=sheetRows.filter(r=>r.brand===prod.brand&&r.pids.includes(pid));
    let hit=rows.filter(r=>r.codes.some(([c,j])=>c===prod.code&&j==null));
    if(!hit.length&&/-00H?$/.test(prod.code)){
      let rr=rows.filter(r=>!r.codes.length); if(X) rr=rr.filter(r=>r.col.toLowerCase().startsWith(X.toLowerCase()));
      const pt=new Set([...toks(prod.name)].filter(w=>!/\d/.test(w)&&!(part.name.toLowerCase().includes(w))&&w!==String(X).toLowerCase()));
      const sc=rr.map(r=>({r,s:[...toks(r.rel)].filter(w=>pt.has(w)).length})).sort((a,b)=>b.s-a.s);
      if(sc.length&&sc[0].s>0&&(sc.length===1||sc[0].s>sc[1].s)) hit=[sc[0].r]; else if(X&&sc.length===1) hit=[sc[0].r];
    }
    if(hit.length===1) col=hit[0].col;
  }
  if(col){ OUT[xk(prod,pid)]=col; how[xk(prod,pid)]='accessory'; } else xmiss.push(prod.brand+' '+prod.code+' | '+prod.name+' | '+part.name);
}
fs.writeFileSync('xmiss.txt',xmiss.join('\n'));
console.log('extras missing',xmiss.length);
// coverage
let tot=0,hit=0;const miss=[];
for(const prod of C.products) prod.beys.forEach((b,i)=>b.parts.forEach(pid=>{tot++; if(OUT[kk(prod,i,pid)])hit++; else miss.push(prod.brand+' '+prod.code+'#'+i+' '+pid+' ('+prod.name+')');}));
fs.writeFileSync('miss2.txt',miss.join('\n'));
fs.writeFileSync('out.json',JSON.stringify({OUT,how}));
console.log({tot,hit,limited:lim.length},'\nunmatched',unmatched.join(', '));
// Write ../../colors.js
const keys=Object.keys(OUT).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
fs.writeFileSync(__dirname+'/../../colors.js','// Real colour of each part in each release, from Fabel\'d Beyblades "Beyblade X Available Colors" sheet\n// (photo-checked by the community; colour names only, no images). Key: <code or -00 product id>#<bey index>|<part id>.\n// Values list the main colour first. Rebuild: python3 scripts/colors/parse.py <sheet export> && node scripts/colors/build.js\nwindow.PART_COLORS = {\n'+keys.map(k=>'  '+JSON.stringify(k)+': '+JSON.stringify(OUT[k])+',').join('\n')+'\n};\n');
