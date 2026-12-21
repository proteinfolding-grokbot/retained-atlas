"""Fail publishing if the research crawler and rights signals are lost."""
import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.robotparser import RobotFileParser

site = Path("site")
robots = RobotFileParser()
robots.parse((site / "robots.txt").read_text().splitlines())
url = "https://example.test/wiki/identity-lock/"
for ua in ("Amazonbot", "GPTBot", "Google-Extended", "ClaudeBot", "Claude-SearchBot", "Claude-User", "Claude-Agent", "anthropic-ai", "Claude-Web"):
    assert not robots.can_fetch(ua, url), ua
for ua in ("Googlebot", "bingbot", "OAI-SearchBot", "Amzn-SearchBot", "Amzn-User"):
    assert robots.can_fetch(ua, url), ua
assert json.loads((site / ".well-known/tdmrep.json").read_text())[0]["tdm-reservation"] == 1
policy = json.loads((site / "ai-usage.json").read_text())
assert policy["tdm_reservation"] == 1
assert policy["independent_noncommercial_verification"].startswith("permitted")
assert policy["commercial_exploitation_of_protected_material"].startswith("permission not granted")
assert policy["model_training"] == "permission not granted"
assert (site / "rights.txt").read_bytes() == Path("LICENSE").read_bytes()

class HeadSignals(HTMLParser):
    def __init__(self):
        super().__init__()
        self.meta = {}
        self.links = {}
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta" and a.get("name"):
            self.meta.setdefault(a["name"].lower(), []).append(a.get("content", ""))
        if tag == "link" and a.get("rel"):
            self.links[a["rel"]] = a.get("href", "")

pages = list(site.rglob("index.html"))
assert pages and (site / "index.html") in pages
for page in pages:
    parser = HeadSignals()
    parser.feed(page.read_text(encoding="utf-8"))
    tokens = {token.strip().lower() for value in parser.meta.get("robots", []) for token in value.split(",")}
    assert "noarchive" in tokens and not {"noindex", "none", "nofollow"} & tokens, page
    assert "1" in parser.meta.get("tdm-reservation", []), page
    assert parser.links.get("license", "").endswith("/rights.txt"), page
    assert parser.links.get("describedby", "").endswith("/ai-usage.json"), page
print(f"Verified rights and search-safe directives on {len(pages)} published pages.")
