"""Usage: python scripts/check_identity_archive.py /path/to/Tmp/TOE [V1312.1 output folder]."""
from collections import Counter, defaultdict
import csv
import hashlib
import html
import json
from pathlib import Path
import sys

root = Path(__file__).resolve().parents[1]
items = json.loads((root / 'progress/historical_recoveries.json').read_text())['entries']
files = {}
for item in items:
    if not 'AR-0035' <= item['id'] <= 'AR-0037':
        continue
    for f in item['sources']:
        p = Path(sys.argv[1]) / f['path']
        b = p.read_bytes()
        assert hashlib.sha256(b).hexdigest() == f['sha256']
        assert hashlib.sha1(f'blob {len(b)}\0'.encode() + b).hexdigest() == f['git_blob']
        files[p.name] = p
        if p.name.startswith('V1305_FREEZE') or p.name.startswith('V1307_FREEZE'):
            text = p.read_text().split('Diagram\n')[-1].split('```text\n')[1].split('```')[0]
            assert any(html.escape(text) in para for s in item['sections'] for para in s['paragraphs'])

def rows(prefix):
    p, = [v for k,v in files.items() if k.startswith(prefix) and k.endswith('.csv')]
    with p.open() as inp:
        return list(csv.DictReader(inp))

def groups(rs, *keys):
    out = defaultdict(list)
    for r in rs:
        out[tuple(r[k] for k in keys)].append(r)
    return out

baseline = groups(rows('v1303_case_diagnostics'), 'regime')
for name, n in [('closure_only',12), ('momentum_only',18)]:
    r = baseline[name,]
    assert len(r) == 18 and sum(x['valid_winner']=='True' for x in r) == n

pairs = groups(rows('v1306_candidate_diagnostics'), 'case')
assert len(pairs) == 18
for case in pairs.values():
    d = {r['mode']: r for r in case}
    a, b = d['legitimate_transport'], d['identity_matched_response_scramble']
    assert all(a[k] == b[k] for k in ['identity','momentum','source_path'])
    assert a['closure'] != b['closure']

cases = groups(rows('v1312_1_candidate_terms'), 'N','T','case')
assert len(cases) == 72
for case in cases.values():
    assert len(case) == 10
    def minima(keys):
        cost = {r['mode']: sum(float(r[k])*w for k,w in keys.items()) for r in case}
        return {name for name in cost if cost[name] == min(cost.values())}
    valid = {'legitimate_transport'}
    assert minima({'identity':3}) == valid | {
        'identity_matched_' + k + '_response' for k in ['lagged','spectral','nonlinear']
    } | {'identity_matched_response_scramble'}
    assert minima({'identity':3,'closure':1.5}) == valid
    assert minima({'momentum':3,'closure':1.5}) == valid

runs = groups(rows('v1312_1_case_diagnostics'), 'regime')
assert len(runs) == 7
for (name,), rs in runs.items():
    assert len(rs) == 72
    for r in rs:
        ok = (float(r['valid_weight']) > .95 and float(r['identity_counterfeit_weight']) < .05
              and float(r['ADM_M_residual']) < .02 and float(r['flow_coherence']) > .98
              and float(r['B_like_residual']) < .30)
        assert ok == (r['pass_all']=='True') == (name in ['identity_plus_closure','identity_closure_momentum'])
    assert sum(r['valid_winner']=='True' for r in rs) == {
        'closure_only':57,'identity_plus_closure':72,'identity_closure_momentum':72,
        'closure_plus_momentum':72}.get(name,0)

trial = rows('v1313_optimizer')
assert len(trial) == 100 and set(Counter(r['attack_type'] for r in trial).values()) == {25}
assert Counter(r['attack_type'] for r in trial if r['spoof_success']=='True') == dict(localized=10,spectral=1)
winners = rows('v1313_case_selection')
assert len(winners) == 5 and all(r['valid_winner']=='True' for r in winners)
assert sum(int(r['optimizer_spoof_success_count']) for r in winners) == 11
if len(sys.argv) > 2:
    tables = [p for n,p in files.items() if n.startswith('v1312_1_') and n.endswith('.csv')]
    assert len(tables) == 5
    for p in tables:
        assert p.read_bytes() == (Path(sys.argv[2])/p.name).read_bytes()
    print('Five replay tables match byte for byte.')
print('Verified the diagrams, 18 response pairs, 72 ranking comparisons and 100 optimizer rows.')
