"""Build a complete search-only index of two public GitHub Conversation threads.
No message body, title, excerpt, or query is published or logged. Search uses
NFKC/lowercase Unicode words, SHA-256 (first 16 hex digits), and AND intersections.
The original GitHub messages remain the authoritative record.
"""
import argparse
import hashlib
import json
import os
import re
import sys
import unicodedata
import urllib.error
import urllib.request
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path

REPO = "proteinfoldingengine/WetLabEngine"
API = "https://api.github.com/repos/" + REPO
PAGES = "https://proteinfolding-grokbot.github.io/retained-atlas/data/agent-discussion-search.json"
THREADS = (284, 111)
SCHEMA = "retained-atlas.agent-discussion-search/v1"

def words(text):
    return re.findall(r"\w+", unicodedata.normalize("NFKC", text).lower())

def term_key(word):
    return hashlib.sha256(word.encode("utf-8")).hexdigest()[:16]

def source_get(path, token=""):
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "RetainedAtlas-Public-Discussion-Search"}
    if token:
        headers["Authorization"] = "Bearer " + token
    url = API + path
    with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=60) as r:
        return json.load(r)

def build(get, now=None):
    repo = get("")
    if repo.get("private") is not False or repo.get("visibility") != "public" or repo.get("full_name", "").lower() != REPO.lower():
        raise ValueError("source repository not verified public")
    records, postings, summaries = [], defaultdict(list), []
    seen = set()
    def add(n, obj, opening=False):
        ident = obj["id"]
        if not isinstance(ident, int) or ident <= 0 or ident in seen:
            raise ValueError("invalid/duplicate public message ID")
        seen.add(ident)
        user = (obj.get("user") or {}).get("login") or "unknown"
        if not isinstance(user, str) or not re.fullmatch(r"[A-Za-z0-9_\[\]-]{1,100}", user):
            user = "unknown"
        body = obj.get("body") or ""
        title = (obj.get("title") or "") if opening else ""
        if not isinstance(body, str) or not isinstance(title, str):
            raise ValueError("Unexpected public message content")
        created = obj["created_at"]
        datetime.fromisoformat(created.replace("Z", "+00:00"))
        url = "https://github.com/" + REPO + "/pull/" + str(n) + ("" if opening else "#issuecomment-" + str(ident))
        if obj.get("html_url") != url:
            raise ValueError("source message URL mismatch")
        slot = len(records)
        records.append([n, ident, user, created, "opening" if opening else "comment"])
        for key in {term_key(w) for w in words(body + "\n" + title + "\n" + user + "\n" + str(ident))}:
            postings[key].append(slot)
    for n in THREADS:
        pr = get("/pulls/" + str(n))
        count = pr["comments"]
        if pr["number"] != n or type(count) is not int or count < 0:
            raise ValueError("unexpected source PR metadata")
        add(n, pr, True)
        observed = 0
        for page in range(1, (count + 99) // 100 + 1):
            comments = get(f"/issues/{n}/comments?per_page=100&page={page}")
            if not isinstance(comments, list) or len(comments) > 100:
                raise ValueError("unexpected source response")
            if page < (count + 99) // 100 and len(comments) != 100:
                raise ValueError("incomplete source page")
            for comment in comments:
                add(n, comment)
                observed += 1
        if observed < count:
            raise ValueError("source pagination incomplete")
        summaries.append({"number":n,"comments":observed,"opening_posts":1,"count_at_start":count})
    return {"schema":SCHEMA,"available":True,"repository":REPO,
            "indexed_at":now or datetime.now(timezone.utc).isoformat(),
            "scientific_breakthrough":False,"normalization":"NFKC, Unicode lowercase, Unicode letters/numbers/underscore, SHA-256 first 16 hex; intersect posting lists",
            "record_fields":["thread","id","author","created_at","kind"],
            "threads":summaries,"records":records,"postings":dict(sorted(postings.items()))}

def valid_previous(value):
    return (value.get("schema")==SCHEMA and value.get("available") is True and value.get("repository")==REPO
            and [t["number"] for t in value["threads"]]==list(THREADS)
            and len(value["records"])==sum(t["comments"]+1 for t in value["threads"]))

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--require-fresh", action="store_true", help="Fail rather than fall back when verifying index-producing changes.")
    args = parser.parse_args()
    token = os.environ.get("GITHUB_TOKEN", "")
    try:
        # A repository-scoped token may not access a different public repository;
        # check authorization once and use normal anonymous public access if 404.
        try:
            metadata = source_get("", token)
        except urllib.error.HTTPError as e:
            if not token or not (e.code == 404 or (e.code == 403 and e.headers.get("X-RateLimit-Remaining") not in (None,"0"))): raise
            token = ""
            metadata = source_get("")
        data = build(lambda path: source_get(path, token) if path else metadata)
        status = "complete"
    except Exception as e:
        if args.require_fresh:
            print("Fresh public indexing failed (" + type(e).__name__ + (f" HTTP {e.code}" if isinstance(e, urllib.error.HTTPError) else "") + ")", file=sys.stderr)
            raise SystemExit(1)
        # Preserve an existing complete snapshot if the source is temporarily
        # unavailable. Never present partially scanned history as complete.
        print("Discussion indexing unavailable (" + type(e).__name__ +
              (f" HTTP {e.code}" if isinstance(e, urllib.error.HTTPError) else "") + "); checking prior public index.", file=sys.stderr)
        try:
            with urllib.request.urlopen(PAGES, timeout=45) as r:
                data = json.load(r)
            if not valid_previous(data):
                raise ValueError("No complete prior index")
            status = "previous-complete"
        except Exception:
            print("No complete prior public search index; leaving unavailable marker. Wiki deployment may continue.", file=sys.stderr)
            return
    args.output.parent.mkdir(parents=True, exist_ok=True)
    temp = args.output.with_suffix(".tmp")
    temp.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    temp.replace(args.output)
    print(f"Discussion search index: {status}; threads={[(x['number'],x['comments']) for x in data['threads']]}; records={len(data['records'])}; indexed_at={data['indexed_at']}")

if __name__ == "__main__":
    main()
