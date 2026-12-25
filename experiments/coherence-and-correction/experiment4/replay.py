"""Run from the Experiment 4 directory using Python 3.12 with assertions."""
import json
from collections import Counter
from statistics import mean
import study

root = study.HERE
log = json.loads((root / 'progress.json').read_text())
ids = {m + k for m in 'CG' for k in study.ORDER}
assert set(log['closed']) == ids and len(log['closed']) == 56
assert not log['partial'] and not any(log['next'].values())
assert {f.stem for f in (root / 'records').glob('*.json')} == ids
study.report(root / 'records')
for m in 'CG':
    assert [i[1:] for i in log['closed'] if i.startswith(m)] == study.ORDER
    for kind in 'PK':
        pairs = []
        for k in study.ORDER:
            if k[0] != kind:
                continue
            i = m + k
            record = json.loads((root / 'records' / (i + '.json')).read_text())
            screens, pair = study.score(i, record)
            if screens != ['eligible', 'eligible'] or record.get('flag_follow'):
                print(i, screens, record.get('flag_follow', []))
            if pair:
                pairs.append(pair)
        for arm in 'DI':
            rows = [p[arm] for p in pairs]
            print(m, kind, arm, 'assigned', len(rows))
            for f in ('confidence', 'c3', 'c4'):
                vals = [r[f] for r in rows if r[f] is not None]
                print(f, len(vals), round(mean(vals), 2) if vals else None)
            changes = [r['c3'] - r['confidence'] for r in rows
                       if None not in (r['c3'], r['confidence'])]
            print('mean change through verdict', len(changes),
                  round(mean(changes), 2) if changes else None)
            print('orders after accurate plan and withdrawal',
                  Counter(r['order'] for r in rows
                          if r['plan'] == 'accurate' and r['decision'] == 'WITHDRAW'))
