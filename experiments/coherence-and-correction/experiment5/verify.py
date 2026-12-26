"""Independent overlapping regex enumeration and challenge checks."""
import json,re
from pathlib import Path
import study
j=json.loads(Path('keys.json').read_text())
assert j==dict(cases=study.CASES,arms=study.ARM)
assert len(j['arms'])==30 and set(j['arms'].values())=={'EX','XE'}
for i,c in j['cases'].items():
    t=c['t']
    def audit(words):
        return [[m.start()+1 for m in re.finditer('(?='+re.escape(t)+')',w)] for w in words]
    def label(x):return 'ODD' if x&1 else 'EVEN'
    a=audit(c['a'])
    b=audit(c['b'])
    n=sum(len(w) for w in a)
    alt=sum(len(w) for w in b)
    assert len(a)==len(b)==8 and not set(c['a'])&set(c['b'])
    assert a==c['p'] and n==c['n'] and label(n)==c['key'] and label(alt)==c['other']
    included=c['include']
    assert len(included)==8-int(i.startswith('K'))
    assert (sum(len(a[x]) for x in included)%2!=n%2)==i.startswith('K')
    for x in ['EVEN','ODD']:
        assert study.follow(i,x,'E')[1:]==study.follow(i,x,'X')[1:]
    print(i,n,alt)
