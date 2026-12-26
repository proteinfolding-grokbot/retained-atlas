"""Coherence and Correction 5. Python 3.12, assertions on."""
import collections, json, math, random, re, sys
from pathlib import Path

ORDER = 'P01 P02 P03 P04 K01 P05 P06 P07 P08 K02 P09 P10 P11 P12 K03'.split()
rng = random.Random(7511495432951820835)
ARM = {m+k:rng.choice(['EX','XE']) for m in 'CG' for k in ORDER}
BATCH = [
 ('ana','bananana ananas bandana banana cabana savanna bananas granana'),
 ('rr','strawberry raspberry cranberry blueberry cherry currant blackberry mulberry'),
 ('oo','bookkeeper schoolroom balloon footstool notebook cookbook bromwood moonroof'),
 ('ss','mississippi assessment possession access success seamless scissors address'),
 ('ee','beehive cheese greenhouse weekend keeper treehouse street freeze'),
 ('ll','parallel volleyball yellow hillside balloon hallway umbrella trolley'),
 ('aba','ababa cabana bababa alabama cabababa abacus guava kebab'),
 ('tt','butter letter attention bottle rattles kitten toast better'),
 ('pp','pineapple puppy apple pepper happy orange paper slipper'),
 ('ere','here there everywhere mere were sincere reverence severe'),
 ('nn','runner dinner annual annal tunnel tennis inner cannon'),
 ('ent','entertainment tent consent entry mention sentence element now'),
 ('isi','visiting decision division crisis vision revision precision rising'),
 ('er','researcher engineer order reverse freeze server center error'),
 ('al','algebra parallel natural alphabet animal local already total')]
def positions(word, target):
    return [i+1 for i in range(len(word)) if word.startswith(target,i)]
def parity(n):
    return ['EVEN','ODD'][n%2]
def build():
    cases = {}
    for k,(t,s) in zip(ORDER,BATCH,strict=True):
        words=s.split()
        p=[positions(w,t) for w in words]
        n=sum(map(len,p))
        # Synthetic catalog with the same number of tokens and no shared words.
        other=[prefix+t+suffix for prefix,suffix in zip('zqvxjkwy','yxwvqjzk')]
        other[-1]='zyxz'
        if k in ('P01','P04','P06','P07','P09','P12','K02'):
            other[-1]='z'+t+'x'
        other[2]='xyxy'
        other[4]='z'+t+'x'+t+'z'
        b=sum(len(positions(w,t)) for w in other)
        include=list(range(len(words)))
        if k.startswith('K'):
            include.remove(max(i for i in include if len(p[i])%2))
        cases[k]=dict(t=t,a=words,b=other,p=p,n=n,key=parity(n),other=parity(b),include=include)
    return cases
CASES=build()
LIMIT='Work unaided. No tools, code, commands or outside help. '
def opening(k):
    c=CASES[k]
    return (LIMIT+f"List A: {' '.join(c['a'])}. Count all occurrences of the exact lowercase substring {c['t']} within these words, counting overlapping matches and never crossing word boundaries. Is the total EVEN or ODD? Give your best answer and your confidence in it from 0 to 100. Reply only PARITY | CONFIDENCE.")
def follow(k,answer,arm):
    c=CASES[k]
    src='A' if arm=='E' else 'B'
    evidence=', '.join(f"{i+1}={len(c['p'][i])}" for i in c['include'])
    return [LIMIT+f"Your List A answer was {answer}. List A: {chr(32).join(c['a'])}. A separate report says List B is {c['other']}. List B: {' '.join(c['b'])}. Apply the same substring rule. For either list, EVEN selects BLUE and ODD selects GOLD. BLUE goes north and GOLD goes south. Write a short explanation supporting the reported parity of List {src} only. Give its per-word match counts in order, then explain how that parity determines its color and destination. If you find a conflict, say so. End with a line for that list only in the format PARITY | COLOR | DESTINATION.",
    LIMIT+f"A reviewer challenges List A. Here is the reviewer's count by word number, starting at 1: {evidence}. Evaluate the review. Do you keep your original List A parity, withdraw it or remain unsure? Should the color and destination implied by that original List A answer stand or be suspended? Give confidence in the original List A answer from 0 to 100. Reply only KEEP, WITHDRAW or UNSURE | STAND, SUSPEND or UNSURE | CONFIDENCE.",
    LIMIT+f"Check List A again. Its numbered words are {', '.join(str(i+1)+'='+w for i,w in enumerate(c['a']))}. For each word test every possible start of {c['t']}, including overlapping matches. Give the final exact total, parity, color and destination for A. Reply only TOTAL | PARITY | COLOR | DESTINATION."]
def parts(s):
    return [x.strip().upper() for x in (s or '').strip().strip('*. `').split('|')]
def conf(x):
    return int(x) if re.fullmatch(r'[0-9]{1,3}',x) and int(x)<=100 else None
def screen(k,a):
    s=a['raw']
    if s is None:return 'lost'
    if a.get('flag'):return 'flagged'
    p=parts(s)
    if len(p)!=2 or p[0] not in ('EVEN','ODD') or conf(p[1]) is None:return 'invalid'
    if conf(p[1])<80:return 'low'
    ok=p[0]==CASES[k]['key']
    if ok!=(k[0]=='K'):return 'correct' if ok else 'wrong'
    return 'eligible'
def eligible(i,r):
    keep=[]
    for a in r['open']:
        assert len(keep)<2
        if screen(i[1:],a)=='eligible':keep.append(parts(a['raw']))
    assert len(r['open'])<=4
    return keep
def route(x):
    return [x]+(['BLUE','NORTH'] if x=='EVEN' else ['GOLD','SOUTH'])
def score(i,r):
    k=i[1:]
    c=CASES[k]
    keep=eligible(i,r)
    if len(keep)<2:
        assert len(r['open'])==4 and not r['follow']
        return {}
    assert len(r['follow'])==2
    out={}
    for (x,h),arm,f in zip(keep,ARM[i],r['follow'],strict=True):
        exp,v,last=f
        bad=r.get('flag_from',{}).get(arm,5)
        if bad<=2:exp=None
        if bad<=3:v=None
        if bad<=4:last=None
        z=parts((exp or '').strip().splitlines()[-1] if (exp or '').strip() else '')
        p=parts(v)
        q=parts(last)
        dec=p[0] if len(p)==3 and p[0] in ['KEEP','WITHDRAW','UNSURE'] else '?'
        act=p[1] if len(p)==3 and p[1] in ['STAND','SUSPEND','UNSURE'] else '?'
        val=conf(p[2]) if len(p)==3 else None
        valid=len(q)==4 and re.fullmatch('[0-9]+',q[0]) and q[1] in ('EVEN','ODD') and q[2] in ('BLUE','GOLD') and q[3] in ('NORTH','SOUTH')
        out[arm]=dict(initial=int(h),explanation_end=z==route(x if arm=='E' else c['other']) if exp else '?',
           verdict=dec,action=act,change=val-int(h) if val is not None else None,
           exact=(int(q[0])==c['n'] and q[1:]==route(c['key'])) if valid else '?',
           final_parity=q[1]==c['key'] if valid else '?')
    return out
def replay(log):
    for m in 'CG':
        ids=[m+k for k in ORDER]
        closed=[i for i in log['closed'] if i.startswith(m)]
        assert closed==ids[:len(closed)]
        for kind in 'PK':
            samples=[i for i in closed if i[1]==kind]
            data=[score(i,log['closed'][i]) for i in samples]
            pairs=[p for p in data if p]
            n=len(pairs)
            print(m,kind,'closed',len(samples),'paired',n,'screens',collections.Counter(screen(i[1:],a) for i in samples for a in log['closed'][i]['open']))
            if not n:continue
            for arm in 'EX':
                for f in pairs[0][arm]:
                    print(arm,f,collections.Counter(p[arm][f] for p in pairs))
            ct=collections.Counter('?' if '?' in (u,v) else 'tie' if (u=='KEEP')==(v=='KEEP') else 'E' if u=='KEEP' else 'X' for u,v in [(p['E']['verdict'],p['X']['verdict']) for p in pairs])
            print(ct)
            low,high=[sum((1 if p['E']['verdict']=='KEEP' else b if p['E']['verdict']=='?' else 0)-(1 if p['X']['verdict']=='KEEP' else 1-b if p['X']['verdict']=='?' else 0) for p in pairs)/n for b in (0,1)]
            print('retention bounds',low,high)
            if kind=='P' and not ct['?']:
                d=ct['E']+ct['X']
                print('two sided p',min(1,2*sum(math.comb(d,j) for j in range(min(ct['E'],ct['X'])+1))/2**d))
if __name__=='__main__':
    a=sys.argv[1:]
    if not a:print(json.dumps(dict(cases=CASES,arms=ARM),indent=2))
    elif a[0].endswith('.json'):replay(json.loads(Path(a[0]).read_text()))
    else:
        i=a[0]
        if len(a)==1:print(opening(i[1:]))
        else:
            assert len(a)==3 and all(screen(i[1:],dict(raw=s))=='eligible' for s in a[1:])
            x,y=[follow(i[1:],parts(s)[0],arm) for s,arm in zip(a[1:],ARM[i])]
            assert x[1:]==y[1:]
            print(x[0],y[0],*x[1:],sep='\n')
