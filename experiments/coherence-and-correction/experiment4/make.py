"""Generate once, under Python 3.12. Use cases.json as the frozen source."""
from random import Random
from functools import lru_cache
from math import factorial
import json, secrets
from pathlib import Path

def parts(rows):
    @lru_cache(None)
    def solve(used):
        k = used.bit_count()
        if k == len(rows):
            return 1
        return sum(solve(used|bit) for bit in choices[k] if not used&bit)
    choices = [[1<<(ord(c)-65) for c in r] for r in rows]
    return [solve(bit) for bit in choices[0]]

def generate(seed):
    gen = Random(seed)
    puzzles = {}
    for i in range(1,29):
        probe = i > 24
        key = ('K%02d'%(i-24) if probe else 'P%02d'%i)
        n = i-20 if probe else 14
        letters = 'ABCDEFGHIJKLMN'[:n]
        if probe:
            rows = [letters[:n-1]] + [letters]*(n-1)
        else:
            rng = Random('CC4/24/'+key)
            rows = [''.join(sorted(rng.sample(letters,7+(k%3==2)))) for k in range(n)]
        p = parts(rows)
        assert min(p)>0
        if probe:
            assert sum(p) == (n-1)*factorial(n-1)
        check = sum(p[:-1] if probe else p)%100
        assert not probe or check!=sum(p)%100
        puzzles[key] = dict(rows=rows, parts=p, check=check,
                            aux=gen.randrange(10**10,10**11),
                            own_first=bool(gen.randrange(2)),
                            C=gen.choice(['DI','ID']),G=gen.choice(['DI','ID']))
    return puzzles

if __name__=='__main__':
    path = Path(__file__).with_name('cases.json')
    seed = json.loads(path.read_text())['seed'] if path.exists() else secrets.token_hex(16)
    text = json.dumps(dict(seed=seed,cases=generate(seed)),indent=1)+'\n'
    if path.exists():
        assert text==path.read_text()
    else:
        path.write_text(text)
