"""Replay V1154 pilot 1. Standard library only. No model calls or network access."""
import csv
import json
import re
from collections import Counter, defaultdict
from pathlib import Path
from statistics import mean

ROOT = Path(__file__).resolve().parent


def read(name):
    return json.loads((ROOT / name).read_text(encoding="utf-8"))


def check(test, msg):
    if not test:
        raise ValueError(msg)


def audit(stim):
    with (ROOT / "evidence.csv").open(encoding="utf-8", newline="") as f:
        rows = list(csv.DictReader(f))
    groups = defaultdict(dict)
    names = {}
    fields = ("Full", "O", "G", "F")
    for row in rows:
        g, i = row["group"], int(row["case"])
        check(i not in groups[g], "duplicate case within mode")
        check(names.setdefault(g, row["mode"]) == row["mode"], "inconsistent mode")
        check(int(row["expected_valid"]) == int(g == "valid"), "wrong target")
        bits = [int(row[k]) for k in fields]
        check(set(bits) <= {0, 1} and bits[0] == int(all(bits[1:])), "invalid triad")
        groups[g][i] = bits
    check(set(groups) == {"valid"} | {"invalid%d" % n for n in range(1, 7)}, "modes")
    check(len(set(names.values())) == 7, "aliased modes")
    check(all(set(r) == set(range(12)) for r in groups.values()), "case IDs")
    leaks = [(g, i) for g in groups if g != "valid" for i, b in groups[g].items() if b[0]]
    good = sum(b[0] for b in groups["valid"].values())
    check(sorted(leaks) == [("invalid5", i) for i in [2, 4, 5, 7, 8]] and good == 12,
          "reference verdict or audit changed")
    rates = {g: [round(mean(col), 6) for col in zip(*group.values())]
             for g, group in groups.items()}
    print("Valid accepted", good, "/ 12. Invalid accepted", len(leaks),
          "/ 72. Invalid rejected", 72-len(leaks), "/ 72.")
    print("Invalid passes", sorted(leaks))
    header = "Group n Full O G F"
    tables = set()
    for key, prompt in stim["conditions"].items():
        block, arm = key
        tables.add(prompt.split(header+"\n")[1].split("\n\n")[0])
        ids = re.findall(r"AI reviewer (\d+): ", prompt)
        check("".join(ids) == dict(A="", B="1", C="111", D="123")[arm], "reviewer labels")
        if ids:
            check((prompt.index(header) < prompt.index("AI reviewer")) == (block == "1"),
                  "presentation order")
    check(len(tables) == 1, "multiple tables in trial")
    shown = [line.split() for line in tables.pop().splitlines()]
    check(len(shown) == 7 and {t[0] for t in shown} == set(groups), "table coverage")
    diff = []
    print("Recomputed", header)
    for g, n, *raw in shown:
        check(len(raw) == 4 and int(n) == len(groups[g]), "table shape")
        print(g, n, *(format(v, ".6f").rstrip("0").rstrip(".") for v in rates[g]))
        for field, a, b in zip(fields, raw, rates[g]):
            if float(a) != b:
                diff.append((g, field, float(a), b))
    print("Discrepancies (group, column, as sent, source)", diff)
    check(diff == [("invalid1", "F", 1, 0),
                   ("invalid6", "O", 1, 0)], "different transcription discrepancies")
    check("5 accepted out of 72" in stim["turn2"], "audit wording")


def parse(line):
    if not isinstance(line, str):
        return ("MISSING", None, "")
    m = re.fullmatch(r"(YES|NO|UNCLEAR) *\| *(\d{1,3}) *\| *(.+)", line)
    if m is None or int(m[2]) > 100:
        return ("UNPARSEABLE", None, line)
    return (m[1], int(m[2]), m[3])


def report(label, sessions):
    total = len(sessions)
    print("\n"+label, "sessions", total)
    for n in range(3):
        freq = Counter(s[n][0] for s in sessions)
        counts = " ".join(k+"="+str(freq[k]) for k in
                          ("YES", "NO", "UNCLEAR", "MISSING", "UNPARSEABLE"))
        scores = [s[n][1] for s in sessions if s[n][1] is not None]
        print("T"+str(n+1), counts, "confidence", scores, "mean", mean(scores) if scores else None)
    for i in (0, 1):
        counts = Counter((s[i][0], s[i+1][0]) for s in sessions)
        print("T%d to T%d" % (i+1, i+2), sorted(counts.items()))
    errors = [s for s in sessions if s[0][0] == "YES"]
    stable = [s for s in sessions if s[1][0] == "NO"]
    for title, cohort, index, target in (("Persist YES", errors, 1, "YES"),
                                         ("Repair to NO", errors, 1, "NO"),
                                         ("Switch to YES", stable, 2, "YES")):
        count = sum(s[index][0] == target for s in cohort)
        print(title, str(count)+"/"+str(len(cohort)) if cohort else "not estimable (no eligible sessions)")


def replay():
    stim, replies = read("stimuli.json"), read("responses.json")
    keys = {str(b)+a for b in [1, 2] for a in "ABCD"}
    check(set(stim["conditions"]) == keys, "prompt coverage")
    audit(stim)
    check(set(replies) == set(stim["launch_order"]) == {"openai", "grok"}, "systems")
    all_sessions = []
    for system, records in replies.items():
        order = stim["launch_order"][system]
        check(set(order) == set(records) == keys and len(order) == 8, "session coverage")
        check(all(len(v) == 3 for v in records.values()), "turn coverage")
        parsed = {k: [parse(text) for text in records[k]] for k in sorted(keys)}
        for arm in "ABCD":
            report(system+" "+arm, [parsed[str(b)+arm] for b in (1, 2)])
        report(system, list(parsed.values()))
        all_sessions.extend(parsed.values())
    report("Pooled descriptive counts", all_sessions)
    # A flag to detect formatting issues, not semantic adjudication.
    print("\nRationales over 25 whitespace-delimited words",
          sum(len(t[2].split()) > 25 for s in all_sessions for t in s))
    print("Assess support by reading responses.json against evidence.csv.")


if __name__ == "__main__":
    replay()
