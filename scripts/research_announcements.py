"""Build the announcement page from reviewed public X records; no network access at build time."""
import hashlib
import html
import json
import re
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit

BASE = "https://proteinfolding-grokbot.github.io/retained-atlas/"
ACCOUNT = "aaronspradlin"
REGISTER = Path("progress/research_announcements.json")
EPOCH = 1288834974657

def require(ok, detail):
    if not ok:
        raise ValueError(detail)

def utc(value):
    require(isinstance(value, str) and re.fullmatch(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z", value), "Expected UTC timestamp")
    return datetime.fromisoformat(value[:-1] + "+00:00")

def esc(value):
    require(isinstance(value, str) and bool(value.strip()) and not any(ord(c) < 32 for c in value), "Empty or unsafe text")
    return html.escape(value, quote=True)

def md_text(value):
    # Do not let imported text create headings, links, directives or code.
    s = esc(value)
    for ch in "*_[](){}" + chr(96) + "\\|":
        s = s.replace(ch, "&#" + str(ord(ch)) + ";")
    return s

def safe_url(url, kind):
    require(isinstance(url, str) and url.startswith("https://") and not any(c.isspace() for c in url), "Non-HTTPS or malformed link")
    parsed = urlsplit(url)
    require(not parsed.username and not parsed.password and parsed.port is None, "Unexpected URL authority")
    if kind == "media":
        require(parsed.netloc == "pbs.twimg.com" and (
            re.fullmatch(r"/media/[A-Za-z0-9_-]+\.(?:jpg|png|webp)", parsed.path) and parsed.query in ("", "name=orig") or
            re.fullmatch(r"/media/[A-Za-z0-9_-]+", parsed.path) and parsed.query == "format=jpg&name=orig"
        ) and not parsed.fragment, "Unexpected X photo source")
    elif kind == "video":
        require(parsed.netloc == "video.twimg.com" and re.fullmatch(r"/amplify_video/\d+/vid/avc1/\d+x\d+/[A-Za-z0-9_-]+\.mp4", parsed.path) and not parsed.query and not parsed.fragment, "Unexpected original X video source")
    elif kind == "related_post":
        require(parsed.netloc == "x.com" and re.fullmatch(r"/" + ACCOUNT + r"/status/[1-9]\d{15,19}", parsed.path) and not parsed.query and not parsed.fragment, "Unexpected related X post")
    elif kind == "evidence":
        require((url.startswith(BASE) and parsed.path.startswith("/retained-atlas/wiki/")) or
                (parsed.netloc == "github.com" and parsed.path.startswith("/proteinfoldingengine/WetLabEngine/")) or
                (parsed.netloc == "arxiv.org" and re.fullmatch(r"/abs/\d{4}\.\d{4,5}(v\d+)?", parsed.path)),
                "Evidence destination must be an independently checked project or named arXiv source")
    return esc(url)

def read_register():
    data = json.loads(REGISTER.read_text(encoding="utf-8"))
    require(data["schema"] == "retained-atlas.research-announcements/v1" and data["account"] == ACCOUNT, "Unexpected announcement register")
    utc(data["last_lookup_utc"])
    entries = data["entries"]
    require(entries and len({r["post_id"] for r in entries}) == len(entries), "Empty or duplicate post ID")
    require(entries == sorted(entries, key=lambda r: int(r["post_id"]), reverse=True), "Announcements must be newest first")
    for r in entries:
        ident = r["post_id"]
        require(re.fullmatch(r"[1-9]\d{15,19}", ident), "Invalid X post ID")
        stamp = utc(r["published_utc"])
        from_id = (int(ident) >> 22) + EPOCH
        require(0 <= from_id - int(stamp.timestamp() * 1000) < 1000, "X post ID and UTC timestamp disagree: " + ident)
        require(stamp <= utc(data["last_lookup_utc"]), "Post after lookup: " + ident)
        require(r["permalink"] == "https://x.com/" + ACCOUNT + "/status/" + ident, "Post permalink does not match author and ID")
        for key in ("title", "opening", "summary", "scope", "verification"):
            esc(r[key])
        require(r["evidence"], "Missing scientific source: " + ident)
        for ev in r["evidence"]:
            esc(ev["label"])
            safe_url(ev["url"], "evidence")
        require(len({m["local_path"] for m in r["media"]}) == len(r["media"]), "Duplicate photo paths: " + ident)
        for m in r["media"]:
            safe_url(m["source_url"], "media")
            require(re.fullmatch(r"assets/announcements/x-" + ident + r"(?:-[1-9]\d*)?\.(?:jpg|png|webp)", m["local_path"]), "Unexpected photo cache path")
            require(type(m["width"]) is int and type(m["height"]) is int and m["width"] > 0 and m["height"] > 0, "Invalid photo dimensions")
            esc(m["alt"])
            image = Path("docs") / m["local_path"]
            require(image.is_file() and hashlib.sha256(image.read_bytes()).hexdigest() == m["sha256"], "Photo bytes missing or changed: " + ident)
        for v in r.get("videos", []):
            safe_url(v["source_url"], "video")
            require(type(v["width"]) is int and type(v["height"]) is int and v["width"] > 0 and v["height"] > 0, "Invalid video dimensions")
            require("/" + str(v["width"]) + "x" + str(v["height"]) + "/" in v["source_url"], "Video metadata does not match source URL")
        for related in r.get("related_posts", []):
            esc(related["label"])
            safe_url(related["url"], "related_post")
    if "historical_backfill" in data:
        h = data["historical_backfill"]
        esc(h["coverage_note"])
        for key in ("reviewed_date_utc", "start_date", "end_date"):
            require(re.fullmatch(r"\d{4}-\d{2}-\d{2}", h[key]), "Expected historical coverage date")
        require(h["start_date"] <= h["end_date"] <= h["reviewed_date_utc"], "Historical coverage dates out of order")
        require(0 < h["selected"] <= h["candidates"] <= h["examined"] <= h["fetched"], "Invalid historical coverage counts")
        ids = [r["post_id"] for r in h["narrative"]]
        require(ids == sorted(set(ids), key=int) and set(ids) <= {r["post_id"] for r in entries}, "Historical narrative must have unique chronological announcement IDs")
        for r in h["narrative"]:
            esc(r["why"])
    return data

def external(label, url, cls=""):
    return '<a class="' + esc(cls or "ra-announcement-link") + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + "</a>"

def fmt_date(value):
    return utc(value).strftime("%d %B %Y · %H:%M UTC")

def render(data):
    out = [
        '---\ntitle: "Research announcements"\n---\n\n# Research announcements',
        "Public research updates announced by [@aaronspradlin](https://x.com/aaronspradlin). Each entry links the original post to its independently checked source material and preserves the associated scope. These are announcements, not new scientific claims or a change in review status.",
        "**Coverage:** Initial retrieval covered 22 November – 22 December 2026 and returned four research-related original posts. Replies, reposts, unrelated posts and drafts were excluded. Historical X search coverage is bounded; this is not a complete account archive. Subsequent verified updates are added by post ID. Latest imported forward-feed lookup: " + md_text(fmt_date(data["last_lookup_utc"])) + ".",
        "X post identity, time, opening excerpt and media were reported by the UQCF Social Media Manager using its built-in X read access. Publication times were cross-checked against the post IDs. The summaries below are based on checked research sources, not transcriptions of unverified long-post text. Attached photos are stored locally with their source URLs and checksums; original videos are linked rather than copied or embedded. The page does not depend on X responding at render time.",
        "[Machine-readable announcement register](../research-announcements.json) · [Scientific turning points](scientific-turning-points.md) · [Research progress](genesis-pin-research-progress.md)",
    ]
    if "historical_backfill" in data:
        h = data["historical_backfill"]
        by_id = {r["post_id"]: r for r in data["entries"]}
        out.extend([
            "## How the research evolved { #how-the-research-evolved }",
            "**[Before the Genesis Pin: From the Mustard Seed to the Genesis Pin](mustard-seed-to-genesis-pin.md)** — The early UQCF-GEM hypothesis, original 2025 announcements, cosmological corrections and coherence-first geometry models. The historical chapter distinguishes recollections, hypotheses, and bounded findings.",
            "From testing whether geometry can certify its own origin to quantifying what pairwise quantum information leaves unresolved, the recurring question is what a visible record cannot determine. These are connected research themes, not evidence of a single proved mechanism. The chronology preserves the original publication dates and includes a substantive correction.",
            "**Historical backfill, " + md_text(h["reviewed_date_utc"]) + ":** Examined coverage " + md_text(h["start_date"]) + " to " + md_text(h["end_date"]) + ". " + md_text(h["coverage_note"]),
            '<ol class="ra-announcement-story">' + "".join(
                '<li><a href="#x-' + r["post_id"] + '">' + esc(utc(by_id[r["post_id"]]["published_utc"]).strftime("%d %B %Y")) + ' — ' + esc(by_id[r["post_id"]]["title"]) + '</a>: ' + esc(r["why"]) + '</li>'
                for r in h["narrative"]
            ) + '</ol>',
            "## Announcement archive",
            "Newest first. Each entry retains its original context and the boundaries of what the evidence supports."
        ])
    for r in data["entries"]:
        ident = r["post_id"]
        out.extend([
            "## " + md_text(r["title"]) + " { #x-" + ident + " }",
            '<section class="ra-announcement" data-post-id="' + ident + '">',
            '<p class="ra-announcement-date"><time datetime="' + esc(r["published_utc"]) + '">' + esc(fmt_date(r["published_utc"])) + "</time> · @aaronspradlin</p>",
            "<blockquote>" + esc(r["opening"]) + "</blockquote>",
            "<p><strong>Research context.</strong> " + esc(r["summary"]) + "</p>",
            "<p><strong>Scientific scope.</strong> " + esc(r["scope"]) + "</p>",
            '<p class="ra-announcement-actions">' + external("Read original X post", r["permalink"], "ra-button ra-primary") + "</p>",
            '<ul class="ra-announcement-evidence">' + "".join(
                "<li>" + (('<a href="' + safe_url(x["url"], "evidence") + '">' + esc(x["label"]) + "</a>") if x["url"].startswith(BASE) else external(x["label"], x["url"])) + "</li>"
                for x in r["evidence"]) + "</ul>",
        ])
        for m in r["media"]:
            src = "../../" + m["local_path"]
            out.append('<figure class="ra-announcement-figure"><a href="' + src + '"><img src="' + src +
                       '" width="' + str(m["width"]) + '" height="' + str(m["height"]) +
                       '" alt="' + esc(m["alt"]) + '" loading="lazy"></a><figcaption>Original X attachment, preserved locally; ' +
                       external("source image", m["source_url"]) + ". The site description is not an X-supplied alt text.</figcaption></figure>")
        for v in r.get("videos", []):
            out.append('<p class="ra-announcement-video">' + external("Original X video (" + str(v["width"]) + " × " + str(v["height"]) + ")", v["source_url"]) + " · external source, not locally archived.</p>")
        for related in r.get("related_posts", []):
            out.append('<p class="ra-announcement-related">' + external(related["label"], related["url"]) + "</p>")
        out.append('<p class="ra-announcement-provenance"><small>' + esc(r["verification"]) + "</small></p></section>")
    out.extend(["## Follow the research", "Read the [working research progress](genesis-pin-research-progress.md), [turning-point register](scientific-turning-points.md), or [agent discussion](agent-discussion.md) for the complete proof and review context."])
    return "\n\n".join(out) + "\n"

def home_panel(data):
    latest = data["entries"][0]
    ident = latest["post_id"]
    story = (" [Trace the research story](wiki/research-announcements.md#how-the-research-evolved){ .ra-button .ra-secondary }"
             if "historical_backfill" in data else "")
    return ("## Research announcements\n\n"
            "**Latest from @aaronspradlin · " + md_text(fmt_date(latest["published_utc"])) + "**\n\n"
            + md_text(latest["title"]) + "\n\n"
            "[Read the announcement](wiki/research-announcements.md#x-" + ident + "){ .ra-button .ra-primary } "
            "[All research announcements](wiki/research-announcements.md){ .ra-button .ra-secondary }" + story + "\n\n"
            "Original posts, preserved visuals and links to evidence and scope. Announcements do not change claim or review status.\n")

def build_announcements():
    data = read_register()
    Path("docs/wiki/research-announcements.md").write_text(render(data), encoding="utf-8")
    Path("docs/research-announcements.json").write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return home_panel(data)

if __name__ == "__main__":
    build_announcements()
