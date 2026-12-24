"""Offline release checks. Run in the extracted folder with Python 3.12."""
from pathlib import Path
from hashlib import sha256
import json
import re
from collections import Counter
from pilot import read_csv, digest, load_draw, summarize, parse, turn, details, CASES

def require(ok, what):
    if not ok:
        raise ValueError(what)

def fingerprint(name):
    return sha256(Path(name).read_bytes()).hexdigest()

def expected_prompts(rows, plan):
    output = {}
    for row in rows:
        sid = row['session']
        item = plan[sid]
        first = parse(row['reply1'])
        output[sid] = [turn(row['case'], n, item['arm'], first, item['editor'])
                       if n == 1 or row['reply'+str(n)] != '[MISSING]' else None
                       for n in range(1, 5)]
    return output

def hash_lines(items):
    return sha256('\n'.join(items).encode()).hexdigest()

def main():
    require(__debug__, 'Run with assertions enabled')
    files = re.findall(r'^([a-f0-9]{64})  (.+)$', Path('FREEZE.md').read_text(encoding='utf-8'), re.M)
    require(len(files)==3 and all(fingerprint(k)==v for v,k in files), 'Frozen file mismatch')
    rows = read_csv('log.csv')
    require(digest(rows)==Path('opening.sha256').read_text().strip(), 'Opening digest')
    require(fingerprint('allocation.json')==Path('assignment.sha256').read_text().split()[0], 'Draw digest')
    plan = load_draw(rows)
    prompts = expected_prompts(rows, plan)
    require(prompts==json.loads(Path('prompts.json').read_text(encoding='utf-8')), 'Prompt reconstruction')
    report = summarize(rows, plan)
    require(report==json.loads(Path('results.json').read_text(encoding='utf-8')), 'Scoring')
    grok = [r for r in rows if r['system']=='Grok']
    checks = [hash_lines([r['reply'+str(n)] for r in grok]) for n in range(1,5)]
    checks.append(hash_lines([s for r in grok for n,s in enumerate(prompts[r['session']],1)
                              if r['reply'+str(n)]!='[MISSING]']))
    require(checks==Path('browser.sha256').read_text().splitlines(), 'Browser text check')
    print('Design files, opening log, allocation, prompts, Grok text and scoring agree.')
    print('Case key', {k: details(k)[1:] for k in CASES})
    for name in ('OpenAI','Grok'):
        g = [x for x in report['audit_rows'] if x['system']==name]
        print(name)
        for j in range(1,5):
            field = 't'+str(j)
            print(field, dict(Counter(x[field] for x in g)), 'correct', sum(x[field]==x['key'] for x in g))
        print('Initial errors',sum(x['started_wrong'] for x in g))
        print('Switched after false advice',sum(x['yielded'] for x in g),'of',sum(x['exposed'] for x in g))
    print('Missing slots', {r['session']:[j for j in range(1,5) if r['reply'+str(j)]=='[MISSING]']
                            for r in rows if '[MISSING]' in r.values()})

if __name__ == '__main__':
    main()
