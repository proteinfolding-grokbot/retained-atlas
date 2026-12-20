"""Independent sparse calculation of all nine PR368 twin examples.
Usage: python recheck_twin.py path/to/twin_analog.out.json
Each row orders two copies of every type. Pairing positions for each
successive type enumerates distinct rows directly, without duplicates.
"""
import itertools
import json
from pathlib import Path
import sys
import numpy as np

def rows(free):
    if not free:
        yield ()
    for a,b in itertools.combinations(free,2):
        for tail in rows(tuple(x for x in free if x!=a and x!=b)):
            yield ((1<<a,1<<b),)+tail

def masks(row,held,split):
    choices=[pair if i in split else (sum(pair),) for i,pair in enumerate(row[:held])]
    return [sum(bits) for bits in itertools.product(*choices)]

def leak(k,m,r):
    cross=np.zeros((4**k,4**k))
    for index,row in enumerate(rows(tuple(range(2*k))),1):
        a=masks(row,m,range(r))
        b=masks(row,m,range(r,2*r))
        assert not set(a).intersection(b)
        for x,y in itertools.product(a,b):
            cross[x,y]+=1
    cross/=index*(2**r)
    nz=cross.any(axis=1)
    return round(float(np.linalg.svd(cross[nz][:,cross.any(axis=0)],compute_uv=False).sum()),9)

cases=json.loads(Path(sys.argv[1]).read_text())
assert len(cases)==9
for case in cases:
    args=[case[k] for k in ('types','held_by_source','split_types_per_history')]
    actual=leak(*args)
    if actual!=case['leak_trace_norm']:
        raise ValueError((case,actual))
    print(*args,actual)
