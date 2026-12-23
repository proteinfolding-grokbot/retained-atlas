"""Verify the projection and negative controls; never include excluded register data."""
import copy,json
from pathlib import Path
from verified_search import project, native_search_projection, clean, BASE

def read(p): return json.loads(Path(p).read_text())
manifest=read('progress/search_eligibility.json')
tp=read('progress/turning_points.json')['entries']
ms=read('progress/public_evidence.json')['manuscripts']
threads=read('docs/agent-discussion.json')['threads']
result=project(manifest,tp,ms,threads)
published=read('docs/search.json')
working=read('progress/public_evidence.json')['current_working_manuscript']
metadata=published.pop('current_working_manuscript')
assert metadata=={k:working[k] for k in ["revision","commit","blob","url","references","adopted_reference_count","reviewed_through","status"]}
assert '/blob/'+metadata['commit']+'/' in metadata['url']
assert len(metadata['blob'])==40 and metadata['adopted_reference_count']<=metadata['references']
assert result == published
assert all(entry['url'] != metadata['url'] for entry in result['entries'])
assert len(result['entries'])==len(manifest['entries'])
assert clean(result['entries'])
ids={r['id'] for r in result['entries']}
assert ids=={r['id'] for r in manifest['entries']} and len(ids)==len(result['entries'])
assert all(r['id'].startswith(('TP-','manuscript-r','agent-discussion-pr-')) for r in result['entries'])

def rejects(f):
    a,b,c,d=map(copy.deepcopy,(manifest,tp,ms,threads))
    f(a,b,c,d)
    try: project(a,b,c,d)
    except (AssertionError,KeyError,ValueError):return
    raise AssertionError("invalid source projection unexpectedly accepted")
rejects(lambda a,b,c,d:a['entries'].append(copy.deepcopy(a['entries'][0])))
rejects(lambda a,b,c,d:a['entries'][0]['sources'][0].update(git_blob='0'*40))
rejects(lambda a,b,c,d:next(x for x in b if x['id']==a['entries'][0]['id']).update(claim_status='restricted'))
rejects(lambda a,b,c,d:next(x for x in b if x['id']==a['entries'][0]['id']).update(title='withheld'))
rejects(lambda a,b,c,d:a['entries'][0].update(kind='unresolved'))
p=Path('site/search/search_index.json')
if p.exists():
    data=json.loads(p.read_text())
    assert len(data['docs'])==len(result['entries'])
    assert all(x['title']==e['title'] for x,e in zip(data['docs'],result['entries']))
    from urllib.parse import urljoin
    for doc, entry in zip(data["docs"], result["entries"]):
        assert urljoin(BASE, doc["location"]) == entry["url"], entry["id"]
    assert clean(data['docs'])
print(f"Verified search projection: {len(ids)} entries; negative controls passed; full source registers unchanged")
