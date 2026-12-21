"""Render preserved progress fragments as source records without restoring retired prose."""
from functools import lru_cache
from html import escape
import json
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit

_EMPTY = re.compile(r'<span id="([^"]+)"></span>')


@lru_cache(maxsize=1)
def _records(seed):
    by_page = {}
    for line in seed.read_text(encoding="utf-8").splitlines():
        row = json.loads(line)
        url = urlsplit(row["url"])
        if url.fragment:
            page = url.path.removeprefix("/retained-atlas/")
            by_page.setdefault(page, {})[url.fragment] = row
    return by_page


def _source(url):
    parsed = urlsplit(url)
    if parsed.scheme != "https" or not parsed.hostname:
        return escape(url)
    parts = unquote(parsed.path).strip("/").split("/")
    label = parts[-1]
    if parsed.hostname == "github.com":
        kind = parts[2]
        if kind == "pull":
            label = "PR #" + parts[3]
            if parsed.fragment.startswith("issuecomment-"):
                label += " · comment " + parsed.fragment.removeprefix("issuecomment-")
        elif kind == "commit":
            label = "Commit " + parts[3][:8]
        elif kind == "actions":
            label = "Run " + label
        elif kind in ("blob", "tree"):
            label += " · " + parts[3][:8]
            if parsed.fragment:
                label += " · " + parsed.fragment
    elif parsed.hostname == "x.com":
        label = "@" + parts[0] + " · post " + label
    elif parsed.hostname == "arxiv.org":
        label = "arXiv " + label
    elif parsed.fragment.startswith("atlas:"):
        label = "Claim " + parsed.fragment
    return f'<a href="{escape(url)}">{escape(label)}</a>'


def render_progress_anchors(html, page_url, seed=None):
    """Change only the generator's empty span markers, preserving real targets."""
    if '<span id="' not in html:
        return html
    seed = seed or Path(__file__).resolve().parents[1] / "progress/seed.jsonl"
    rows = _records(seed).get(page_url)
    if not rows:
        return html
    occupied = set(re.findall(r'\sid="([^"]+)"', _EMPTY.sub("", html)))

    def replace(match):
        key = match[1]
        if key not in rows:
            return match[0]
        if key in occupied:
            return ""
        occupied.add(key)
        row = rows[key]
        sources = " · ".join(_source(url) for url in row["sources"])
        return (
            f'<span class="ra-source-record" id="{escape(key)}" tabindex="-1">'
            f'<strong>{escape(row["date"])}</strong> · Historical status · {escape(row["status"])}'
            f'<br><small>Archived identifier · {escape(key)}</small>'
            f'<br>{sources}</span>'
        )

    return _EMPTY.sub(replace, html)
