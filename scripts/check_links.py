"""Offline internal link checker for the built site/ directory: every internal href/src
(and #anchor) must resolve. External links are not fetched (X/GitHub rate-limit CI)."""
import os,sys,glob,urllib.parse
from bs4 import BeautifulSoup
ROOT='site'; bad=[]; ids={}
import re
SITE=urllib.parse.urlparse(re.search(r'^site_url:\s*(\S+)',open('mkdocs.yml').read(),re.M).group(1))
PREFIX=SITE.path or '/'
def page_ids(f):
    if f not in ids:
        s=BeautifulSoup(open(f,encoding='utf-8').read(),'lxml'); ids[f]={e['id'] for e in s.find_all(id=True) if e.get_text(strip=True) or e.find(['img','video','svg'])}
    return ids[f]
n=0
for f in glob.glob(ROOT+'/**/*.html',recursive=True):
    s=BeautifulSoup(open(f,encoding='utf-8').read(),'lxml')
    for e in s.find_all(['a','img','source','video','link','script']):
        for at in ('href','src','poster'):
            u=e.get(at)
            if not u:
                if e.name=='a' and at=='href' and e.get_text(strip=True):
                    bad.append(f'{f}: link text without a destination')
                continue
            p=urllib.parse.urlparse(u)
            if p.netloc and p.netloc != SITE.netloc: continue
            if p.scheme and p.scheme not in ('http','https'): continue
            n+=1
            if p.path.startswith('/'):
                rp=p.path[len(PREFIX):] if p.path.startswith(PREFIX) else None
                if rp is None: bad.append(f'{f[len(ROOT)+1:]}: {u} (outside site)'); continue
                t=os.path.join(ROOT,urllib.parse.unquote(rp))
            else: t=os.path.normpath(os.path.join(os.path.dirname(f),urllib.parse.unquote(p.path))) if p.path else f
            if os.path.isdir(t): t=os.path.join(t,'index.html')
            if not os.path.isfile(t) or not os.path.getsize(t): bad.append(f'{f[len(ROOT)+1:]}: {u} (missing or empty)'); continue
            if p.fragment and t.endswith('.html') and urllib.parse.unquote(p.fragment) not in page_ids(t):
                bad.append(f'{f[len(ROOT)+1:]}: {u} (missing or empty anchor)')
print(f'{n} internal links checked, {len(bad)} broken')
for b in bad[:200]: print(' -',b)
sys.exit(1 if bad else 0)
