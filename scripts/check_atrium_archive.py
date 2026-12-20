"""Verify AR-0015 through AR-0018 against a local copy of the public GR Work folder.

Run python scripts/check_atrium_archive.py "/path/to/WetLabEngine/Tmp/TOE/GR Work"
with Python 3.10+ and assertions enabled. Reads original bytes and the saved rows.
No network access, model execution, training or numerical regeneration.
"""
import csv
from hashlib import sha1, sha256
import json
from math import isclose
from pathlib import Path
from statistics import mean
import sys

ROOT = Path(__file__).resolve().parents[1]


def read_table(path):
    with path.open(newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def check_sources(folder):
    register = json.loads((ROOT / "progress/historical_recoveries.json").read_text())
    entries = {item["id"]: item for item in register["entries"]}
    total = 0
    for i in range(15, 19):
        entry = entries[f"AR-{i:04}"]
        for item in entry["sources"]:
            raw = (folder / item["path"]).read_bytes()
            assert sha256(raw).hexdigest() == item["sha256"], item["path"]
            assert sha1(f"blob {len(raw)}\0".encode() + raw).hexdigest() == item["git_blob"]
            total += 1
        for plot in entry.get("replay_figures", []):
            raw = (ROOT / "docs" / plot["path"]).read_bytes()
            assert sha256(raw).hexdigest() == plot["sha256"]
    movie = ROOT / "docs/assets/history/v745/atrium_metric_flow.mp4"
    assert movie.read_bytes() == (folder / movie.name).read_bytes()
    assert (folder / "AtriumSimulation.py").read_bytes() == (
        folder / "V745_omega_replication_package/v745_replicate_omega_branch.py"
    ).read_bytes()
    print(f"{total} source paths verified. Movie matches. Both renderer files are identical.")


def compare(rows, key):
    """AUC for low capacity (label 1). Ties receive half credit."""
    low = [float(row[key]) for row in rows if row["label"] == "1"]
    high = [float(row[key]) for row in rows if row["label"] == "0"]
    return mean((x > y) + 0.5 * (x == y) for x in low for y in high)


def check_v737(folder):
    rows = read_table(folder / "v737_main_metrics.csv")
    groups = [{int(r["pair_id"]): r for r in rows if r["label"] == v} for v in ("0", "1")]
    high, low = groups
    assert len(rows) == 840 and high.keys() == low.keys() == set(range(420))
    for i in high:
        a, b = high[i], low[i]
        for key in ("family", "passive_mean", "passive_curvature"):
            assert a[key] == b[key]
        for key in ("atrium_scalar", "restoration_residual"):
            assert float(a[key]) < float(b[key])
    errors = []
    for a in high.values():
        for b in low.values():
            x, y = float(a["atrium_scalar"]), float(b["atrium_scalar"])
            assert x != y
            if x > y:
                errors.append((a["family"], b["family"]))
    assert len(errors) == 7052 and sum(a != b for a, b in errors) == 7039
    assert {a for a, _ in errors} == {"gaussian_packet"}
    assert compare(rows, "restoration_residual") == 1.0
    assert isclose(compare(rows, "atrium_scalar"), 169348 / 176400)
    print("V737 matched 420/420. Pooled reversals 7052/176400, 7039 across families.")


def blocks(rows):
    # Both original CSVs restart run_id twice. The order is inferred from the
    # gaps and agreement of each block with the named summaries in the JSON.
    cuts = [0] + [i for i in range(1, len(rows))
                  if int(rows[i]["run_id"]) < int(rows[i-1]["run_id"])] + [len(rows)]
    return [rows[start:end] for start, end in zip(cuts, cuts[1:])]


def check_v745(folder):
    result = json.loads((folder / "v745_omega_replication_results.json").read_text())
    runs = blocks(read_table(folder / "v745_omega_run_metrics.csv"))
    steps = blocks(read_table(folder / "v745_omega_coarse_law_metrics.csv"))
    assert list(map(len, runs)) == [140, 140, 120]
    assert list(map(len, steps)) == [3780, 3780, 3240]
    assert min(float(r["omega_mean"]) for group in runs for r in group) > 1.12
    model = result["train_law_fit"]
    beta = model["beta"]
    for name, group, stream in zip(("main", "null", "noisy"), runs, steps):
        for key in ("omega_mean", "omega_p90", "omega2_mean", "passive_mean", "passive_curv"):
            assert isclose(compare(group, key), result["omega_" + name][key + "_auc"])
        # Reuse the archived predictions and separately evaluate the stored
        # linear coefficients. Roundoff/regularization need not be identical.
        for row in stream:
            prediction = beta[0] + sum(
                weight * (float(row[key]) - center) / scale
                for weight, key, center, scale in zip(
                    beta[1:], model["terms"], model["mean"], model["sd"], strict=True)
            )
            assert abs(prediction - float(row["pred"])) < 3e-10
        actual = [float(r["d_logom_mean"]) for r in stream]
        avg = mean(actual)
        r2 = 1 - sum((a - float(r["pred"]))**2 for a, r in zip(actual, stream)) / sum(
            (a - avg)**2 for a in actual)
        assert abs(r2 - result["law_" + name]["r2"]) < 1e-8
        print(f"V745 {name} mean Omega AUC {compare(group, 'omega_mean'):.6f}, change R² {r2:.6f}")


def check_v759(folder):
    rows = read_table(folder / "v759_1_dual_branch_scores.csv")
    summary = json.loads((folder / "v759_1_dual_branch_source_freeze_results.json").read_text())["summary"]
    assert len(rows) == summary["n_conditions"] == 24
    for key in ("G_r2", "R_r2", "G_corr", "R_corr"):
        values = [float(row[key]) for row in rows]
        assert isclose(mean(values), summary["mean_" + key])
        assert isclose(min(values), summary["min_" + key])
        print(f"V759.1 {key} mean {mean(values):.6f}, minimum {min(values):.6f}")


if __name__ == "__main__":
    if not __debug__ or len(sys.argv) != 2:
        raise SystemExit(__doc__)
    source = Path(sys.argv[1])
    check_sources(source)
    check_v737(source / "V737_atrium_reproducibility_bundle/outputs")
    check_v745(source / "V745_omega_replication_package/outputs")
    check_v759(source / "V771_peer_review_packet")
