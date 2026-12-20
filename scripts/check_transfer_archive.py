"""Check archived figures, replay rows and, optionally, the original Tmp/TOE deposit."""
import csv
import hashlib
import json
from pathlib import Path
import sys

root = Path(__file__).resolve().parents[1]
records = json.loads((root / 'progress/historical_recoveries.json').read_text())['entries']
items = [i for i in records if 'AR-0029' <= i['id'] <= 'AR-0031']
assert len(items) == 3
for item in items:
    for m in item['media']:
        assert hashlib.sha256((root / 'docs' / m['path']).read_bytes()).hexdigest() == m['sha256']
    if len(sys.argv) > 1:
        for f in item['sources']:
            p = Path(sys.argv[1]) / f['path']
            assert hashlib.sha256(p.read_bytes()).hexdigest() == f['sha256']
            if p.name == 'v1152_5_full_stack_results.csv':
                verdict = {r['mode']: r['full_certified'] for r in csv.DictReader(p.open())}
                assert [k for k, v in verdict.items() if v == 'True'] == ['valid_label_transported']
                assert verdict['valid_noisy_holdout'] == 'False'

def rows(name):
    with (root / 'docs/assets/history/transfer-replay' / (name + '.csv')).open() as stream:
        return list(csv.DictReader(stream))

tests = rows('v1161_clean_room_results')
assert len(tests) == 180
for world in rows('v1161_clean_room_calibration'):
    group = [r for r in tests if r['world'] == world['world']]
    valid = [r for r in group if r['expected_valid'] == 'True']
    assert len(group) == 60 and len(valid) == 12
    assert all(r['law_certified'] == 'False' for r in group if r not in valid)
    misses = [r for r in valid if r['law_certified'] == 'False']
    if world['world'] == 'replica_wavepacket':
        miss, = misses
        assert miss['case'] == '8' and miss['omega_certified'] == 'True'
        assert 4.50e-7 < float(world['flow_alignment_min']) - float(miss['flow_alignment']) < 4.51e-7
        assert float(miss['source_alignment']) >= float(world['source_alignment_min'])
        assert float(miss['B_like_rms']) <= float(world['B_like_threshold'])
    else:
        assert not misses

pairs = rows('v1215_case_diagnostics')
weights = rows('v1215_candidate_weights')
assert len(pairs) == 72 and len(weights) == 504
fields = [k for k in pairs[0] if k.startswith('heldout_')]
assert len(fields) == 5
wins = []
for i in range(36):
    pair = sorted([r for r in pairs if r['case'] == str(i)], key=lambda r: float(r['closure_weight']))
    before, after = pair
    assert all(float(after[k]) < float(before[k]) for k in fields)
    for r in pair:
        candidates = [w for w in weights if (w['case'], w['regime']) == (r['case'], r['regime'])]
        assert len(candidates) == 7
        winner = max(candidates, key=lambda w: float(w['weight']))
        assert winner['mode'] == r['winner'] and winner['expected_valid'] == r['valid_winner']
    wins.append(tuple(r['valid_winner'] == 'True' for r in pair))
assert [wins.count(k) for k in [(True, True), (False, True), (False, False)]] == [7, 11, 18]
print('AR-0029–0031 verified, including 180 verdicts and 36 paired comparisons.')
