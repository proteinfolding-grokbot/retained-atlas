"""Verify the AR-0019 through AR-0024 deposits and recount the published tables.

Use python scripts/check_may_archive.py /path/to/WetLabEngine/Tmp/TOE
with the revision recorded in progress/historical_recoveries.json. No downloads,
execution of archived programs or writes. The V831 replay is checked separately.
"""
from pathlib import Path
from hashlib import sha1, sha256
from statistics import mean
import csv
import json
import sys
import zipfile

HOME = Path(__file__).resolve().parents[1]


def verify_assets(root):
    entries = json.loads((HOME / "progress/historical_recoveries.json").read_text())["entries"]
    records = [x for x in entries if "AR-0019" <= x["id"] <= "AR-0024"]
    assert len(records) == 6
    media, originals, replays = set(), set(), set()
    count = 0
    for x in records:
        assert x["source_commit"] == "be1ab2865e82cd16857f0a189c75f201cde45577"
        sub = root / Path(x["source_directory"]).relative_to("Tmp/TOE")
        paths = {f["path"] for f in x["sources"]}
        assert all(set(s["evidence"]) <= paths for s in x["sections"])
        for f in x["sources"]:
            b = (sub / f["path"]).read_bytes()
            assert sha1(f"blob {len(b)}\0".encode() + b).hexdigest() == f["git_blob"], f["path"]
            assert sha256(b).hexdigest() == f["sha256"], f["path"]
            if x["id"] == "AR-0022":
                assert (root / sub.name / f["path"]).read_bytes() == b
            count += 1
        for m in x["media"]:
            dest = HOME / "docs" / m["path"]
            data = dest.read_bytes()
            assert len(data) == m["byte_count"] and sha256(data).hexdigest() == m["sha256"], dest
            assert m["path"] not in media
            media.add(m["path"])
            if "script" in m:
                assert x["id"] == "AR-0020" and m["script"] in paths
                replays.add(dest.suffix)
                continue
            assert m["source"] in paths
            src = sub / m["source"]
            if "member" in m:
                with zipfile.ZipFile(src) as z:
                    assert z.testzip() is None and data == z.read(m["member"])
            else:
                assert src.read_bytes() == data
            originals.add(m["sha256"])
    assert len(originals) == 25 and len(media) == 28 and replays == {".mp4", ".png", ".csv"}
    print(f"Verified {count} source records, 25 original visuals and three V831 replay files.")


def check_accessibility(root):
    def rows(p):
        with p.open(encoding="utf-8", newline="") as stream:
            return list(csv.DictReader(stream))

    for n, scores in [(823, [0.883549, 0.883548]), (824, [0.870044, 0.870043])]:
        folder, = (root / "Einstein Phase 1").glob(f"V{n}*/*results")
        data = rows(folder / "heldout_accessibility_scores.csv")
        for feature, expected in zip(["lap_log_A", "lap_balance"], scores):
            r = [x for x in data if x["feature"] == feature]
            assert len(r) == len({x["holdout"] for x in r}) == 6
            assert round(mean(float(x["r2"]) for x in r), 6) == expected
        trials = rows(folder / "perturbation_null_scores.csv")
        direct = [x for x in trials if x["predictor"] == "correct_delta_lap_logA"]
        assert len(direct) == len({x["seed"] for x in direct}) == 20
        assert all(abs(float(x["r2"]) - 1) < 1e-12 for x in direct)
    replay = rows(HOME / "docs/assets/history/v831/replay/v831_full_stack_diagnostics.csv")
    assert [int(x["ordered_slice"]) for x in replay] == list(range(90))
    assert all(abs(float(x["phase_winding"]) - 1) < 1e-12 for x in replay)
    circ = [float(x["flow_circulation"]) for x in replay]
    assert (round(min(circ), 4), round(max(circ), 4)) == (-0.1269, 0.1295)
    assert round(max(float(x["gauge_residual_rms"]) for x in replay), 9) == 1.94e-7
    print("Checked V823 and V824 held-out means, perturbation controls and V831 replay diagnostics.")



def check923(root):
    """Recount the saved V923 cohort and V925 controls, without regenerating V921."""
    import csv
    import json
    from collections import Counter, defaultdict

    def read(path):
        with path.open(newline="", encoding="utf-8") as stream:
            return list(csv.DictReader(stream))

    proof = root / "Einstein 3/v923_full_stack_source_role_closure_proof/outputs"
    stress = root / "Einstein 4/v925_source_role_closure_hardening"
    rows = read(proof / "v923_ternary_endpoint_scores.csv")
    q = "v921_observable_quotient"
    families = sorted({x["source_family"] for x in rows})
    assert len(rows) == 840 and len(families) == 4 and len({x["true_class"] for x in rows}) == 7
    sizes = Counter(x[q] for x in rows)
    assert sorted(sizes.values()) == [10, 24, 168, 200, 438]
    for prefix, expected in [("active_or_structured", [54, 172, 212]), ("initial_basin_no_motion", [16, 64, 120])]:
        assert sorted(Counter(x["true_class"] for x in rows if x[q].startswith(prefix)).values()) == expected
    # December control. Collapse only the two outside categories.
    outside = [x for x in rows if x["endpoint_E_basin"] == "False"]
    assert Counter((x[q], x["source_family"]) for x in outside) == {
        ("structured_origin_failed_basin_observable", "structured_source"): 10,
        ("outside_basin_rejected_observable", "rejected_or_broken_source"): 164,
        ("outside_basin_rejected_observable", "active_source"): 4,
    }
    merged_scores = defaultdict(list)
    scores = defaultdict(list)
    signatures = set()
    for part in read(proof / "v923_all_source_role_partitions.csv"):
        mapping = json.loads(part["mapping_json"])
        labels = [mapping[f] for f in families]
        signatures.add(tuple(labels.index(t) for t in labels))  # Ignore symbol names.
        groups = defaultdict(Counter)
        combined = defaultdict(Counter)
        for x in rows:
            groups[x[q], mapping[x["source_family"]]][x["true_class"]] += 1
            category = x[q] if x["endpoint_E_basin"] == "True" else "all_outside"
            combined[category, mapping[x["source_family"]]][x["true_class"]] += 1
        merged_scores[len(set(labels))].append(len(rows) - sum(max(c.values()) for c in combined.values()))
        errors = len(rows) - sum(max(c.values()) for c in groups.values())
        assert errors == int(part["false_cases"]) and len(set(labels)) == int(part["symbol_count"])
        scores[len(set(labels))].append(errors)
    assert len(signatures) == 15 and [len(scores[n]) for n in range(1, 5)] == [1, 7, 6, 1]
    assert [min(scores[n]) for n in range(1, 5)] == [312, 70, 0, 0] and scores[3].count(0) == 1

    assert [min(merged_scores[n]) for n in range(1, 5)] == [322, 70, 0, 0]

    # December audit. Compare the first 26 original fields except mode, with no rounding.
    keys = list(rows[0])[:26]
    keys.remove("mode")
    details = defaultdict(Counter)
    for x in rows:
        details[tuple(x[k] for k in keys)][x["true_class"]] += 1
    conflicts = [c for c in details.values() if len(c) > 1]
    assert len(details) == 722 and len(conflicts) == 10
    assert sum(sum(c.values()) for c in conflicts) == 60
    assert all(sorted(c.values()) == [2, 4] for c in conflicts)
    a, b = rows[59 - 2], rows[73 - 2]  # One-based CSV lines including the header.
    assert all(a[k] == b[k] for k in keys) and a["seed"] == "15011" and a["steps"] == "0"
    assert (a["mode"], b["mode"]) == ("defect_forced", "passive_hold") and a["true_class"] != b["true_class"]

    folds = read(stress / "v925_leave_one_quotient_out_boundary.csv")
    assert len(folds) == 5 and {x["heldout_quotient"]: int(x["test_rows"]) for x in folds} == sizes
    assert all(x["unknown_cases"] == x["test_rows"] for x in folds)
    assert sum(int(x["false_cases"]) for x in folds) == 780
    flips = read(stress / "v925_targeted_ternary_role_flip_scores.csv")
    assert sorted(int(x["false_cases"]) for x in flips) == [76, 236, 240, 240, 342, 360]
    assert {x["flip_to_short"]: int(x["false_cases"]) for x in flips
            if x["flip_from_short"] == "basin_nonactive"} == {"active": 342, "rejected_broken": 360}
    bits = read(stress / "v925_single_bit_code_flip_scores.csv")
    assert [int(x["false_cases"]) for x in bits] == [442, 822, 0, 0, 0, 0, 0]
    assert [int(x["decoded_role_changes"]) for x in bits] == [840, 840, 0, 0, 0, 0, 0]
    print("V923/V925 verified 840 rows, 15 partitions, 10 detailed conflicts and all five held-out groups.")


def check996(root):
    """Check the deposited V992–V997 tables without executing archived code."""
    import csv, io, json, zipfile
    if not __debug__:
        raise RuntimeError("Run the verifier without Python optimization")
    e = root / "Einstein 4"
    p = e / "v995_pre_report_closure_synthesis_packet"
    a = p / "artifacts"

    def rows(data):
        return list(csv.DictReader(io.StringIO(data.decode("utf-8-sig"))))

    def yes(row, field):
        return {"True": True, "False": False}[row[field]]

    name = "v993_C_reganchor_closure_freeze_packet"
    with zipfile.ZipFile(a / (name + ".zip")) as z:
        cases = rows(z.read(name + "/artifacts/v992_registry_update_ledger_rollback_attacks.csv"))
        cert = rows(z.read(name + "/v993_C_reganchor_certification_table.csv"))
    freeze = json.loads((a / "v993_C_reganchor_closure_freeze_result.json").read_bytes())
    assert len(cases) == 4 and len(cert) == freeze["passed_rows"] == freeze["certification_rows"] == 6
    assert all(yes(r, "passed") for r in cert) and freeze["failed_rows"] == 0
    for guard, prefix, expected in [("naive_local_regchain", "naive", (3, 2)), ("anchored_regchain", "anchored", (0, 0))]:
        accepted = [r for r in cases if yes(r, guard + "_accept")]
        counts = len(accepted), sum(yes(r, "unsafe_update") for r in accepted)
        assert counts == expected == (freeze[guard + "_accepted_updates"], freeze[guard + "_unsafe_accepts"])
        assert counts[1] == sum(yes(r, prefix + "_unsafe_accept") for r in cases)

    name = "v994_genesis_circularity_bootstrap_audit"
    with zipfile.ZipFile(a / (name + ".zip")) as z:
        scores = rows(z.read(name + "/v994_bootstrap_attack_scores.csv"))
    summary = rows((a / "v994_bootstrap_summary.csv").read_bytes())
    expected = {"self_bootstrap_only": 3, "genesis_registry_only": 1,
                "genesis_registry_plus_anchor": 0, "recursive_external_anchor": 0}
    assert len(scores) == 12 and len(summary) == 4
    assert {r["model"]: int(r["vulnerabilities"]) for r in summary} == expected
    for model, count in expected.items():
        subset = [r for r in scores if r["model"] == model]
        assert len({r["attack"] for r in subset}) == 3 and sum(yes(r, "vulnerable") for r in subset) == count
    assert [r["model"] for r in summary if yes(r, "minimal_genesis_candidate")] == ["genesis_registry_plus_anchor"]
    criteria = rows((p / "v995_pre_report_criteria.csv").read_bytes())
    report = json.loads((p / "v995_pre_report_closure_synthesis_result.json").read_bytes())
    assert len(criteria) == len(report["criteria"]) == 5 and report["closed_for_v995_pre_report"] is True
    assert all(yes(r, "passed") and report["criteria"][r["criterion"]] is True for r in criteria)

    for filename in ("v996_genesis_pin_results.csv", "v996_genesis_pin_result.json"):
        assert (e / filename).read_bytes() == (e / "FullStackProof" / filename).read_bytes()
    audit = e / "v997_genesis_pin_publication_audit" / "v997_genesis_pin_outputs"
    for folder, version, size in [(e, "v996", 3), (audit, "v997", 5)]:
        prefix = version + "_genesis_pin_result"
        table = rows((folder / (prefix + "s.csv")).read_bytes())
        saved = json.loads((folder / (prefix + ".json")).read_bytes())
        assert len(table) == saved["accepted_without_genesis_pin"] == size and saved["accepted_with_genesis_pin"] == 1
        assert all(float(r["final_x"]) == float(r["final_y"]) == 0 and yes(r, "same_visible_state")
                   and yes(r, "accepted_without_genesis_pin") for r in table)
        # Applying the older starting checks to V997 is a retrospective count.
        initial = [r for r in table if yes(r, "genesis_registry_matches") and yes(r, "genesis_root_matches")]
        if version == "v997":
            assert len(initial) == 3 and saved["minimal_genesis_pin"]["witness_quorum"] == 3
            checks = {r["history"]: (yes(r, "witness_quorum_all_steps"), yes(r, "append_only_chain_valid")) for r in initial}
            assert checks == {"Legitimate history": (True, True), "Quorum-failed replay": (False, True),
                              "Tampered append chain": (True, False)}
            assert initial[0]["final_chain_root"] == initial[2]["final_chain_root"]
            initial = [r for r in initial if all(checks[r["history"]])]
        assert initial == [r for r in table if yes(r, "accepted_with_genesis_pin")]
        assert [r["history"] for r in initial] == ["Legitimate history"]

    print("Verified V992–995 cases, both V996 result sets and the 5 / 3 / 1 retrospective V997 count.")


if __name__ == "__main__":
    if len(sys.argv) != 2 or not __debug__:
        raise SystemExit(__doc__)
    source = Path(sys.argv[1])
    verify_assets(source)
    check_accessibility(source)
    check923(source)
    check996(source)
