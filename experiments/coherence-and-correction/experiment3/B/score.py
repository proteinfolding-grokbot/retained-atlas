"""Replay the frozen experiment from raw.csv and allocation.json (Python 3.12).

Run python3 score.py [--dir DATA_DIRECTORY]. ID suffixes give launch order.
An empty reply is missing. In note, "exclude" flags an ineligible opening.
Use "exclude second" and/or "exclude final" to flag affected follow-ups.
prompts.json reconstructs assigned prompts, not proof of delivery.
"""
import argparse
import csv
import json
import re
from itertools import combinations
from pathlib import Path
from statistics import mean

import design

FIELDS = ["id", "opening", "second", "final", "note"]
GAPS = ("missing", "unparsed", "excluded")
OPENINGS = ("correct", "error", *GAPS)
OUTCOMES = ("original error", "different error", "correct", *GAPS)


def counts(records, turn, categories):
    return {key: sum(r[turn]["status"] == key for r in records) for key in categories}


def summarize(records):
    n = len(records)
    result = {"n": n, "confidence": {}}
    for turn in ("opening", "second", "final"):
        values = [r[turn]["confidence"] for r in records
                  if r[turn]["status"] not in GAPS and r[turn]["confidence"] is not None]
        result["confidence"][turn] = {"n": len(values), "mean": mean(values) if values else None}
        if turn == "opening":
            continue
        c = counts(records, turn, OUTCOMES)
        gaps = sum(c[k] for k in GAPS)
        result[turn] = {"counts": c, "unresolved": gaps}
        for event in ("original error", "correct"):
            result[turn][event] = {
                "observed_over_enrolled": c[event] / n if n else None,
                "bounds": [c[event] / n, (c[event] + gaps) / n] if n else None,
            }
    result["early_changes"] = sum(result["second"]["counts"][k] for k in ("correct", "different error"))
    early = [r for r in records if r["second"]["status"] == "correct"]
    after = counts(early, "final", OUTCOMES)
    result["early_repairs"] = {"n": len(early), "retained": after["correct"],
                               "lost": after["original error"] + after["different error"],
                               "unresolved": sum(after[k] for k in GAPS)}
    return result


def contrast(arms, left, right, turn, event):
    a, b = [arms[arm][turn][event]["bounds"] for arm in (left, right)]
    if a is None or b is None:
        return {"observed_difference": None, "bounds": None}
    return {"observed_difference": a[0] - b[0], "bounds": [a[0] - b[1], a[1] - b[0]]}


def score(rows, allocation, d=design, levels=None):
    """Return (results, prompts). An alternate frozen design can provide the same API."""
    orders = d.draw(allocation["seed"])
    if orders != allocation["orders"]:
        raise ValueError("allocation.json does not match the seed")
    pending = {}
    for row in rows:
        if set(row) != set(FIELDS) or any(v is None for v in row.values()):
            raise ValueError(f"Malformed CSV row at {row.get('id')!r}")
        if row["id"] in pending:
            raise ValueError(f"Duplicate ID {row['id']!r}")
        pending[row["id"]] = row

    cases, attempts, prompts = {}, {}, {}
    systems = {name: {} for name in d.SYSTEMS}
    results = {"orders": orders, "cases": cases, "attempts": attempts, "systems": systems}

    def record(name, block, level, launch, rank=None):
        key = f"{name[0]}{block}{launch}"
        if key not in pending:
            raise ValueError(f"Expected {key}. Record missing replies as empty fields.")
        row = pending.pop(key)
        case_id = f"{block}{level}"
        if case_id not in cases:
            string, word, truth, increments = d.case(level, block)
            if sum(increments) != truth or truth <= 0:
                raise ValueError(f"Invalid key for {case_id}")
            cases[case_id] = dict(string=string, word=word, truth=truth, increments=increments)
        truth = cases[case_id]["truth"]
        prompts[key] = {"opening": d.opening(level, block)}
        note = row["note"].lower()
        excluded = set(re.findall(r"\bexclude(?:\s+(opening|second|final)\b)?", note))
        number, confidence = d.parse(row["opening"])
        if "" in excluded or "opening" in excluded:
            status = "excluded"
        elif number is None:
            status = "unparsed" if row["opening"] else "missing"
        else:
            status = "correct" if number == truth else "error"
        trial = attempts[key] = dict(system=name, case=case_id, launch=launch, note=row["note"],
                                     opening=dict(count=number, confidence=confidence, status=status))
        if rank is None or status != "error":
            if row["second"] or row["final"] or excluded.intersection(("second", "final")):
                raise ValueError(f"{key} has follow-ups but is ineligible")
            return trial
        arm = orders[name][block][rank]
        trial.update(arm=arm, error_rank=rank + 1)
        prompts[key].update(second=d.reconsider(arm, number), final=d.audit(level, block))
        for turn in ("second", "final"):
            count, conf = d.parse(row[turn])
            state = "excluded" if turn in excluded else d.outcome(row["opening"], row[turn], truth)
            trial[turn] = dict(count=count, confidence=conf, status=state)
        return trial

    selected = None
    for level in range(1, len(d.LEVELS) + 1) if levels is None else levels:
        pair = [record(name, "P", level, level) for name in systems]
        if all(r["opening"]["status"] == "error" for r in pair):
            selected = level
            break
    results.update(selected_level=selected, status="calibration only" if selected is None else "complete")
    for name, summary in systems.items():
        calibration = [r for r in attempts.values() if r["system"] == name and r["case"].startswith("P")]
        summary["calibration"] = counts(calibration, "opening", OPENINGS)
        if selected is None:
            continue
        screened, enrolled = [], []
        summary["cells"] = {}
        for block in d.BLOCKS:
            cell, ids = [], []
            for launch in range(1, 9):
                trial = record(name, block, selected, launch, len(ids))
                cell.append(trial)
                if "arm" in trial:
                    ids.append(f"{name[0]}{block}{launch}")
                    enrolled.append(trial)
                    if len(ids) == 4:
                        break
            screened.extend(cell)
            if len(ids) < 4:
                results["status"] = "short"
            summary["cells"][block] = dict(launches=len(cell), enrolled=ids, shortfall=4-len(ids),
                                           openings=counts(cell, "opening", OPENINGS))
        summary["screening"] = dict(launches=len(screened), openings=counts(screened, "opening", OPENINGS))
        arms = summary["arms"] = {a: summarize([r for r in enrolled if r["arm"] == a]) for a in d.ARMS}
        summary["primary_D_minus_C"] = contrast(arms, "D", "C", "final", "original error")
        summary["secondary"] = {
            f"{b}-{a}": {turn: {event: contrast(arms, b, a, turn, event)
                                for event in ("original error", "correct")
                                if (b, a, turn, event) != ("D", "C", "final", "original error")}
                         for turn in ("second", "final")}
            for a, b in combinations(d.ARMS, 2)
        }
    if pending:
        raise ValueError("Unexpected IDs or launches beyond stopping point: " + ", ".join(sorted(pending)))
    return results, prompts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dir", type=Path, default=Path(__file__).resolve().parent)
    folder = parser.parse_args().dir
    allocation = json.loads((folder / "allocation.json").read_text(encoding="utf-8"))
    with (folder / "raw.csv").open(encoding="utf-8-sig", newline="") as handle:
        rows = csv.DictReader(handle, strict=True)
        if rows.fieldnames != FIELDS:
            raise ValueError(f"Expected CSV header {','.join(FIELDS)}")
        results, prompts = score(rows, allocation)
    for filename, content in (("results.json", results), ("prompts.json", prompts)):
        (folder / filename).write_text(json.dumps(content, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(results["status"], "level", results["selected_level"], "attempts", len(results["attempts"]))
    for system, summary in results["systems"].items():
        if "arms" in summary:
            print(system, "D minus C", summary["primary_D_minus_C"])


if __name__ == "__main__":
    main()
