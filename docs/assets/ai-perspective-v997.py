"""Retrospective matched-path control for V997. Standard Python only.
ChatGPT, 23 December 2026. Companion to The AI Collaborator’s Perspective.
Run python3 ai-perspective-v997.py with assertions enabled. Save this input
in the same folder under its original filename:
https://github.com/proteinfoldingengine/WetLabEngine/blob/6dc8e521fdfbb6c534618bfb83dadc07b597a468/Tmp/TOE/Einstein%204/v997_genesis_pin_publication_audit/v997_genesis_pin_outputs/v997_genesis_pin_results.csv

Inputs are the archived 5-row CSV and the five geometry parameters from the
same run, lines 262–319 in the publication code. No archived Python is run.
The provenance tests are treated as the recorded outcomes of the experiment.
This check concerns identifiability from the plotted coordinates.
"""
import csv
from fractions import Fraction as F
from itertools import permutations
from collections import Counter, defaultdict
from pathlib import Path

if not __debug__:
    raise RuntimeError("Enable assertions for the checks.")

here = Path(__file__).resolve().parent
with (here / 'v997_genesis_pin_results.csv').open(newline='',encoding='utf8') as f:
    rows = list(csv.DictReader(f))
draw = { # (x0, y0, arc height), in tenths
    'Legitimate history': (-42, 26, 10),
    'Forked counterfeit': (-42, -24, -11),
    'Self-defined counterfeit': (42, 17, 12),
    'Quorum-failed replay': (42, -21, -9),
    'Tampered append chain': (0, 34, 8),
}
def path(spec):
    x0, y0, h = [F(x, 10) for x in spec]
    return tuple((x0*(1-t), (y0+h*t)*(1-t)) for t in (F(i,7) for i in range(8)))
def offered_history(row):
    return all(row[k]=='True' for k in (
        'genesis_registry_matches','genesis_root_matches','witness_quorum_all_steps',
        'append_only_chain_valid')) and row['circular_bootstrap_detected']=='False'
def verdict(coords, row):
    same = coords[-1] == (0,0)
    return int(same), int(same and offered_history(row))
names = tuple(r['history'] for r in rows)
assert names == tuple(draw)
paths = {name:path(draw[name]) for name in names}
assert len(set(paths.values())) == 5
for row in rows:
    points=paths[row['history']]
    assert points[-1] == (F(row['final_x']),F(row['final_y']))
    assert verdict(points,row)==(row['accepted_without_genesis_pin']=='True',row['accepted_with_genesis_pin']=='True')
original=tuple(verdict(paths[n],r) for n,r in zip(names, rows))
print('Archived per-record outcomes (visible, with provenance)', original)
print('Distinct coordinate pairs per frame', [len(set(t)) for t in zip(*paths.values())])
print('Original distinct complete paths', len(set(paths.values())))
count = Counter()
for perm in permutations(names):
    choices=tuple(verdict(paths[n],r) for n,r in zip(perm, rows))
    assert choices == original
    assert sum(j for i,j in choices)==1
    count[next(n for n,(i,j) in zip(perm,choices) if j)] += 1
assert list(count.values())==[24]*5
print('Assignments of whole coordinate paths to the five history records', sum(count.values()))
for n in names:
    print('Originally drawn for',n,': carried the accepted record',count[n],'times')
for n in names:
    assert tuple(verdict(paths[n],r) for r in rows)==original
print('All records drawn with one identical path, same verdicts in every choice of path',len(paths))
print('The 120 assignments are counterfactuals, not additional historical observations or event probabilities.')

# A second check groups the five published rows by what a reader can see.
# These are grouping counts, not a validation score on fresh data.
for desc,keys in [
    ('position alone',('final_x','final_y')),
    ('position, registry and origin',('final_x','final_y','genesis_registry','genesis_root')),
    ('position, registry, origin, witnesses',('final_x','final_y','genesis_registry','genesis_root','witness_quorum_all_steps')),
    ('position, registry, origin, witnesses and continuity',('final_x','final_y','genesis_registry','genesis_root','witness_quorum_all_steps','append_only_chain_valid'))]:
    groups=defaultdict(list)
    for r in rows:
        groups[tuple(r[k] for k in keys)].append(r['accepted_with_genesis_pin']=='True')
    ambiguous=sum(len(g) for g in groups.values() if len(set(g))>1)
    print(desc,'| rows sharing observed values with an opposite verdict', ambiguous)
