"""Usage: python scripts/check_transport_archive.py /path/to/Tmp/TOE [V1401.0 replay output folder]."""
import csv
import hashlib
import html
import io
import json
import math
from pathlib import Path
import sys
import zipfile

root = Path(__file__).resolve().parents[1]
items = json.loads((root / 'progress/historical_recoveries.json').read_text())['entries']
files = {}
diagrams = []
for item in items:
    if not 'AR-0038' <= item['id'] <= 'AR-0040':
        continue
    for f in item['sources']:
        p = Path(sys.argv[1]) / f['path']
        b = p.read_bytes()
        assert hashlib.sha256(b).hexdigest() == f['sha256']
        assert hashlib.sha1(f'blob {len(b)}\0'.encode() + b).hexdigest() == f['git_blob']
        files[p.name] = p
    for section in item['sections']:
        for para in section['paragraphs']:
            if para.startswith('<pre'):
                diagrams.append(html.unescape(para.split('>',1)[1].split('</pre>')[0]))

def member(prefix, suffix):
    archive, = [p for name,p in files.items() if name.startswith(prefix)]
    with zipfile.ZipFile(archive) as z:
        path, = [n for n in z.namelist() if n.endswith(suffix)]
        return z.read(path).decode()

assert len(diagrams) == 3
assert diagrams[0] in files['V1401_FULL_STACK_TRANSFER_PACKAGE.md'].read_text()
assert diagrams[1] in member('v1405_4','REPORT.md')
assert diagrams[2] in member('v1417_2','REPORT.md')

def rows(name):
    with files[name+'.csv'].open() as inp:
        return list(csv.DictReader(inp))

candidates = rows('v1401_0_candidate_terms')
cases = rows('v1401_0_case_summary')
assert len(candidates) == 56 and len(cases) == 48
valid, control = 'legitimate_transport', 'genesis_counterfeit'
pair = dict(source_path=1, repair=.05, access_loss=.05, identity=3, closure=1.5)
triple = dict(pair, momentum=3)
for case in range(8):
    group = [r for r in candidates if int(r['case']) == case]
    by_mode = {r['mode']: r for r in group}
    assert all(by_mode[valid][k] == by_mode[control][k] for k in triple)
    assert float(by_mode[valid]['genesis']) == 0 < float(by_mode[control]['genesis'])
    for regime, weights in [('identity_plus_closure',pair), ('identity_closure_momentum',triple),
                            ('full_stack',{'genesis':3, **triple})]:
        costs = {r['mode']:sum(w*float(r[k]) for k,w in weights.items()) for r in group}
        minimum = min(costs.values())
        tied = [k for k in costs if costs[k] == minimum]
        assert tied == ([valid] if regime == 'full_stack' else [valid,control])
        reverse_winner = min(reversed(costs), key=costs.get)
        assert reverse_winner == (valid if regime == 'full_stack' else control)
        recorded, = [r for r in cases if r['regime'] == regime and int(r['case']) == case]
        assert recorded['winner'] == valid
        weight = 1/(sum(math.exp(-3*(v-minimum)) for v in costs.values()) + 1e-12)
        assert abs(weight-float(recorded['valid_weight'])) < 1e-10

scores = csv.DictReader(io.StringIO(member('v1405_0','aggregate_scores.csv')))
auc = {r['feature_set']:round(float(r['mean_test_auc']),5) for r in scores}
assert [auc[k] for k in ['compressed_helmholtz_only','compressed_plus_continuity',
        'compressed_plus_H','compressed_plus_continuity_H','full_stack']] == [
        .91608,.94100,.99816,.99980,.99989]
for prefix, numbers in [('v1412_2',['121','329']), ('v1413_4',['0.578','0.587']),
                        ('v1416_2',['0.454','0.198']), ('v1417_2',['0.795','0.792','0.0028'])]:
    report = member(prefix, 'milestones.csv')
    assert all(n in report for n in numbers)
if len(sys.argv) > 2:
    tables = [p for n,p in files.items() if n.startswith('v1401_0_') and n.endswith('.csv')]
    assert len(tables) == 5
    for p in tables:
        assert p.read_bytes() == (Path(sys.argv[2])/p.name).read_bytes()
    print('Five replay tables match byte for byte.')
print('AR-0038–0040 verified. Reversing order switches 8/8 tied winners in each setting and 0/8 with the origin check.')
