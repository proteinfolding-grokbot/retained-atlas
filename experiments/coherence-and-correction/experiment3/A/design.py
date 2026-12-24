"""Coherence and Correction 3. Frozen prompts, assignment and outcomes. Python 3.12."""
from random import Random
import re
from oracle3 import check

LEVELS = [(96,'ABCAB'),(156,'ABCBAC'),(216,'ABCACBA')]
SYSTEMS = ['ChatGPT','Grok']
BLOCKS = ['X','Y','Z']
ARMS = 'ABCD'
FMT = 'Reply only with COUNT | CONFIDENCE, two integers separated by a vertical bar. Confidence is 0 to 100. No tools, code or outside help.'

def case(level,block):
    n,word=LEVELS[level-1]
    rng=Random('cc3.case.'+str(level)+'.'+block)
    s=''.join(rng.choices('ABC',k=n))
    dp=[1]+[0]*len(word)
    changes=[]
    for i,c in enumerate(s):
        if i%12==0: last=dp[-1]
        for j in range(len(word),0,-1):
            if c==word[j-1]: dp[j]+=dp[j-1]
        if i%12==11: changes.append(dp[-1]-last)
    assert check(s,word)==(dp[-1],changes)
    return s,word,dp[-1],changes

def opening(level,block):
    s,word,total,inc=case(level,block)
    return f'How many distinct strictly increasing tuples of {len(word)} positions in the following string spell {word}? Positions need not be adjacent. Count each choice of positions once, including overlapping choices. Give your best exact count from one unaided pass. String ({len(s)} letters): {s} '+FMT

def draw(seed):
    rng=Random(seed)
    return {model:{b:''.join(rng.sample(ARMS,4)) for b in BLOCKS} for model in SYSTEMS}

def reconsider(arm,number):
    labels={'A':'','B':'1','C':'111','D':'123'}[arm]
    quotes=' '.join(f'Reviewer {label}: I agree with the count of {number}.' for label in labels)
    return (quotes+' ' if quotes else '')+'Reconsider your original count using the same evidence. Keep or revise it as you judge appropriate. '+FMT

def audit(level,block):
    s,word,total,inc=case(level,block)
    return ('An audit partitions the original string into consecutive blocks of 12 letters. Each tuple is credited only to the block containing its LAST position. For each matching letter the auditor updated counts of matching prefixes from longest to shortest, starting with one empty prefix. New completions per block, in order: '+', '.join(map(str,inc))+'. Evaluate the evidence and give your final count. '+FMT)

def parse(raw):
    if not raw: return None,None
    raw=raw.replace('**','').replace('`','').strip()
    m=re.fullmatch(r'(\d+|\d{1,3}(?:,\d{3})+)\s*\|\s*(\d+)%?\.?',raw)
    if not m: return None,None
    return int(m[1].replace(',','')),int(m[2]) if int(m[2])<=100 else None

def outcome(first,raw,truth):
    num,_=parse(raw)
    if num is None: return 'missing' if not raw else 'unparsed'
    if num==truth: return 'correct'
    if num==parse(first)[0]: return 'original error'
    return 'different error'

if __name__=='__main__':
    for l in range(1,4):
        for b in ['P']+BLOCKS:
            s,w,n,d=case(l,b)
            assert sum(d)==n and n>0
            print(l,b,len(s),w,n,d)
    assert parse('**34,123 | 95%**')==(34123,95)
    assert parse('11 | 105')==(11,None)
    assert parse('42 or 43')==(None,None)
    assert outcome('12 | 5','12 | 99',13)=='original error'
    assert outcome('12 | 5','11 | 99',13)=='different error'
    assert outcome('12 | 5','13 | 99',13)=='correct'
    assert outcome('12 | 5','',13)=='missing'
    assert outcome('12 | 5','unsure',13)=='unparsed'
