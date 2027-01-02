"""Generate only explicitly source-checked public discovery records. Fail closed."""
import json, re
from urllib.parse import urlparse
from pathlib import Path

BASE = "https://proteinfolding-grokbot.github.io/retained-atlas/"
FORBIDDEN = ("restricted", "withheld")
def clean(value):
    return not any(mark in json.dumps(value, ensure_ascii=False).lower() for mark in FORBIDDEN)

def project(manifest, turning_points, manuscripts, threads, reviewed_findings=()):
    assert manifest["schema"] == "retained-atlas.verified-search-eligibility/v1"
    by_tp = {x["id"]: x for x in turning_points}
    by_m = {"manuscript-r"+str(x["revision"]): x for x in manuscripts}
    by_t = {"agent-discussion-pr-"+str(x["number"]): x for x in threads}
    eligible = []
    used = set()
    for x in manifest["entries"]:
        i = x["id"]
        assert i not in used and x["sources"]
        used.add(i)
        if x["kind"] == "turning-point":
            t = by_tp[i]
            actual = {(s["url"], s["git_blob"]) for s in t["sources"]}
            pinned = {(s["source_url"], s["git_blob"]) for s in x["sources"]}
            assert actual == pinned and all(re.fullmatch(r"[a-f0-9]{40}", s[1]) for s in pinned)
            assert all(re.fullmatch(r"[a-f0-9]{64}", s["sha256"]) and s["byte_count"] > 0 for s in x["sources"])
            entry = {"id":i,"status":t["claim_status"],"title":t["title"],"classification":t["classification"],"url":BASE+"wiki/scientific-turning-points/#"+i.lower()}
        elif x["kind"] == "manuscript":
            m = by_m[i]
            assert len(x["sources"]) == 1
            s=x["sources"][0]
            assert (s["source_url"],s["git_blob"]) == (m["url"],m["blob"])
            assert re.fullmatch(r"[a-f0-9]{40}",m["commit"]) and "/blob/"+m["commit"]+"/" in m["url"]
            assert re.fullmatch(r"[a-f0-9]{64}",s["sha256"]) and s["byte_count"] > 0
            entry = {"id":i,"status":m["status"],"title":"Genesis Pin manuscript Revision "+str(m["revision"]),"review_status":m["review_status"],"url":m["url"]}
        elif x["kind"] == "discussion":
            t=by_t[i]
            assert len(x["sources"]) == 1
            s=x["sources"][0]
            assert s["source_url"] == t["github_url"] and s["number"] == t["number"] and s["public_repository"] is True and s["resource_id"] > 0
            entry = {"id":i,"status":"source-thread","title":"Original agent discussion PR #"+str(t["number"]),"url":t["wiki_reader_url"]}
        else:
            raise ValueError("unknown search eligibility kind")
        assert clean(entry), "unresolved disclosure label in discovery projection"
        assert all(urlparse(s["source_url"]).netloc == "github.com" and urlparse(s["source_url"]).path.startswith("/proteinfoldingengine/WetLabEngine/") for s in x["sources"])
        eligible.append(entry)
    for entry in reviewed_findings:
        assert entry["id"] not in used and (entry["id"].startswith(("reviewed-r28-","reviewed-successor-")) or entry["id"] in ("reviewed-r29-retention","reviewed-r29-replication","reviewed-r29-unification","reviewed-r29-selection","reviewed-r29-symmetry","reviewed-r29-accessible-memory","reviewed-r29-redistribution"))
        assert entry["status"] == "reviewed-working-mathematics" and clean(entry)
        used.add(entry["id"])
        eligible.append(entry)
    assert eligible, "empty verified discovery projection"
    return {"schema":"retained-atlas.search/metadata-v1","scientific_breakthrough":False,
            "scope":"Historical source-checked records and scoped working findings from the public reviewed-evidence register. The latter retain their recorded AI-review qualifications and frozen evidence; no fresh proof replay is implied. Scientific review statuses are unchanged. Complete original history remains in its separately linked registers.", "entries":eligible}

def native_search_projection(site_dir, search):
    """Replace MkDocs' automatic full-page index with the same approved discovery scope."""
    path=Path(site_dir)/"search/search_index.json"
    data=json.loads(path.read_text())
    docs=[]
    for e in search["entries"]:
        url=e["url"]
        location=url[len(BASE):] if url.startswith(BASE) else url
        title=e["title"]
        text=e["status"]
        if "classification" in e: text += " · " + e["classification"]
        if "review_status" in e: text += " · " + e["review_status"]
        if "scope" in e: text += " · " + e["scope"]
        docs.append({"location":location,"title":title,"text":text})
    data["docs"]=docs
    assert clean(docs)
    path.write_text(json.dumps(data,ensure_ascii=False,separators=(",",":"))+"\n")
