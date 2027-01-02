"""Verify the projection and negative controls; never include excluded register data."""
import copy,json
from pathlib import Path
from verified_search import project, native_search_projection, clean, BASE
from reviewed_findings import reviewed_projection, record

def read(p): return json.loads(Path(p).read_text())
manifest=read('progress/search_eligibility.json')
tp=read('progress/turning_points.json')['entries']
ms=read('progress/public_evidence.json')['manuscripts']
threads=read('docs/agent-discussion.json')['threads']
register=read('progress/public_evidence.json')
reviewed=reviewed_projection(register)
result=project(manifest,tp,ms,threads,reviewed['entries'])
turning=read('docs/scientific-turning-points.json')
assert turning['entries']==tp and turning['reviewed_findings']==reviewed['entries']
assert turning['reviewed_findings_coverage']==reviewed['coverage']
assert reviewed['entries'] and reviewed['coverage']['indexed']==len(reviewed['entries'])
assert len({(x['proof_url'],x['review_url']) for x in reviewed['entries']})==len(reviewed['entries'])
assert sum(reviewed['coverage'][k] for k in ('indexed','duplicate_proof_review_pairs','not_indexed_by_projection'))==sum(reviewed['coverage'][k] for k in ('numbered_records','companion_records','successor_records','consolidation_records','symmetry_records','redistribution_records','accessible_memory_records','selection_records','unification_records','replication_records'))
for x in reviewed['entries']:
    assert x['status']=='reviewed-working-mathematics' and x['scope'] and x['review_status']
    assert ('id="'+x['id']+'"') in Path('docs/wiki/scientific-turning-points.md').read_text()
latest=copy.deepcopy(register['reviewed_extensions'][-1])
cutoff=register['r28_working_archive']['reviewed_through']
assert record(latest,True,cutoff) is not None
for field,value in [('proof_url','https://example.org/proof'),('evidence_commit','0'*40),('review_url','https://example.org/review'),('review_status',''),('scope','withheld')]:
    bad=copy.deepcopy(latest); bad[field]=value
    assert record(bad,True,cutoff) is None
published=read('docs/search.json')
working=read('progress/public_evidence.json')['current_working_manuscript']
metadata=published.pop('current_working_manuscript')
assert metadata=={k:working[k] for k in ["revision","commit","blob","url","references","adopted_reference_count","reviewed_through","status"]}
assert '/blob/'+metadata['commit']+'/' in metadata['url']
assert len(metadata['blob'])==40 and metadata['adopted_reference_count']<=metadata['references']
assert result == published
assert [x['id'] for x in result['entries'] if x['url']==metadata['url']]==['manuscript-r29']
assert metadata['revision']==29 and reviewed['entries'][-1]['manuscript_url']==metadata['url']
for field in ('proof_url','proof_blob','review_url','reviewed_draft','scope','review_status'):
    bad=copy.deepcopy(register)
    bad['r29_consolidation'][field]=''
    try: reviewed_projection(bad)
    except ValueError: pass
    else: raise AssertionError("missing R29 evidence accepted: "+field)
assert len(result['entries'])==len(manifest['entries'])+len(reviewed['entries'])
assert clean(result['entries'])
ids={r['id'] for r in result['entries']}
assert ids=={r['id'] for r in manifest['entries']}|{r['id'] for r in reviewed['entries']} and len(ids)==len(result['entries'])
assert all(r['id'].startswith(('TP-','manuscript-r','agent-discussion-pr-','reviewed-r28-','reviewed-successor-','reviewed-r29-')) for r in result['entries'])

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

assert next(x for x in reviewed["entries"] if x["id"]=="reviewed-r29-replication")
for key in register["r29_replication"]:
    bad=copy.deepcopy(register)
    bad["r29_replication"][key]=""
    try: reviewed_projection(bad)
    except ValueError: pass
    else: raise AssertionError(key)

assert next(x for x in reviewed["entries"] if x["id"]=="reviewed-r29-unification")
for key in register["r29_unification"]:
    bad=copy.deepcopy(register)
    bad["r29_unification"][key]=""
    try: reviewed_projection(bad)
    except ValueError: pass
    else: raise AssertionError(key)

assert next(x for x in reviewed["entries"] if x["id"]=="reviewed-r29-selection")
for key in register["r29_selection"]:
    bad=copy.deepcopy(register)
    bad["r29_selection"][key]=""
    try: reviewed_projection(bad)
    except ValueError: pass
    else: raise AssertionError(key)

assert next(x for x in reviewed["entries"] if x["id"]=="reviewed-r29-symmetry")
for key in register["r29_symmetry"]:
    bad=copy.deepcopy(register)
    bad["r29_symmetry"][key]=""
    try: reviewed_projection(bad)
    except ValueError: pass
    else: raise AssertionError(key)

assert next(x for x in reviewed["entries"] if x["id"]=="reviewed-r29-accessible-memory")
for key in register["r29_accessible_memory"]:
    bad=copy.deepcopy(register)
    bad["r29_accessible_memory"][key]=""
    try: reviewed_projection(bad)
    except ValueError: pass
    else: raise AssertionError(key)

assert next(x for x in reviewed["entries"] if x["id"]=="reviewed-r29-redistribution")
for key in register["r29_redistribution"]:
    bad=copy.deepcopy(register)
    bad["r29_redistribution"][key]=""
    try: reviewed_projection(bad)
    except ValueError: pass
    else: raise AssertionError(key)

# The featured hypothesis, public register and discovery links share one edition.
assert turning["current_working_manuscript"] == metadata
assert turning["scientific_breakthrough"] is False
principle = turning["candidate_principle"]
assert principle["manuscript_url"] == metadata["url"]
assert principle["status"] == "candidate principle"
assert principle["turning_points"] == [f"TP-{n:04d}" for n in range(29,36)]
assert set(principle["turning_points"]).issubset(ids)
assert all(x["claim_status"] == "not-claimed" for x in tp if x["id"] in principle["turning_points"])
assert turning["featured_id"] in ids
assert len(reviewed["entries"]) == turning["reviewed_findings_coverage"]["indexed"]
