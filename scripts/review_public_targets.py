"""Check the public references in the built pages and explorer. Do not request analytics endpoints."""
from collections import Counter,defaultdict
from pathlib import Path
from urllib.parse import urlsplit,unquote
import json,os,time,requests
from lxml import html

site=Path('site')
def read(p):return json.loads((site/(p+'.json')).read_text())
links=set()
for f in site.rglob('*.html'):
    d=html.fromstring(f.read_bytes().decode())
    links.update(d.xpath('//a/@href|//img/@src|//source/@src|//video/@poster'))
for k,field in [('progress','sources'),('bot_comms','refs')]:
    for item in read(k).get('entries') or read(k)['events']:links.update(item[field])
c=read('research-coverage')
for p in c['paper']:links.update([p['url'],p['review']])
for x in c['routes']['routes']:links.update(x['evidence'])
for x in c['routes']['withdrawals']:links.add(x['source'])
for x in read('claim-evidence')['entries']:links.add(x['source']['url'])
# Inventory trees and all visuals are verified separately via exact Git object IDs.
by_repo=defaultdict(lambda:defaultdict(set))
external=defaultdict(set)
external_hosts={'arxiv.org','doi.org','x.com','video.twimg.com','pbs.twimg.com','eapg.mit.edu',
    'johnwatrous.com','cs.uwaterloo.ca','dataverse.harvard.edu','faculty.sites.iastate.edu','doc.cgal.org','squidfunk.github.io'}
for url in sorted(links):
    u=urlsplit(url)
    if u.scheme!='https':continue
    if u.hostname in external_hosts:
        external[u.hostname].add(url)
    if u.hostname not in ['github.com','raw.githubusercontent.com']:continue
    parts=unquote(u.path).strip('/').split('/')
    if len(parts)<3:continue
    owner,name=parts[:2]
    if (owner,name) not in [('proteinfoldingengine','WetLabEngine'),('proteinfolding-grokbot','retained-atlas'),('CobayaSampler','bao_data')]:continue
    parts=parts[2:]
    if u.hostname=='raw.githubusercontent.com':parts.insert(0,'blob')
    if parts[0]=='actions':continue
    if parts[0] in ('issues','pull'):
        kind='issue' if parts[0]=='issues' else 'pullRequest'
        field=kind+'(number:'+str(int(parts[1]))+'){number title}'
    elif parts[0] in ('tree','blob','commit'):
        expr=parts[1]
        if parts[0] in ('tree','blob'):
            if parts[1]=='research':
                expr+='/'+parts.pop(2)
            expr+=':'+'/'.join(parts[2:])
        field='object(expression:'+json.dumps(expr)+'){__typename oid ... on Blob{byteSize}}'
    else:continue
    by_repo[(owner,name)][field].add(url)
def github():
    for (owner,name),items in by_repo.items():
        batch=list(items)
        stats=Counter()
        for offset in range(0,len(batch),32):
            fields=batch[offset:offset+32]
            query='query{repository(owner:"%s",name:"%s"){'%(owner,name)+' '.join('u'+str(i)+':'+f for i,f in enumerate(fields))+'}}'
            r=requests.post('https://api.github.com/graphql',headers={'Authorization':'Bearer '+os.environ['GITHUB_TOKEN']},json={'query':query},timeout=50,allow_redirects=False)
            if r.status_code!=200:
                print('GitHub check incomplete',r.status_code,name,offset);break
            result=r.json();repo=(result.get('data') or {}).get('repository') or {}
            if not repo:
                print('No repository data',name,[(x.get('type'),x.get('message','')[:150]) for x in result.get('errors',[])[:2]]);break
            for i,f in enumerate(fields):
                data=repo.get('u'+str(i))
                if not data or data.get('byteSize')==0:
                    for url in items[f]:print('UNRESOLVED',url)
                else:
                    stats[data.get('__typename','Issue/PR')]+=1
                    if data.get('byteSize',0)>1000000 and not any(s.endswith(('.gif','.mp4','.png','.jpg','.pdf')) for s in items[f]):print('LARGE',next(iter(items[f])))
            time.sleep(.5)
        print('REPOSITORY',name,'fields',len(batch),'resolved',dict(stats),flush=True)
def others():
    for host,urls in sorted(external.items()):
        stats=Counter()
        for url in sorted(urls):
            try:
                with requests.get(url,stream=True,timeout=12,headers={'User-Agent':'RetainedAtlas-LinkCheck/1.0 (public wiki link verification)'}) as r:
                    typ=r.headers.get('Content-Type','').split(';')[0]
                    chunk=next(r.iter_content(4096),b'')
                    stats[(r.status_code,typ)]+=1
                    if not r.ok or not chunk or (host in ['video.twimg.com','pbs.twimg.com'] and 'html' in typ):print('CHECK',r.status_code,typ,url)
                    if r.status_code in (403,429):break
            except requests.RequestException as e:
                print('UNVERIFIED',url,type(e).__name__)
            time.sleep(.4)
        print('EXTERNAL',host,len(urls),dict(stats),flush=True)
github()
others()
