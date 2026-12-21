"""Run after the build. Serve only local bytes in an embedded Chrome tab, including on CI."""
from collections import defaultdict
import json
import mimetypes
from pathlib import Path
import shutil
from urllib.parse import unquote, urljoin, urlsplit
from lxml import html
from playwright.sync_api import sync_playwright

SITE = Path("site").resolve()
BASE = "https://proteinfolding-grokbot.github.io/retained-atlas/"
pages = sorted(f.relative_to(SITE).as_posix()[:-10] for f in SITE.rglob('index.html'))
targets = defaultdict(set)
problems = []
for page in pages:
    doc = html.fromstring((SITE / page / "index.html").read_text(encoding="utf-8"))
    for link in doc.xpath('//a[@href]/@href'):
        address = urljoin(BASE + page, link)
        if address.startswith(BASE):
            dest = urlsplit(address[len(BASE):])
            if dest.fragment:
                targets[dest.path].add(unquote(dest.fragment))
for row in json.loads((SITE / 'progress.json').read_text())['entries']:
    dest = urlsplit(row["url"][len(BASE):])
    if dest.fragment:
        targets[dest.path].add(unquote(dest.fragment))


def serve(route):
    url = route.request.url
    if not url.startswith(BASE):
        # No requests to the source API, visitor counters, or any other network host.
        if route.request.is_navigation_request():
            return route.fulfill(content_type="text/html", body="<p>Off-site test target</p>")
        return route.fulfill(status=204)
    path = (SITE / unquote(urlsplit(url[len(BASE):]).path)).resolve()
    if path.is_dir():
        path /= 'index.html'
    if not path.is_relative_to(SITE) or not path.is_file():
        problems.append(("Missing resource", str(path)))
        return route.fulfill(status=404)
    return route.fulfill(path=path, content_type=mimetypes.guess_type(path.name)[0] or "application/octet-stream")


check = """ids => {
 const errors = [], article = document.querySelector('article.md-content__inner');
 if (!article || article.innerText.trim().length < 100 || !article.getClientRects().length)
   errors.push('Empty article');
 for (const a of document.querySelectorAll('article a:not([href])'))
   if (a.textContent.trim()) errors.push('Missing href: '+a.textContent.slice(0,80));
 for (const a of document.querySelectorAll("a[href]")) {
   if (!a.getAttribute('href')?.trim() || a.getAttribute('href')==='#') errors.push('Empty href');
   if (/^https?:$/.test(a.protocol) && a.origin !== location.origin && !a.hasAttribute('download') &&
       !a.closest('#archive-explorer') && a.target !== '_blank') errors.push('Framed '+a.href);
 }
 for (const id of ids) {
   const t = document.getElementById(id);
   if (!t) {errors.push('Missing #' + id);continue}
   for (let p=t.parentElement; p; p=p.parentElement) if(p.tagName==='DETAILS') p.open=true;
   if (!t.getClientRects().length || !t.innerText.trim()) errors.push('Blank #' + id);
 }
 return [errors,document.links.length];
}"""

with sync_playwright() as driver:
    browser = driver.chromium.launch(executable_path=shutil.which("google-chrome") or shutil.which("chromium"))
    context = browser.new_context(viewport={"width": 820, "height": 1060}, has_touch=True,
                                  is_mobile=True, service_workers="block")
    context.route("**/*", serve)
    tab = context.new_page()
    tab.set_default_timeout(8000)
    tab.set_content('<iframe style="width:800px;height:1000px"></iframe>')
    frame = tab.frames[1]
    n = 0
    for page in pages:
        frame.goto(BASE+page, wait_until="domcontentloaded")
        errors, count = frame.evaluate(check, sorted(targets[page]))
        n += count
        problems.extend((page, issue) for issue in errors)
    print(f"Chrome rendered {len(pages)} pages with {n} links and {sum(map(len,targets.values()))} distinct fragment targets")
    for item in problems[:20]:
        print(item)
    assert not problems, len(problems)
    frame.goto(BASE+"wiki/research-coverage/")
    frame.locator('#archive-explorer ol li a').first.wait_for()
    frame.locator('#archive-explorer select').select_option('routes')
    assert not frame.locator('#archive-explorer ol li a:not([href])').count()
    explorer = frame.locator('#archive-explorer')
    explorer.locator('select').select_option('progress')
    explorer.locator('input').fill('june-2026-substrate#phase-50-1d-memory-filter')
    explorer.locator('ol li a').first.tap()
    frame.wait_for_url("**/wiki/june-2026-substrate/#phase-50-1d-memory-filter")
    record = frame.locator('#phase-50-1d-memory-filter')
    assert record.is_visible() and "phase-50-1d-replay-summary.csv" in record.inner_text()
    frame.goto(BASE+"wiki/research-coverage/")
    frame.get_by_role("link", name="All 30 rows", exact=True).tap()
    frame.wait_for_url("**/view/phase_50_1d_retained_register_proof.csv/")
    assert frame.locator('article tbody tr').count() == 30
    frame.goto(BASE+'wiki/genesis-pin-research-progress/')
    with context.expect_page() as result:
        frame.get_by_role("link", name="Batch 01", exact=True).tap()
    assert frame.url.startswith(BASE+'wiki/genesis-pin-research-progress/')
    result.value.close()
    print("Touch navigation to a historical record, a table and a separate source tab passed")
    browser.close()
