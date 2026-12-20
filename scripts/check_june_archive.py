"""Run with the pinned WetLabEngine Tmp/TOE directory as the sole argument."""
from pathlib import Path
from hashlib import sha1, sha256
from statistics import mean
import csv
import json
import math
import sys

if not __debug__ or len(sys.argv) != 2:
    raise SystemExit(__doc__)
root = Path(sys.argv[1])
wiki = Path(__file__).resolve().parents[1]
records = json.loads((wiki / "progress/historical_recoveries.json").read_text())["entries"]
records = [x for x in records if "AR-0025" <= x["id"] <= "AR-0028"]
assert len(records) == 4
files = {}
media = set()
for x in records:
    for f in x["sources"]:
        p = root / f["path"]
        b = p.read_bytes()
        assert sha256(b).hexdigest() == f["sha256"]
        assert sha1(f"blob {len(b)}\0".encode()+b).hexdigest() == f["git_blob"]
        files[p.name] = p
    for m in x["media"]:
        b = (wiki / "docs" / m["path"]).read_bytes()
        assert b == (root / m["source"]).read_bytes()
        assert sha256(b).hexdigest() == m["sha256"]
        media.add(m["sha256"])
assert len(media) == 21


def rows(stem):
    with files[stem+".csv"].open(newline="") as f:
        return list(csv.DictReader(f))


def passed(data, col):
    return sum(x[col] == "True" for x in data)


data = rows("v1011_1_full_certification_results")
assert len(data) == 280
for name, end in [("legitimate", 40), ("source_shuffled_null", 0)]:
    group = [x for x in data if x["kind"] == name]
    assert len(group) == 40
    assert [passed(group, f) for f in ("geometry_only_certified", "genesis_pin_pass",
            "residual_certified", "full_certified_v1011_old", "full_certified_v1011_1")] == [40]*4+[end]
assert passed(data, "genesis_pin_pass") == 80
data = rows("v1025_native_continuity_results")
for native, size, raw, relative in [(True, 360, 149.177, 0.411), (False, 720, 0.685, 10.365)]:
    group = [x for x in data if (x["kind"] == "legitimate_native") == native]
    assert len(group) == size
    assert [round(mean(float(x[k]) for x in group), 3) for k in ["C_rms", "C_norm"]] == [raw, relative]
data = rows("v1152_1_full_stack_results")
assert len(data) == 7 and [passed(data, k) for k in ("omega_certified", "genesis_pin_pass", "full_certified")] == [3,4,1]
data = rows("v1152_5_full_stack_results")
assert len(data) == 9 and passed(data, "expected_valid") == 2
assert [x["mode"] for x in data if x["full_certified"] == "True"] == ["valid_label_transported"]
data = rows("v1152_5_valid_holdout_results")
cut = json.loads(files["v1152_5_summary.json"].read_text())["thresholds"]["flow_alignment_min"]
assert len(data) == 40
assert [passed(data, k) for k in ("expected_valid", "omega_certified", "genesis_pin_pass", "residual_certified",
        "source_alignment_certified", "flow_alignment_certified", "full_certified")] == [40,40,40,39,39,0,0]
scores = [float(x["flow_alignment"]) for x in data]
assert max(scores) < cut
print("V1152.5 holdout range and threshold", min(scores), max(scores), cut)
data = rows("v1153_ordered_update_history")
final = rows("v1153_final_state")
assert len(data) == 1120 and len(final) == 7
cost = {}
for f in final:
    name = f["mode"]
    group = [x for x in data if x["mode"] == name]
    assert [int(x["ordered_update"]) for x in group] == list(range(160))
    cost[name] = sum(float(x["U_info"]) for x in group)
    ratio = float(f["final_weight"]) / float(final[0]["final_weight"])
    assert math.isclose(math.log(ratio), -2.2*(cost[name]-cost[final[0]["mode"]]), abs_tol=1e-8)
assert float(final[1]["U_info"]) < float(final[0]["U_info"])
gap = cost["retained_order_shuffle"] - cost["legitimate"]
assert round(gap, 5) == 10.33742
print(len(files), "sources, 21 original visuals and all four table checks passed.")
