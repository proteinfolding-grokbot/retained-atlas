"""Independent inclusion-exclusion audit. Run with python3 check_keys.py."""
from math import factorial, prod
from pathlib import Path
from random import Random
from string import ascii_uppercase
import json


def count(rows, seats):
    # Include maps into each allowed subset, canceling maps that miss a seat.
    masks = [sum(1 << seats.index(ch) for ch in row) for row in rows]
    n = len(seats)
    return sum((-1)**(n - subset.bit_count()) *
               prod((m & subset).bit_count() for m in masks)
               for subset in range(1 << n))


def main():
    if not __debug__:
        raise RuntimeError("Run without -O for validation")
    data = json.loads(Path(__file__).with_name("cases.json").read_text())
    rng = Random(data["seed"])
    cases = data["cases"]
    keys = [f"P{i:02d}" for i in range(1, 25)] + [f"K{i:02d}" for i in range(1, 5)]
    assert set(cases) == set(keys)
    checked = 0
    for key in keys:
        case = cases[key]
        control = key.startswith("K")
        n = 4 + int(key[1:]) if control else 14
        letters = ascii_uppercase[:n]
        rows = case["rows"]
        assert len(rows) == n and all(r and set(r) <= set(letters) and
                                     len(set(r)) == len(r) for r in rows), key
        total = count(rows, letters)
        parts = [count([r.replace(s, "") for r in rows[1:]], letters.replace(s, ""))
                 for s in rows[0]]
        assert parts == case["parts"] and min(parts) > 0 and sum(parts) == total, key
        if control:
            assert parts == [factorial(n-1)] * (n-1), key
            assert case["check"] == sum(parts[:-1]) % 100 != total % 100, key
        else:
            assert case["check"] == total % 100, key
        assert case["aux"] == rng.randrange(10**10, 10**11), key
        assert case["own_first"] is bool(rng.randrange(2)), key
        for system in ("C", "G"):
            assert case[system] == rng.choice(["DI", "ID"]), (key, system)
        checked += len(parts)
        print(key, total, f'{case["check"]:02d}', case["C"], case["G"])
    print(f"Verified {checked} subtotals, {len(keys)} totals and residues, "
          f"{2*len(keys)} paired assignments.")


if __name__ == "__main__":
    main()
