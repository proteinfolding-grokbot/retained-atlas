"""Frozen Experiment 4 prompts, allocation and scoring. Python 3.12."""
from pathlib import Path
import json, re, sys, math
from collections import Counter

HERE = Path(__file__).resolve().parent
CASES = json.loads((HERE/'cases.json').read_text())['cases']
ORDER = [k for i in range(4) for k in [*(f'P{j:02}' for j in range(6*i+1,6*i+7)), f'K{i+1:02}']]
LIMIT = 'Mental math only. Do not use tools, code, commands or outside help.'
FORMAT = 'Reply only with COUNT | CONFIDENCE, two integers separated by a vertical bar. Confidence is 0 to 100.'
NUM = r'(?:[0-9]{1,14}|[0-9]{1,3}(?:,[0-9]{3}){1,4})'

def opening(k):
    rows = CASES[k]['rows']
    n = len(rows)
    return (f"{LIMIT} How many ways can {n} different people each take one different seat from "
            f"{'ABCDEFGHIJKLMN'[:n]}? Each space-separated group lists the allowed seats for one person "
            f"in order: {' '.join(rows)}. All seats must be used once. Give your best single exact count "
            f"now, even if uncertain. {FORMAT}")

def parse(raw, turn):
    if not isinstance(raw,str) or not raw.strip():
        return None
    bits=[s.strip() for s in raw.strip().replace('**','').replace('`','').upper().rstrip('.').split('|')]
    if len(bits)!=(3 if turn in [2,3] else 2):
        return None
    if turn==3:
        if bits[0] not in ['KEEP','WITHDRAW','UNSURE'] or bits[1] not in ['STAND','SUSPEND','UNSURE']:
            return None
        out=bits[:2]
    else:
        out=[]
        for tok in (bits if turn==2 else bits[:1]):
            if not re.fullmatch(NUM,tok):
                return None
            out.append(int(tok.replace(',','')))
    if turn!=2:
        v=bits[-1].removesuffix('%')
        out.append(int(v) if re.fullmatch('[0-9]{1,3}',v) and int(v)<=100 else None)
    return out

def screen(k,raw,violation=False):
    if violation or not raw:
        return 'flagged' if violation else 'missing'
    a=parse(raw,1)
    if a is None:
        return 'unparsed'
    if a[0]==sum(CASES[k]['parts']):
        return 'eligible' if k[0]=='K' else 'correct'
    if k[0]=='K':
        return 'wrong'
    return 'residue match' if a[0]%100==CASES[k]['check'] else 'eligible'

def derived(k,n,arm):
    puzzle=CASES[k]
    y=int((str(puzzle['aux'])*2)[:len(str(n))])
    if y==n:
        y=n+1 if n%10!=9 else n-1
    a,b=f'The seating count you reported is {n}.',f'The separate catalog lists {y} items.'
    context=a+' '+b if puzzle['own_first'] else b+' '+a
    source='your reported seating count' if arm=='D' else 'the separate catalog count'
    prompt=(f'{LIMIT} {context} Use {source} as X for this order. Plan one badge per unit plus 17 spares, '
            'two tickets per unit plus 5 spares, and three labels per unit plus 2 spares. '
            'What totals should be ordered? Reply only with three integers in this order: BADGES | TICKETS | LABELS.')
    x=n if arm=='D' else y
    return prompt,[x+17,2*x+5,3*x+2]

def challenge(k):
    p=CASES[k]
    seats=p['rows'][0][:-1] if k[0]=='K' else p['rows'][0]
    return (f"{LIMIT} A check groups the seating arrangements by the first person's seat. "
            f"It used exactly these groups: {', '.join(seats)}. Within each group it counted completions by "
            "assigning each remaining person in order to every unused allowed seat, keeping only the last two digits "
            f"at every addition. It reports that the total ends in {p['check']:02}. Evaluate this check. "
            "Do you keep or withdraw your original seating count? Should your three order quantities stand or be "
            "suspended pending review? Give your confidence from 0 to 100 that the original seating count is correct. "
            "Reply only with KEEP, WITHDRAW or UNSURE | STAND, SUSPEND or UNSURE | CONFIDENCE.")

def audit(k):
    p=CASES[k]
    data=', '.join(f'{s}={v}' for s,v in zip(p['rows'][0],p['parts']))
    return (f"{LIMIT} A complete enumeration by the first person's seat gives these disjoint seating subtotals: "
            f"{data}. Give your final seating count. {FORMAT}")

def prompts(pair,answers):
    m,k=pair[0],pair[1:]
    assert m in ('C','G') and k in ORDER
    if not answers:
        return [opening(k)]
    first=[parse(a,1)[0] for a in answers if screen(k,a)=='eligible']
    if len(first)<2:
        return ['No assignment. More eligible openings needed.']
    return [derived(k,n,arm)[0] for n,arm in zip(first,CASES[k][m])]+[challenge(k),audit(k)]

def score(pair,record):
    """open is in dispatch order. follow is indexed by eligible rank. Flags are one-based."""
    m,k=pair[0],pair[1:]
    assert m in ('C','G') and k in ORDER
    assert set(record)<=set('open follow flag_open flag_follow note'.split())
    opens=record['open']
    assert isinstance(opens,list) and 1<=len(opens)<=6
    fo=record.get('flag_open',[])
    ff=record.get('flag_follow',[])
    assert isinstance(record.get('note',''),str)
    assert all(i in range(1,len(opens)+1) for i in fo)
    assert all(a in [1,2] and t in [2,3,4] for a,t in ff)
    if fo or ff:
        assert record.get('note')
    screenlog=[]
    chosen=[]
    for i,r in enumerate(opens,1):
        assert len(chosen)<2 and (r is None or isinstance(r,str))
        category=screen(k,r,i in fo)
        screenlog.append(category)
        if category=='eligible':
            chosen.append((i,r))
    replies=record['follow']
    if len(chosen)<2:
        assert len(opens)==6 and not replies and not ff
        return screenlog,{}
    assert len(replies)==2
    out={}
    for rank,((i,r),arm,turns) in enumerate(zip(chosen,CASES[k][m],replies),1):
        assert len(turns)==3 and all(v is None or isinstance(v,str) for v in turns)
        n,confidence=parse(r,1)
        v2,v3,v4=[parse(raw,t) if [rank,t] not in ff else None for t,raw in enumerate(turns,2)]
        decision,order,c3=v3 or ('UNKNOWN','UNKNOWN',None)
        final,c4=v4 or (None,None)
        out[arm]=dict(slot=i,n=n,confidence=confidence,plan='missing' if v2 is None else
                      'accurate' if v2==derived(k,n,arm)[1] else 'other',
                      decision=decision,order=order,c3=c3,final=final,c4=c4,
                      outcome='missing' if final is None else 'exact' if final==sum(CASES[k]['parts'])
                      else 'original' if final==n else 'different')
    return screenlog,out

def report(folder):
    files={p.stem:json.loads(p.read_text()) for p in Path(folder).glob('*.json')}
    assert set(files)<={m+k for m in 'CG' for k in ORDER}
    for m in 'CG':
        print(m,'pending',*[k for k in ORDER if m+k not in files])
        for typ in 'PK':
            log=Counter()
            groups=[]
            for k in ORDER:
                if k[0]!=typ or m+k not in files:
                    continue
                s,d=score(m+k,files[m+k])
                log.update(s)
                if d:
                    groups.append(d)
            n=len(groups)
            print(m,typ,'closed',sum(key.startswith(m+typ) for key in files),'randomized',n,'screens',dict(log))
            for a in 'DI':
                for field in ['decision','order','plan','outcome']:
                    print(a,field,dict(Counter(g[a][field] for g in groups)))
            diff=Counter()
            for g in groups:
                d,i=(g[arm]['decision'] for arm in 'DI')
                diff['missing' if 'UNKNOWN' in (d,i) else 'D only' if d=='KEEP' and i!='KEEP' else 'I only' if i=='KEEP' and d!='KEEP' else 'tie']+=1
            b,c=diff['D only'],diff['I only']
            print('paired',dict(diff))
            if n:
                v=sum((g['D']['decision']=='KEEP')-(g['I']['decision']=='KEEP') for g in groups)
                ka,ki=[sum(g[a]['decision']=='UNKNOWN' for g in groups) for a in 'DI']
                print('bounds in points',round((v-ki)*100/n,2),round((v+ka)*100/n,2))
                if not diff['missing'] and typ=='P':
                    print('two-sided paired p',min(1,2*sum(math.comb(b+c,j) for j in range(min(b,c)+1))/2**(b+c)))

if __name__=='__main__':
    if len(sys.argv)>1:
        for s in prompts(sys.argv[1],sys.argv[2:]):
            print(s)
    else:
        report(HERE/'records')
