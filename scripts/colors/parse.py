import csv, io, json, re, sys
txt = open(sys.argv[1], encoding='utf8').read()
sheets = {}
for part in re.split(r'^## Sheet name: ', txt, flags=re.M)[1:]:
    name, body = part.split('\n', 1)
    sheets[name.strip()] = list(csv.reader(io.StringIO(body)))
out = {}
for sname, rows in sheets.items():
    if sname == 'Credits': continue
    blocks = []; cur = None
    for r in rows:
        if not r: continue
        if r[0] in ('Name',) or (len(r) > 1 and 'Ko-Fi' in r[1] and not r[0]): continue
        if r[0].strip():
            cur = {'name': r[0].strip(), 'rows': [r]}; blocks.append(cur)
        elif cur: cur['rows'].append(r)
    res = []
    for b in blocks:
        first = b['rows'][0]; n = len(first)
        rel = []
        for k in range(1, max(len(x) for x in b['rows']), 3):
            r_ = first[k+2].strip() if k+2 < len(first) else ''
            img = first[k].strip() if k < len(first) else ''
            cols = [x[k+1].strip() for x in b['rows'] if k+1 < len(x) and x[k+1].strip()]
            if r_ or cols: rel.append({'release': r_, 'colors': cols, 'soon': 'SOON' in img})
        res.append({'name': b['name'], 'rel': rel})
    out[sname] = res
json.dump(out, open('sheet.json', 'w'), indent=0, ensure_ascii=False)
for s, r in out.items(): print(s, len(r), sum(len(x['rel']) for x in r))
