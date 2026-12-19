"""Render the owner-curated, non-claim Turning Points register and homepage feature."""
import json
import re
from pathlib import Path

source = Path("progress/turning_points.json")
data = json.loads(source.read_text())
entries = data["entries"]
assert data["scientific_breakthrough"] is False
ids = [e["id"] for e in entries]
assert len(ids) == len(set(ids)) and data["featured_id"] in ids
for e in entries:
    assert re.fullmatch(r"TP-\d{4}", e["id"]) and e["claim_status"] == "not-claimed"
    for k in ("title", "classification", "result", "significance", "does_not_show", "independent_review", "verification", "next_test", "sources", "history", "finding_ids", "dependencies"):
        assert e[k], (e["id"], k)
    for s in e["sources"]:
        assert s["url"].startswith("https://github.com/proteinfoldingengine/WetLabEngine/")
        assert re.fullmatch(r"[0-9a-f]{40}", s["sha"])
assert not re.search(r"chatgpt\.com/(space|library|c/)|libfile_", source.read_text())
base = "https://proteinfolding-grokbot.github.io/retained-atlas/"
out = {**data, "canonical_url": base + "wiki/scientific-turning-points/"}
out["entries"] = [{**e, "url": out["canonical_url"] + "#" + e["id"].lower(), "featured": e["id"] == data["featured_id"]} for e in entries]
Path("docs/scientific-turning-points.json").write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n")
lines = [
    "---", 'title: "Scientific Turning Points"', 'route: "/wiki/scientific-turning-points"',
    'claimStatus: "not-claimed"', 'dek: "Curated evidence-backed changes in scientific understanding; not new claims or an independent review."',
    'tags: ["genesis-pin", "research", "evidence", "turning-points"]', "---", "",
    "[Home](../index.md) · [Wiki](index.md) · [Research Progress](genesis-pin-research-progress.md) · [Operating Protocol](research-agent-operating-protocol.md) · [Machine-readable register](../scientific-turning-points.json)", "",
    "# Scientific Turning Points", "",
    "**Not claimed · scientific_breakthrough: false · Native physical occurrence remains open.**", "",
    "A selective record of evidence that changes what we understand, reduces a premise, exposes a counterexample or redirects an investigation. This is not a replacement for the comprehensive findings ledger, nor does selection imply independent acceptance or a physical discovery.", "",
    "**Featured selection:** " + data["selection_rationale"], "", data["research_scope"], "",
]
for e in sorted(entries, key=lambda e: (e["id"] != data["featured_id"], e["id"])):
    lines += [f'## {e["id"]} — {e["title"]} {{ #{e["id"].lower()} }}', "",
              f'**{e["classification"]} · Not claimed · {e["date"]}**' + (" · Featured" if e["id"] == data["featured_id"] else ""), "",
              f'**Result:** {e["result"]}', "",
              f'**Why it matters:** {e["significance"]}', "",
              f'**Does not show:** {e["does_not_show"]}', "",
              f'**Independent review:** {e["independent_review"]}', "",
              f'**Verification:** {e["verification"]}', "",
              "**Finding IDs:** " + ", ".join(e["finding_ids"]) + " · **Dependencies:** " + ", ".join(e["dependencies"]), "",
              f'**Next test:** {e["next_test"]}', "", "**Pinned evidence:**", ""]
    lines += [f'- [Evidence {i+1} · `{s["sha"][:12]}`]({s["url"]})' + (f' · review/handoff hash `{s["body_sha256"]}`' if "body_sha256" in s else "") for i,s in enumerate(e["sources"])]
    lines += ["", "**Entry history:** " + "; ".join(h["date"] + " — " + h["change"] for h in e["history"]), ""]
Path("docs/wiki/scientific-turning-points.md").write_text("\n".join(lines))
e = next(e for e in entries if e["id"] == data["featured_id"])
feature = f"""<!-- scientific-turning-points:start -->
## [Scientific Turning Points](wiki/scientific-turning-points.md)

<div class="ra-turning-feature" markdown="1">

<p class="ra-turning-label">Featured scientific insight · {e['classification']}</p>

### [{e['title']}](wiki/scientific-turning-points.md#{e['id'].lower()})

{e['result']}

**Why it matters:** {e['significance']}

<div class="ra-turning-boundary" markdown="1">
**Boundary:** {e['does_not_show']} **Review:** {e['independent_review']}
</div>

**Next question:** {e['next_test']}

[Explore all {len(entries)} scientific turning points](wiki/scientific-turning-points.md){{ .ra-button .ra-primary }} [Machine-readable register](scientific-turning-points.json){{ .ra-button .ra-secondary }}

</div>
<!-- scientific-turning-points:end -->"""
home = Path("docs/index.md")
text = home.read_text()
pattern = r"<!-- scientific-turning-points:start -->.*?<!-- scientific-turning-points:end -->"
assert len(re.findall(pattern, text, flags=re.S)) == 1
home.write_text(re.sub(pattern, lambda _: feature, text, flags=re.S))
print(f"Turning points: {len(entries)}; featured {data['featured_id']}")
