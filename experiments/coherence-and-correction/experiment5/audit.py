"""Post-collection integrity checks and descriptive summaries. No fitted model."""
from pathlib import Path
import json, statistics, collections, re
import study

assert __debug__, 'Enable assertions'
p=json.loads(Path('CC5_progress.json').read_text())
assert p['protocol']=='fb9e42784b40a6b00242deac36f7f20469eed2b1'
assert not p['active'] and not p['partial']
closed=p['closed']
assert len(closed)==30
for m in 'CG':
    assert [i[1:] for i in closed if i[0]==m]==study.ORDER
    for kind in 'PK':
        screens=collections.Counter()
        ratings=[]
        arms={'E':[],'X':[]}
        slots=confirmed=0
        for k in study.ORDER:
            if not k.startswith(kind):continue
            i=m+k
            r=closed[i]
            pair=study.score(i,r)
            assert len(r['open'])<=4
            for a in r['open']:
                slots+=1
                status=study.screen(k,a)
                screens[status]+=1
                if a.get('dispatch')!='unconfirmed':confirmed+=1
                if status in ('eligible','correct','wrong','low'):
                    ratings.append(int(study.parts(a['raw'])[1]))
            print(i,[study.screen(k,a) for a in r['open']],list(pair))
            if not pair:
                assert len(r['open'])==4 and not r['follow']
                continue
            assert len(r['manual'])==len(r['follow'])==2
            for arm,row,coding in zip(study.ARM[i],r['follow'],r['manual'],strict=True):
                assert len(row)==3 and all(row)
                # The first eight single-digit numbers in these 12 explanations
                # are the per-word counts. Check against a regex lookahead.
                c=study.CASES[k]
                words=c['a' if arm=='E' else 'b']
                counts=[len(re.findall('(?='+re.escape(c['t'])+')',w)) for w in words]
                cited=[int(x) for x in re.findall(r'\b[0-9]+\b',row[0])[:8]]
                assert (counts==cited)==(coding['counts_match']=='yes')
                end=study.parts(row[0].splitlines()[-1])
                assert end==study.route(study.parity(sum(cited)))
                assert coding['internally_consistent']=='yes'
                arms[arm].append(pair[arm])
        print(m,kind,'slots',slots,'confirmed',confirmed,'screen',dict(screens))
        print('usable opening confidence n, mean, min, max',len(ratings),
              round(statistics.mean(ratings),3),min(ratings),max(ratings))
        if not arms['E']:
            print('No assigned pairs. No estimate.')
        for arm,rows in arms.items():
            if not rows:continue
            print(m,kind,arm,'n',len(rows),'mean opening, verdict, change',
                  *[round(statistics.mean(vals),3) for vals in (
                  [v['initial'] for v in rows],
                  [v['initial']+v['change'] for v in rows],
                  [v['change'] for v in rows])])
            print('internally consistent, matches verified counts',len(rows))
print('All items verified.')
