"""Offline Experiment 3 replay. Run with Python 3.12, optionally --root PATH.

The three series FREEZE.md digests below identify the files at the cited Git commits.
No checkout or network is required. The browser check compares the recorded
digest with the Grok transcript reconstructed from prompts and visible replies.
"""
import argparse
import csv
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile


FREEZES = {
    "C": ("d9a7deb56a55115dca75157f892756918847e483",
          "662cc8f42dd01e7eccd58f129e983b84abd276fa11d205935094c4cf2b61143f"),
    "A": ("577545ac3ddf3e43dcf268ffac1e808623cad93f",
          "af03c9521b7ec5a2755492846df31c9f78011802ab0c01a36616f8839bd8a195"),
    "B": ("50d44c9314e342cf0152f376e2405c2d1d5280b1",
          "67c4e2b59460c830f7db92add1c4c4e76af238c10e478406823e77623e444e29"),
}


def commitments(root, series):
    commit, digest = FREEZES[series]
    freeze = (root / series / "FREEZE.md").read_bytes()
    if hashlib.sha256(freeze).hexdigest() != digest:
        raise ValueError(f"{series}/FREEZE.md differs from the copy at {commit}")
    entries = re.findall(r"^([0-9a-f]{64})  ([\w.]+)$", freeze.decode("utf-8"), re.M)
    return {filename: expected for expected, filename in entries}


def read_browser_checks(root):
    checks = {}
    for line in (root / "browser.sha256").read_text(encoding="utf-8").splitlines():
        match = re.fullmatch(r"([0-9a-fA-F]{64})  ([ABC])", line)
        if not match or match[2] in checks:
            raise ValueError("Invalid or duplicate entry in browser.sha256")
        checks[match[2]] = match[1].lower()
    if set(checks) != set(FREEZES):
        raise ValueError("browser.sha256 must contain one entry each for A and B")
    return checks


def browser_digest(folder):
    prompts = json.loads((folder / "prompts.json").read_text(encoding="utf-8"))
    with (folder / "raw.csv").open(encoding="utf-8-sig", newline="") as stream:
        rows = sorted(csv.DictReader(stream, strict=True), key=lambda row: row["id"])
    parts = []
    for row in rows:
        key = row["id"]
        if key.startswith("G"):
            for turn in ("opening", "second", "final"):
                if row[turn]:
                    parts.extend((prompts[key][turn], row[turn]))
    return hashlib.sha256("\n".join(parts).encode("utf-8")).hexdigest()


def replay(root, series, hashes, expected_browser):
    source = root / series
    with tempfile.TemporaryDirectory(prefix="experiment3-") as temp:
        work = Path(temp)
        for name, expected in hashes.items():
            content = (source / name).read_bytes()
            if hashlib.sha256(content).hexdigest() != expected:
                raise ValueError(f"{series}/{name} failed its SHA-256 check")
            (work / name).write_bytes(content)
        (work / "raw.csv").write_bytes((source / "raw.csv").read_bytes())

        # Run the independent checks with assertions enabled, then rebuild the files.
        for script in ("oracle3.py", "design.py", "score.py"):
            if script in hashes:
                subprocess.run([sys.executable, "-E", "-S", "-B", "-X", "utf8", script],
                               cwd=work, stdout=subprocess.DEVNULL, check=True)
        for name in ("results.json", "prompts.json"):
            if (work / name).read_bytes() != (source / name).read_bytes():
                raise ValueError(f"{series}/{name} differs from the replay")
        digest = browser_digest(work)
        if digest != expected_browser:
            raise ValueError(f"{series} Grok transcript SHA-256 mismatch. Rebuilt {digest}")
        print(f"{series} passed. Frozen files, design checks, scores and prompts agree.")
        print(f"  Grok transcript SHA-256 {digest}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parent)
    root = parser.parse_args().root
    try:
        hashes = {s: commitments(root, s) for s in FREEZES}
        # Series A froze its outcome rules in design.py. Its later replay script
        # is byte-identical to the scorer committed before series B.
        hashes["A"]["score.py"] = hashes["B"]["score.py"]
        checks = read_browser_checks(root)
        for series in FREEZES:
            replay(root, series, hashes[series], checks[series])
    except (OSError, ValueError, subprocess.CalledProcessError) as error:
        sys.exit(f"Verification failed. {error}")


if __name__ == "__main__":
    main()
