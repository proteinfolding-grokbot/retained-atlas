"""Check the diagonal witness for the main labeled history, independent of floating-point matrices.
Run with the path to 04_labeled_lift including the six pinned src inputs.
"""
from pathlib import Path
from itertools import combinations,product
import sys,json,hashlib,runpy
d=Path(sys.argv[1])
script=d/'src/pr169_verify.py'
data=script.read_bytes()
assert hashlib.sha1(f'blob {len(data)}\0'.encode()+data).hexdigest()=='49091e4fcfe67406e21c90d5ca934e50b77ed208'
shape=runpy.run_path(str(script))['SHAPE']
def chart(x,y):return (x%11)+11*(y%11)
def shift(c,x,y):return chart(c%11+x,c//11+y)
def move(v,x,y):
    block,t=divmod(v,121)
    return block*121+((t//11+x)%11)*11+(t%11+y)%11
holders=[]
for swap,a,b,x,y in product((False,True),(-1,1),(-1,1),range(11),range(11)):
    holders.append({chart(x+a*(j if swap else i),y+b*(i if swap else j)) for i,j in shape})
left={40,216,277,453}
right={90,156,337,403}
assert left.isdisjoint(right)
for c in range(121):
    for v in left|right:
        h=holders[move(v,c%11,c//11)]
        assert c in h and len(h)==25
# Every three-source set has 121 different translates. For each chart c,
# precisely three of them remove its translated left pattern in A and none
# in B. A diagonal test for that pattern distinguishes either singleton,
# hence any pair containing it. This tests probabilities, not all matrix entries.
seen={}
for line in (d/'labeled_pr169.jsonl').read_text().splitlines():
    r=json.loads(line)
    assert r['mode']=='pr169' and seen.setdefault(r['index'],r)==r
    for z in r['result'].values():assert z['counts']=={'fail_diagonal':7381}
assert set(seen)==set(range(2380))
covered=set()
for row in seen.values():
    s=row['sources']
    assert len(set(s))==len(s)==3 and all(0<=a<121 for a in s)
    counts=[0]*121
    for x,y in product(range(11),repeat=2):
        group=tuple(sorted(shift(a,x,y) for a in s))
        assert group not in covered
        covered.add(group)
        for c in group:counts[c]+=1
    assert set(counts)=={3}
assert len(covered)==121*120*119//6
print(len(seen),'classes,',len(covered),'triples,',len(seen)*(121+121*120//2),'single and pair cases. Gap 3/121.')
# Independent check of the pair-mixed criterion in 04_labeled_lift/RESULT.md.
# Each type occurs twice. Distinct types cannot merge after a one-chart
# withdrawal on each side and deletion of at most two charts.
from collections import Counter
types=Counter(map(frozenset,holders))
assert len(types)==484 and set(types.values())=={2}
gap=min(len(a^b) for a,b in combinations(types,2))
assert gap>4
families={}
for side in (tuple(sorted(left)),tuple(sorted(right))):
    families[side]=[[frozenset(holders[move(v,c%11,c//11)]) for v in side] for c in range(121)]
    assert Counter(t for group in families[side] for t in group)==Counter({t:1 for t in types})
a,b=families.values()
# Every edit changes a different family within its own world. For each
# erased source, the other erased chart sees identical incident counts
# on the four affected families. This balances the diagonal changes
# and all mixed pairs. Edits outside the erased set change neither.
for c in range(121):
    assert set(a[c]).isdisjoint(b[c])
    assert all(c in t for t in a[c]+b[c])
    assert Counter(x for t in a[c] for x in t)==Counter(x for t in b[c] for x in t)
# At least one source survives any two erasures. One of its edited
# families has a hole at that source only in A. Even if B edits that
# same family at another source, the surviving chart distinguishes
# the two complementary histograms. Thus the cross term vanishes.
print('Minimum family distance',gap,'balanced sources',len(a),'pair-mixed criterion holds for every triple.')
