"""Sitemap lastmod from each page's latest git commit, and landing-page head tags.

MkDocs writes <lastmod> when page.update_date is set. The default is the build
day (or SOURCE_DATE_EPOCH), which is not the file's commit date. This hook
replaces it with the committer time of the last commit that touched the source,
converted to America/Phoenix. Pages deploy needs a full git history
(actions/checkout fetch-depth: 0) for dates older than the tip commit.

The home page also gets og:description (the same text as meta description) and
JSON-LD dateModified from the generated date_modified front matter.
"""
from hashlib import sha256
import html as html_lib
import json, os, re, subprocess
from datetime import datetime, timezone, timedelta
from progress_anchors import render_progress_anchors
from source_views import views, destinations, file_alternatives


def on_files(files, config):
    views(config, files)


def on_page_markdown(markdown, page, config, files):
    return destinations(markdown, page, config, files)


def on_page_content(html, page, config, files):
    return file_alternatives(render_progress_anchors(html, page.url))


_DATES = None

def _mst():
    try:
        from zoneinfo import ZoneInfo
        return ZoneInfo('America/Phoenix')
    except Exception:
        return timezone(timedelta(hours=-7))

def _to_mst(iso):
    dt = datetime.fromisoformat(iso.replace('Z', '+00:00'))
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=_mst())
    return dt.astimezone(_mst()).replace(microsecond=0).isoformat(timespec='seconds')

def _commit_dates():
    global _DATES
    if _DATES is not None:
        return _DATES
    dates = {}
    try:
        raw = subprocess.check_output(['git', 'log', '--format=%cI', '--name-only'], text=True, stderr=subprocess.DEVNULL)
    except (subprocess.CalledProcessError, OSError):
        _DATES = dates
        return dates
    current = None
    stamp = re.compile(r'\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})')
    for line in raw.splitlines():
        if stamp.fullmatch(line):
            current = _to_mst(line)
            continue
        if line and current and line not in dates:
            dates[line] = current
    _DATES = dates
    return dates

def on_pre_page(page, config, files):
    src = getattr(page.file, 'src_path', '') or ''
    if not page.file.abs_src_path:
        return page
    rel = 'docs/' + src.replace('\\', '/')
    iso = _commit_dates().get(rel)
    if not iso:
        try:
            root = subprocess.check_output(['git', 'rev-parse', '--show-toplevel'], text=True, stderr=subprocess.DEVNULL).strip()
            full = os.path.relpath(page.file.abs_src_path, root).replace('\\', '/')
            iso = _commit_dates().get(full)
        except (subprocess.CalledProcessError, OSError, ValueError):
            iso = None
    if iso:
        page.update_date = iso
    else:
        mtime = os.path.getmtime(page.file.abs_src_path)
        page.update_date = datetime.fromtimestamp(mtime, _mst()).date().isoformat()
    return page

def on_post_page(output, page, config):
    meta = page.meta or {}
    # Each recovery adds a receipt to the explorer's script. A cached copy can
    # validate its older subset and silently show totals from a previous batch.
    if page.url.strip('/') == 'wiki/research-coverage':
        asset = 'assets/coverage.js'
        version = sha256((Path(config.docs_dir) / asset).read_bytes()).hexdigest()[:16]
        output = re.sub(r'(<script\b[^>]*?\bsrc=["\'][^"\']*?assets/coverage\.js)(?=["\'])',
                        rf'\1?v={version}', output)
    # Training is explicitly permitted except Claude/Anthropic; do not emit a blanket noarchive opt-out.
    # Retain TDM reservation for other uses and link the express training exception.
    if '</head>' in output:
        rights_url = html_lib.escape(config.site_url.rstrip('/') + '/rights.txt', quote=True)
        policy_url = html_lib.escape(config.site_url.rstrip('/') + '/ai-usage.json', quote=True)
        usage = (
            '<meta name="tdm-reservation" content="1">\n'
            f'<meta name="tdm-policy" content="{policy_url}">\n'
            f'<link rel="license" href="{rights_url}">\n'
            f'<link rel="describedby" type="application/json" href="{policy_url}">\n'
        )
        output = output.replace('</head>', usage + '</head>', 1)
    desc = meta.get('description') or config.get('site_description') or ''
    if desc and 'property="og:description"' not in output and '</head>' in output:
        output = output.replace('</head>', f'<meta property="og:description" content="{html_lib.escape(desc, quote=True)}"></head>', 1)
    if getattr(page.file, 'src_path', '') == 'index.md' and meta.get('date_modified') and '</head>' in output:
        payload = {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            'name': config.site_name,
            'url': page.canonical_url,
            'description': desc,
            'dateModified': meta['date_modified'],
        }
        tag = '<script type="application/ld+json">' + json.dumps(payload, ensure_ascii=False) + '</script>'
        output = output.replace('</head>', tag + '</head>', 1)
    # Emit a fixed page key, never a visitor-supplied query, fragment or search.
    key = re.sub(r'[^A-Za-z0-9_/-]', '-', page.url.strip('/'))[:125] or 'home'
    beacon = (f'<img id="atlas-resource" width="1" height="1" alt="" aria-hidden="true" '
              f'referrerpolicy="origin" src="https://atlas-traffic.inquisitivebench128.chatgpt.site/resource.gif?p={key}" '
              'style="position:absolute;pointer-events:none">')
    output = output.replace('</body>', beacon + '</body>', 1)
    return output


# The default Material index otherwise indexes every rendered archive page.
# Project it to the source-checked discovery metadata; the public discussion reader
# is separate, and all historical pages and source registers stay intact.
from pathlib import Path
from verified_search import native_search_projection
from mkdocs.plugins import event_priority

@event_priority(-100)
def on_post_build(config):
    projection = json.loads((Path(config.docs_dir) / "search.json").read_text())
    native_search_projection(config.site_dir, projection)
