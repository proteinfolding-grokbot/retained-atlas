"""Run with the public Tmp/TOE folder as argument. Reads ZIP tables without executing deposits."""
import csv
import hashlib
import io
import json
import math
from collections import Counter
from pathlib import Path
import sys
import zipfile

root = Path(__file__).resolve().parents[1]
source = Path(sys.argv[1])
records = json.loads((root / 'progress/historical_recoveries.json').read_text())['entries']
files = {}
for item in records:
    if not 'AR-0032' <= item['id'] <= 'AR-0034':
        continue
    for f in item['sources']:
        p = source / f['path']
        b = p.read_bytes()
        assert hashlib.sha256(b).hexdigest() == f['sha256']
        assert hashlib.sha1(f'blob {len(b)}\0'.encode() + b).hexdigest() == f['git_blob']
        files[p.name] = p
    for m in item['media']:
        assert (root / 'docs' / m['path']).read_bytes() == (source / m['source']).read_bytes()

def rows(number, part):
    zpath, = [p for name, p in files.items() if name.startswith('v%d_' % number)]
    with zipfile.ZipFile(zpath) as z:
        file, = [n for n in z.namelist() if part in n.split('/')[-1] and n.endswith('.csv')]
        return list(csv.DictReader(io.StringIO(z.read(file).decode())))

h = rows(1476, 'results')
assert len(h) == 27 and sum(x['H_pass'] == 'True' for x in h) == 3
assert sum(x['local_H_rms'] == '' for x in h) == 24
feedback = rows(1477, 'results')
assert len(feedback) == 54 and all(x['improved_H'] == 'False' for x in feedback)
flags = [x for x in feedback if x['improved_closure'] == 'True']
assert len(flags) == 10 and all(float(x['closure_before']) == .5 and
    float(x['closure_after']) == math.nextafter(.5, 1) for x in flags)
g = rows(1477, 'grouped')
assert len(g) == 15 and all(x['good'] == 'False' for x in g)
actions = rows(1479, 'results')
valid = [r for r in actions if r['action_ran'] == 'True']
assert len(actions) == 21 and len(valid) == 3
assert all(float(r['delta_action']) < 0 and float(r['delta_H']) < 0 and
           r['closure_before'] == r['closure_after'] == '0.5' for r in valid)
binding = rows(1482, 'results')
assert len(binding) == 9 and sum(x['action_ran'] == 'True' for x in binding) == 3
assert all(x['stretch_success'] == x['action_ran'] for x in binding)
metric = rows(1483, 'results')
assert sum(r['metric_health'] == 'True' for r in metric) == 3
assert [r['regime'] for r in metric if r['metric_curvature_pass'] == 'True'] == ['valid_overlap']
for k, counts in [(1484, {0: 7, 1: 6}), (1486, {0: 2})]:
    assert Counter(round(3*float(r['pass_fraction'])) for r in rows(k, 'grouped')) == counts
fits = rows(1497, 'power_law_fits')
assert Counter(r['trend'] for r in fits) == dict(converging=18, plateau=6, diverging=1)
exception, = [r for r in fits if r['trend'] == 'diverging']
assert (exception['regime'], exception['metric']) == ('valid_three_source', 'active_C_rms')
assert len(list(csv.DictReader(files['genesis_pruning_event_ledger.csv'].open()))) == 10
trace = list(csv.DictReader(files['trace.csv'].open()))
assert len(trace) == 72
def norm(values):
    v = list(values)
    a, b = min(v), max(v)
    return [(x-a)/(b-a) for x in v]
def col(name):
    return [float(r[name]) for r in trace]
first = norm(-x for x in col('E_order'))
second = norm(abs(x) for x in col('Delta2_E_order'))
driver = norm(.40*a + .25*b + .20*c + .15*d for a,b,c,d in
              zip(first, second, col('A123_associator'), col('I_cov_transfer')))
signal = norm(t*d*s*(.50+.50*c) for t,d,s,c in
              zip(col('T_H'), driver, col('admissible_slice'), col('delta_C_L3')))
for calc, name in [(driver, 'D_L3'), (signal, 'L3_integrated')]:
    error = max(abs(a-b) for a,b in zip(calc, col(name)))
    print(name, 'maximum absolute difference', error)
    assert error < 1e-10
print('Verified AR-0032–0034, including 72 trace positions.')
