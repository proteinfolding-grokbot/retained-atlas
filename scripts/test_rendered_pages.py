"""Run after the build. Serve only local bytes in an embedded Chrome tab, including on CI."""
from collections import defaultdict
from hashlib import sha256
import json
import mimetypes
from pathlib import Path
import shutil
from urllib.parse import unquote, urljoin, urlsplit
from lxml import html
from playwright.sync_api import sync_playwright
from reviewed_findings import reviewed_projection

SITE = Path("site").resolve()
BASE = "https://proteinfolding-grokbot.github.io/retained-atlas/"
# The generated progress snapshot can lag behind supplementary reviews.
progress_doc = html.fromstring((SITE / 'wiki/genesis-pin-research-progress/index.html').read_text(encoding='utf-8'))
progress_links = set(progress_doc.xpath('//a/@href'))
coverage_doc = html.fromstring((SITE / 'wiki/research-coverage/index.html').read_text(encoding='utf-8'))
for link in coverage_doc.xpath('//a/@href'):
    if '/archive_reconciliation/batch' in link and link.endswith('/GROK_REVIEW.md'):
        batch = link.split('/archive_reconciliation/batch')[1].split('/')[0]
        if batch.isdigit() and int(batch) >= 62:
            assert link in progress_links, ('Missing progress review', link)
            assert 'Batch ' + batch + ' ·' in progress_doc.text_content(), batch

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
    # The owner profile must be visibly distinct, navigable and source scoped.
    frame.goto(BASE, wait_until="domcontentloaded")
    profile_link = frame.locator('article a.ra-profile-link')
    assert profile_link.count() == 1 and profile_link.is_visible()
    assert profile_link.evaluate("(n)=>getComputedStyle(n).backgroundColor") == "rgb(51, 38, 77)"
    nav_profile = frame.locator('.md-nav--primary a[href$="aaron-spradlin/"]').first
    assert nav_profile.evaluate("(n)=>getComputedStyle(n).borderLeftWidth") == "3px"
    profile_link.tap()
    frame.wait_for_url("**/wiki/aaron-spradlin/")
    hero = frame.locator('article .ra-profile-hero')
    assert hero.is_visible()
    motto = hero.locator(".ra-profile-motto")
    assert motto.is_visible() and motto.inner_text().strip() == "Signal over hype."
    assert "ra-profile-motto" not in hero.inner_text(), "Visible profile markup"
    assert hero.evaluate("(n)=>getComputedStyle(n).borderLeftWidth") == "5px"
    assert hero.get_by_role("link", name="LinkedIn", exact=True).get_attribute("href") == "https://www.linkedin.com/in/aaron-spradlin-42407a24"
    award_cards = frame.locator('article .ra-profile-award')
    assert award_cards.count() == 3
    assert "2026 · Finalist" in award_cards.nth(0).inner_text()
    assert "2026 · Finalist" in award_cards.nth(1).inner_text()
    assert "2025 · Firm award winner" in award_cards.nth(2).inner_text()
    assert frame.locator('#professional-mentions').is_visible()
    assert frame.locator('.ra-profile-mentions').evaluate("(n)=>n.scrollWidth<=n.clientWidth+1")
    print("Aaron profile: distinct navigation and hero, three scoped recognitions and linked mentions verified")
    # This ZIP must be usable both in the mirror and in a separate tab.
    project = BASE + "coherence-and-correction/"
    kit = "v1154-pilot.zip"
    kit_bytes = (SITE / "coherence-and-correction" / kit).read_bytes()
    assert kit_bytes == (Path("docs/coherence-and-correction") / kit).read_bytes()
    for suffix, count in [("", 1), ("record/", 1), ("v1154/", 2)]:
        frame.goto(project + suffix)
        downloads = frame.locator('article a[download="v1154-pilot.zip"]')
        assert downloads.count() == count
        assert downloads.evaluate_all("links => links.map(a => a.href)") == [project + kit] * count
        fallback = frame.get_by_role("link", name="open the replay instructions in a new tab", exact=True)
        assert urljoin(frame.url, fallback.get_attribute("href")) == project + "v1154/#reproduce-the-count"
        assert fallback.get_attribute("target") == "_blank"
    frame.goto(project)
    with tab.expect_download() as embedded:
        frame.get_by_role("link", name="Download the replay kit", exact=True).tap()
    assert embedded.value.path().read_bytes() == kit_bytes
    with context.expect_page() as popup:
        frame.get_by_role("link", name="open the replay instructions in a new tab", exact=True).tap()
    standalone = popup.value
    standalone.wait_for_url(project + "v1154/#reproduce-the-count", timeout=8000)
    with standalone.expect_download(timeout=8000) as direct:
        standalone.get_by_role("link", name="Download the seven-file kit", exact=True).tap(timeout=8000)
    assert direct.value.path().read_bytes() == kit_bytes
    standalone.close()
    print("V1154 replay bytes match after embedded and standalone touch downloads")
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
    article = frame.locator('article.md-content__inner')
    latest_batch = max(int(p.stem.split('-')[1][5:]) for p in Path('docs').glob('archive-batch[0-9]*-review.json'))
    for n in range(52, latest_batch + 1):
        links = article.locator('a[href*="historical-discoveries"]').all_inner_texts()
        assert sum(label.startswith(f'Batch {n} ·') for label in links) == 1, f'Progress link for Batch {n} missing or duplicated'
    assert f'Across {latest_batch} batches,' in article.inner_text()
    with context.expect_page() as result:
        frame.get_by_role("link", name="Batch 01", exact=True).tap()
    assert frame.url.startswith(BASE+'wiki/genesis-pin-research-progress/')
    result.value.close()
    print("Touch navigation to a historical record, a table and a separate source tab passed")
    frame.goto(BASE+'wiki/historical-discoveries/')
    reach51 = frame.locator('#reach51')
    reach51.locator('[data-panel]').wait_for(state='visible')
    assert not reach51.locator('[data-fallback]').is_visible()
    assert reach51.locator('[data-sdim]').inner_text() == '4'
    assert reach51.locator('[data-pdim]').inner_text() == '3'
    for r51 in (0,1,2,3,4,5,6,2):
        choose51 = reach51.locator(f'button[data-r="{r51}"]')
        if r51 % 2:
            choose51.press('Space')
        else:
            choose51.tap()
        assert choose51.get_attribute('aria-pressed') == 'true'
        for view51 in ('walks','orbits'):
            mode51 = reach51.locator(f'button[data-view="{view51}"]')
            if view51 == 'walks':
                mode51.tap()
            else:
                mode51.press('Enter')
            assert mode51.get_attribute('aria-pressed') == 'true'
            assert reach51.locator('button[aria-pressed="true"]').count() == 2
            assert reach51.locator('[data-grid] span').count() == 49
            assert reach51.locator('[data-grid] .r51-rim').count() == (1,4,8,12,12,8,4)[r51]
            assert reach51.locator('[data-sdim]').inner_text() == str((1,2,4,6,8,9,10)[r51])
            assert reach51.locator('[data-pdim]').inner_text() == str(r51+1)
            if r51 == 2:
                assert reach51.locator('[data-grid] span').nth(26).inner_text() == ('1' if view51=='walks' else '0,2')
                assert reach51.locator('[data-grid] span').nth(32).inner_text() == ('2' if view51=='walks' else '1,1')
            assert reach51.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    print('Batch 51 passed support and degree comparisons at all seven limits in both views by touch and keyboard')

    spread51 = frame.locator('#spread51')
    spread51.locator('[data-panel]').wait_for(state='visible')
    assert not spread51.locator('[data-fallback]').is_visible()
    assert spread51.locator('[data-weight]').inner_text() == '5/1024'
    for rule51, side51, first51 in [('seven',7,'6'), ('nine',9,'8'), ('thirds',9,'Never')]:
        spread51.locator(f'button[data-rule="{rule51}"]').tap()
        for power51 in range(1,9):
            select51 = spread51.locator(f'button[data-power="{power51}"]')
            if power51 % 2:
                select51.press('Space')
            else:
                select51.tap()
            assert select51.get_attribute('aria-pressed') == 'true'
            assert spread51.locator('button[aria-pressed="true"]').count() == 2
            total51 = side51 * side51
            active51 = 9 if rule51 == 'thirds' else min(total51, (power51+1)**2)
            dist51 = 6 if rule51 == 'thirds' else min(power51,side51-1)
            corner51 = {('seven',6):'5/1024',('seven',7):'35/8192',('seven',8):'315/32768',
                        ('nine',8):'35/32768'}.get((rule51,power51),'0')
            assert spread51.locator('[data-grid] span').count() == total51
            assert spread51.locator('.s51-corner').count() == 4
            assert spread51.locator('.s51-on').count() == active51
            assert spread51.locator('.s51-on.s51-corner').count() == (4 if corner51!='0' else 0)
            assert spread51.locator('[data-count]').inner_text() == f'{active51} of {total51}'
            assert spread51.locator('[data-radius]').inner_text() == f'{dist51} / {side51-1}'
            assert spread51.locator('[data-weight]').inner_text() == corner51
            assert spread51.locator('[data-first]').inner_text() == first51
            assert spread51.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    spread51.locator('button[data-rule="signed"]').tap()
    for n51,neg51 in enumerate((24,20,20,20,20,16,16,12),1):
        spread51.locator(f'button[data-power="{n51}"]').press('Space')
        assert spread51.locator('.s51-negative').count()==neg51
        assert spread51.locator('[data-weight]').inner_text()==('0' if n51<8 else '≈ 0.000006522')
        assert spread51.locator('.s51-on.s51-corner').count()==(0 if n51<8 else 4)
        assert spread51.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    spread51.locator('button[data-rule="seven"]').tap()
    spread51.locator('button[data-power="6"]').tap()
    print('Batch 51 passed the three averages and the signed example at powers one through eight by touch and keyboard')

    cuts50 = frame.locator('#cuts50')
    cuts50.locator('[data-controls]').wait_for(state='visible')
    assert not cuts50.locator('[data-fallback]').is_visible()
    assert cuts50.locator('[data-count]').inner_text() == '85 of 98'
    assert cuts50.locator('[data-flow]').inner_text() == '−6/7'
    for index50, (kind50, value50, count50, flow50, distance50) in enumerate([
        ('mode','local','1 of 98','−1','5/7'),
        ('mode','zero','85 of 98','0','6/7'),
        ('cut','1','85 of 98','0','1/7'),
        ('cut','3','85 of 98','0','1/7'),
        ('mode','mean','85 of 98','1/7','0'),
        ('cut','0','85 of 98','−6/7','0'),
        ('mode','minimum','85 of 98','−6/7','0'),
    ]):
        button50 = cuts50.locator(f'button[data-{kind50}="{value50}"]')
        if index50 % 2:
            button50.press('Space')
        else:
            button50.tap()
        assert button50.get_attribute('aria-pressed') == 'true'
        assert cuts50.locator('button[aria-pressed="true"]').count() == 2
        assert cuts50.locator('[data-grid] svg').is_visible()
        assert cuts50.locator('svg g[data-units]').count() == 98
        assert cuts50.locator('svg circle').count() == 49
        assert cuts50.locator('[data-count]').inner_text() == count50
        assert cuts50.locator('[data-flow]').inner_text() == flow50
        assert cuts50.locator('[data-distance]').inner_text() == distance50
        assert cuts50.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    print('Batch 50 passed local and distributed responses, moving cuts and averaging by touch and keyboard')

    faces50 = frame.locator('#faces50')
    faces50.locator('[data-panel]').wait_for(state='visible')
    assert not faces50.locator('[data-static]').is_visible()
    for n50, (radius50, size50, changed50, rank50) in enumerate([
        (0,2,0,0), (1,8,0,1), (2,18,0,2), (3,31,8,3), (6,49,16,3), (2,18,0,2)
    ]):
        choice50 = faces50.locator(f'button[data-radius="{radius50}"]')
        if n50 % 2:
            choice50.press('Space')
        else:
            choice50.tap()
        assert choice50.get_attribute('aria-pressed') == 'true'
        assert faces50.locator('button[aria-pressed="true"]').count() == 1
        assert faces50.locator('[data-square]').count() == 49
        assert faces50.locator('[data-square][class]').count() == size50
        assert faces50.locator('[data-count]').inner_text() == f'{size50} of 49'
        assert faces50.locator('[data-changes]').inner_text() == str(changed50)
        assert faces50.locator('[data-rank]').inner_text() == f'{rank50} of 3'
        assert faces50.locator('[data-c]').inner_text() == ('−91' if radius50 >= 3 else 'Outside')
        assert faces50.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    print('Batch 50 passed the signed face comparison at all five settings by touch and keyboard')

    retain49 = frame.locator('#retain49')
    retain49.locator('[data-chooser]').wait_for(state='visible')
    for index, (mode, edge, opposite) in enumerate([
        ('0','1','1'), ('5','0.9','0.62'), ('10','0.8','0.28'),
        ('cut','0.7071','0'), ('20','0.7071','0'), ('5','0.9','0.62')
    ]):
        button49 = retain49.locator(f'[data-limit="{mode}"]')
        if index % 2:
            button49.press('Space')
        else:
            button49.tap()
        assert button49.get_attribute('aria-pressed') == 'true'
        assert retain49.locator('button[aria-pressed="true"]').count() == 1
        assert retain49.locator('[data-adjacent]').inner_text() == edge
        assert retain49.locator('[data-opposite]').inner_text() == opposite
        assert retain49.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    print('Batch 49 passed exact protection, partial loss and full erasure by touch and keyboard')
    pairs48 = frame.locator('#pairs48')
    pairs48.wait_for(state='visible')
    for index, setup in enumerate(('12', 'shared', '13', 'uniform', '23', 'independent', 'shared')):
        pick48 = pairs48.locator(f'[data-device="{setup}"]')
        if index % 2:
            pick48.press('Space')
        else:
            pick48.tap()
        assert pick48.get_attribute('aria-pressed') == 'true'
        assert pairs48.locator('button[aria-pressed="true"]').count() == 1
        assert pairs48.locator('[data-label="0"]').inner_text() == ('A · 75' if setup == 'uniform' else 'A · 99')
        for pair48 in ('12', '13', '23'):
            if setup == 'shared':
                distance48, accuracy48 = '53/60', '94.17%'
            elif setup in ('uniform', pair48):
                distance48, accuracy48 = '1', '100%'
            else:
                distance48, accuracy48 = '0', '50%'
            assert pairs48.locator(f'[data-distance="{pair48}"]').inner_text() == distance48
            assert pairs48.locator(f'[data-accuracy="{pair48}"]').inner_text() == accuracy48
        assert pairs48.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    print('Batch 48 passed shared, targeted, uniform and unrelated label comparisons by touch and keyboard')
    drift = frame.locator('#drift47')
    drift.wait_for(state='visible')
    for degrees, rate in ((0, '52.6786%'), (60, '50.5215%'), (120, '50%'), (119, '50.00008%')):
        choice = drift.locator(f'[data-angle="{degrees}"]')
        choice.tap()
        assert choice.get_attribute('aria-pressed') == 'true'
        assert drift.locator('[data-rate]').inner_text() == rate
        assert drift.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    drift.locator('#d47-limit').press('ArrowRight')
    assert drift.locator('[data-rate]').inner_text() == '50%'
    assert drift.locator('[data-kind]').inner_text() == 'Exact optimum'
    drift.locator('#d47-limit').press('End')
    assert drift.locator('[data-degrees]').inner_text() == '180°'
    assert drift.locator('[data-rate]').inner_text() == '50%'
    print('Batch 47 passed the phase bound, endpoint and keyboard checks')
    witness = frame.locator('#phase46')
    witness.wait_for(state='visible')
    for key, u, v, gap in [('gate','1/2','1/2','0'), ('mix','1','0','1'), ('pool','1/2','1/2','0'),
                           ('coherent','9/16','1/16','1/2'), ('dephased','5/16','5/16','0')]:
        choice = witness.locator(f'[data-test="{key}"]')
        if key in ('mix', 'coherent'):
            choice.press('Space')
        else:
            choice.tap()
        assert choice.get_attribute('aria-pressed') == 'true'
        assert witness.locator('[data-value="calibrated"]').inner_text() == u
        assert witness.locator('[data-value="reversed"]').inner_text() == v
        assert witness.locator('[data-gap]').inner_text() == gap
        assert witness.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    print('Batch 46 passed five conditional comparisons with touch and keyboard controls')
    feedback = frame.locator('#feedback45')
    feedback.wait_for(state='visible')
    for flag in ('full', 'low'):
        feedback.locator(f'[data-flag="{flag}"]').tap()
        for k, (omit, result) in enumerate(zip(('A','B','C','4','1','none'),
                                                ('1133/2132','7069/15360','2995/16512','16/21','13/21','13/20'))):
            choice = feedback.locator(f'[data-omit="{omit}"]')
            if k % 2:
                choice.press('Space')
            else:
                choice.tap()
            assert choice.get_attribute('aria-pressed') == 'true'
            assert feedback.locator(f'[data-flag="{flag}"]').get_attribute('aria-pressed') == 'true'
            assert feedback.locator('button[aria-pressed="true"]').count() == 2
            verdict = feedback.locator('[data-verdict]')
            assert verdict.get_attribute('data-feasible') == str(flag == 'full' or omit != 'none').lower()
            if flag == 'low':
                assert result in feedback.locator('[data-explanation]').inner_text()
            else:
                assert 'all five' in verdict.inner_text()
            assert feedback.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    print('Batch 45 passed all twelve flag and omission settings with touch and keyboard controls')
    phase = frame.locator('#phase44')
    phase.wait_for(state='visible')
    def check_phase(turn, reader, expected):
        assert phase.locator(f'[data-turn="{turn}"]').get_attribute('aria-pressed') == 'true'
        assert phase.locator(f'[data-reader="{reader}"]').get_attribute('aria-pressed') == 'true'
        assert phase.locator('button[aria-pressed="true"]').count() == 2
        assert [phase.locator(f'[data-value="{j}"]').inner_text() for j in ('stop','1','2','3')] == expected
        assert phase.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    check_phase('original','fixed',['0','1/√3','1/√3','0'])
    for turn in ('quarter','original'):
        phase.locator(f'[data-turn="{turn}"]').tap()
        phase.locator('[data-reader="labels"]').tap()
        check_phase(turn,'labels',['0']*4)
        phase.locator('[data-reader="best"]').press('Space')
        check_phase(turn,'best',['1/√2','1','1','1'])
        phase.locator('[data-reader="fixed"]').press('Enter')
        check_phase(turn,'fixed',['0','1/√3','1/√3','0' if turn=='original' else '1/√3'])
    print('Batch 44 passed all six phase and reader combinations using touch and keyboard controls')
    records = frame.locator('#records43')
    records.wait_for(state='visible')
    def check_records(weight, reader, distance, contrast):
        assert records.locator('[data-weight="'+weight+'"]').get_attribute('aria-pressed') == 'true'
        assert records.locator('[data-reader="'+reader+'"]').get_attribute('aria-pressed') == 'true'
        assert records.locator('button[aria-pressed="true"]').count() == 2
        assert records.locator('[data-value="state"]').inner_text() == distance
        assert records.locator('[data-value="readout"]').inner_text() == contrast
        assert records.locator('.r43-pair del').inner_text() == 's'
        assert records.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    check_records('0', 'sector', '0', '0')
    records.get_by_role('button', name='1/2', exact=True).tap()
    check_records('2', 'sector', '1/2', '1/2')
    records.locator('[data-reader="constant"]').press('Space')
    check_records('2', 'constant', '1/2', '0')
    records.locator('[data-weight="3"]').tap()
    check_records('3', 'constant', '3/4', '0')
    records.locator('[data-reader="sector"]').press('Enter')
    check_records('3', 'sector', '3/4', '3/4')
    records.locator('[data-weight="1"]').tap()
    check_records('1', 'sector', '1/4', '1/4')
    records.locator('[data-weight="0"]').tap()
    check_records('0', 'sector', '0', '0')
    print('Batch 43 record, state and readout comparison passed touch and keyboard controls')
    history = frame.locator('#history42')
    history.wait_for(state='visible')
    depth = history.get_by_role('slider', name='Bits read together')
    def check_history(bits, prefix, full, symmetry):
        assert depth.input_value() == bits
        assert history.locator('[data-depth]').inner_text() == bits
        assert history.locator('[data-tv="prefix"]').inner_text() == prefix
        assert history.locator('[data-tv="full"]').inner_text() == full
        assert symmetry in history.locator('[data-symmetry]').inner_text()
        assert history.locator('button[aria-pressed="true"]').count() == 1
        assert history.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    check_history('7', '0', '1', 'Outside')
    depth.press('ArrowRight')
    check_history('8', '1', '1', 'Outside')
    history.locator('[data-law="blind"]').tap()
    check_history('8', '0', '0', 'Covariant')
    history.locator('[data-law="first"]').tap()
    check_history('8', '15/16', '1', 'Outside')
    depth.press('End')
    check_history('16', '255/256', '1', 'Outside')
    depth.press('Home')
    check_history('0', '0', '1', 'Outside')
    history.locator('[data-law="parity"]').tap()
    check_history('0', '0', '1', 'Outside')
    print('Batch 42 prefix and full history comparisons passed touch and keyboard controls')
    reader = frame.locator('#reader41')
    reader.wait_for(state='visible')
    for angle, tv, a, b in [('45','0.000','75%','75%'),('30','0.250','87.5%','62.5%'),('0','0.500','100%','50%')]:
        reader.locator('[data-angle="'+angle+'"]').tap()
        assert reader.locator('[data-tv]').inner_text() == tv
        assert reader.locator('[data-p="a"]').inner_text() == a
        assert reader.locator('[data-p="b"]').inner_text() == b
        assert reader.locator('[data-degree]').inner_text() == angle+'°'
        assert reader.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    reader.locator('input').press('End')
    assert "same two probabilities" in reader.locator('[data-read]').inner_text()
    print('Batch 41 touch and keyboard controls passed')
    cover = frame.locator('#contributions40')
    cover.wait_for(state='visible')
    assert 'Same minimum' in cover.locator('[data-conclusion]').inner_text()
    cover.locator('[data-case="hidden"]').tap()
    assert 'Both readings agree' in cover.locator('[data-conclusion]').inner_text()
    cover.locator('[data-bit="1"]').first.tap()
    assert 'identical' in cover.locator('[data-conclusion]').inner_text()
    cover.locator('[data-case="split"]').tap()
    assert cover.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    # Regenerated from the original five pinned Python and canvas templates.
    for filename49, field49, pairs49 in [
        ('retained_motion', 'extent', [('zero','0'),('middle','32'),('swap','64')]),
        ('algebra_completion', 'family', [('partial','B1'),('full','all_six'),('closed','B1')]),
        ('linear_prediction', 'family', [('single','pretime'),('whole','all_six')]),
        ('physical_predictor', 'lam', [('identity','20'),('invalid','20'),('boundary','10'),('noisier','5')]),
        ('record_readout', 'input', [('deterministic','basis_0000'),('mixed','maximally_mixed'),('fixture','fixture')])
    ]:
        frame.goto(BASE + 'assets/' + filename49 + '.html')
        for control49, expected49 in pairs49:
            frame.locator('#'+control49).tap()
            assert frame.locator('#'+field49).input_value() == expected49, (filename49, control49)
            if filename49 == 'algebra_completion':
                assert frame.locator('#mask').input_value() == ('1100' if control49 == 'closed' else '1111')
            if filename49 == 'physical_predictor':
                assert frame.locator('#t').input_value() == ('20' if control49 == 'identity' else '0')
        for canvas49 in frame.locator('canvas').all():
            assert canvas49.evaluate('c=>c.width>0 && c.height>0 && c.getContext("2d").getImageData(0,0,c.width,c.height).data.some(v=>v>0)')
    print('Batch 49 passed five earlier inspectors, their presets and nonempty canvases')
    frame.goto(BASE+'assets/event_sufficiency.html')
    assert frame.locator('#context option').count() == 29
    for key49, v49 in [('identity','0'), ('half','20'), ('pinch','40')]:
        frame.locator('#'+key49).tap()
        assert frame.locator('#mix').input_value() == v49
    assert frame.locator('#chart').evaluate('(c)=>c.width>0 && c.height>0')
    frame.goto(BASE+'assets/composition_gate.html')
    assert frame.locator('#partition option').count() == 15
    for key49, v49 in [('identity','0000'), ('independent','0123'), ('parity','0110'), ('signalling','0001')]:
        frame.locator('#'+key49).tap()
        assert frame.locator('#partition').input_value() == v49
    assert frame.locator('#matrix').evaluate('(c)=>c.width>0 && c.height>0')
    print('Batch 49 passed both regenerated inspectors and all seven preset buttons')
    frame.goto(BASE+'assets/pretime_gravity_canary.html')
    assert frame.locator('#orientation option').count() == 4
    for mode50,phrase50 in [('source','coefficient'),('null','zero'),('freedomMode','cycle'),('remoteMode','Hodge')]:
        frame.locator('#'+mode50).tap()
        assert phrase50 in frame.locator('#status').inner_text()
    frame.locator('#orientation').select_option('right')
    assert frame.locator('#coverage').inner_text() == '86.7%'
    frame.goto(BASE+'assets/selector_rank.html')
    for key50,value50 in [('MICROSCOPIC_TARGET',0), ('HODGE_TARGET',0.002197802), ('CYCLE_SHIFT_TARGET',0.1998035)]:
        frame.locator(f'button[data-k="{key50}"]').tap()
        assert abs(float(frame.locator('#hol').inner_text())-value50)<1e-7
    frame.goto(BASE+'assets/target_origin.html')
    for alpha50 in (-1,0,1):
        frame.locator(f'button[data-a="{alpha50}"]').tap()
        assert float(frame.locator('#a').inner_text()) == alpha50
    frame.goto(BASE+'assets/coupling_space.html')
    assert frame.locator('#qdim').inner_text() == '3'
    assert frame.locator('#candidate option').count() == 6
    frame.locator('#candidate').select_option('genesis-ledger')
    assert 'NO_CERTIFIED' in frame.locator('#status').inner_text()
    print('Batch 50 passed the four regenerated inspectors and the local cancellation control')

    frame.goto(BASE+'assets/third-circuit39.html')
    frame.locator('[data-n="2"]').tap()
    assert frame.locator('#mb').inner_text() == frame.locator('#ma').inner_text()
    frame.locator('[data-n="3"]').tap()
    assert '0.600' in frame.locator('#mb').inner_text()
    frame.locator('[data-phi="180"]').tap()
    assert 'Both loops' in frame.locator('#title').inner_text()
    frame.goto(BASE+'wiki/historical-discoveries/')
    crossing38 = frame.locator('#crossing38')
    for position, term in [('4000','proper rotation'),('root','zero at the exact root'),('8000','improper orientation')]:
        crossing38.locator(f'[data-point="{position}"]').tap()
        assert term in crossing38.locator('[data-determinant]').inner_text()
    demo38 = frame.locator('#loop38')
    demo38.wait_for(state='visible')
    for mode in ('none', 'fixed', 'shared'):
        demo38.locator(f'[data-plan="{mode}"]').tap()
        for arm in (0, -100, 100):
            demo38.locator(f'[data-arm="{arm}"]').tap()
            want = 'agree' if not arm else 'misses' if mode=='none' else 'plus' if arm>0 else 'minus'
            assert want in demo38.locator('[data-result]').inner_text()
            assert demo38.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    print('Batch 38 passed all three input choices and all nine touch controls')
    demo37 = frame.locator('#readings37')
    demo37.wait_for(state='visible')
    for i, term in enumerate(['Read vertex 1', 'Average both', 'twice', 'No local']):
        demo37.locator('[data-graphs] button').nth(i).tap()
        assert term in demo37.locator('[data-rule]').inner_text()
        assert demo37.evaluate('(n)=>n.scrollWidth<=n.clientWidth+1')
    for val, term in [('0', 'agree'), ('-50', 'Negative'), ('50', 'Positive')]:
        demo37.locator(f'[data-u="{val}"]').tap()
        assert term in demo37.locator('[data-order]').inner_text()
    print('Batch 37 graph changes and loop response controls passed')
    copy36 = frame.locator('#copy36')
    copy36.wait_for(state='visible')
    report36 = copy36.locator('output')
    assert 'Copy first 3 · Release first 3' in report36.inner_text()
    for step36 in range(1, 5):
        copy36.locator('[data-next]').tap()
        minimum36 = 2 if step36 < 4 else 3
        assert f'Copy first 3 · Release first {minimum36}' in report36.inner_text()
    copy36.locator('[data-end]').tap()
    assert 'Same endpoint' in report36.inner_text()
    copy36.locator('[data-back]').tap()
    assert 'Step 6 of 7' in copy36.inner_text()
    copy36.locator('[data-reset]').tap()
    assert 'Step 0 of 7' in copy36.inner_text()
    assert copy36.evaluate('(n)=>n.scrollWidth <= n.clientWidth + 1')
    print('Copy and release replay passed both routes and touch controls')
    triangle = frame.locator('#triangle35')
    triangle.wait_for(state='visible')
    route = triangle.locator('select')
    report = triangle.locator('output')
    triangle.locator('[data-next]').tap()
    assert '12 membership changes' in report.inner_text() and '0 of 6 positions' in report.inner_text()
    triangle.locator('input').tap()
    assert 'Only the present labels' in report.inner_text()
    route.select_option('relaxed')
    triangle.locator('[data-next]').tap()
    assert '6 membership changes' in report.inner_text() and '3 of 3 forks' in report.inner_text()
    triangle.locator('[data-next]').tap()
    assert '0 of 3 forks' in report.inner_text()
    route.select_option('ordered')
    triangle.locator('[data-next]').tap()
    assert '1 membership change this step' in report.inner_text() and '1 of 3 forks' in report.inner_text()
    triangle.locator('[data-end]').tap()
    assert 'Step 12 of 12' in triangle.inner_text()
    triangle.locator('[data-back]').tap()
    assert 'Step 11 of 12' in triangle.inner_text()
    triangle.locator('[data-reset]').tap()
    assert 'Step 0 of 12' in triangle.inner_text()
    print('Three triangle routes, correspondence and touch controls passed')
    demo34 = frame.locator('#fixed-leaf-demo')
    demo34.wait_for(state='visible')
    choice = demo34.locator('select')
    choice.select_option('center')
    assert 'Only one first edit stays fixed.' in demo34.locator('output').inner_text()
    demo34.locator('[data-next]').tap()
    assert choice.input_value() == 'start'
    for edit, partner in [('side-b', 'side-c'), ('lower-b', 'lower-c')]:
        choice.select_option(edit)
        demo34.locator('[data-flip]').tap()
        assert choice.input_value() == partner
    demo34.locator('[data-pair]').tap()
    assert choice.input_value() == 'paired'
    demo34.locator('[data-finish]').tap()
    assert choice.input_value() == 'finish'
    assert 'exchanged labels' in demo34.locator('output').inner_text()
    print('Five opening edits, symmetry, undo and paired exchange passed')
    swap = frame.locator('#location-replay')
    swap.wait_for(state='visible')
    for mode, first, peak, total in [('moving', 2, 1, 8), ('fixed', 10, 3, 22)]:
        swap.locator('select').select_option(mode)
        assert f"Edit {first} of {total}" in swap.locator('output').inner_text()
        assert f"Loss {peak}" in swap.locator('output').inner_text()
        swap.locator('[data-next]').tap()
        assert swap.locator('input').input_value() == str(first+1)
        swap.locator('[data-prev]').tap()
        assert swap.locator('input').input_value() == str(first)
        swap.locator('input').fill(str(total))
        assert "Root q = 4 · V q = 4 · Loss 0" in swap.locator('output').inner_text()
        swap.locator('[data-peak]').tap()
        assert swap.locator('input').input_value() == str(first)
    print('Four-label location controls and both endpoint profiles passed')
    demo = frame.locator('#participation-replay')
    demo.wait_for(state='visible')
    assert demo.locator('.pr-grid').count() == 7
    for mode, first, peak, total in [('temporary', 41, 3, 118), ('directed', 20, 4, 70), ('transpose', 26, 7, 70)]:
        demo.locator('select').select_option(mode)
        assert f"Edit {first} of {total}" in demo.locator('output').inner_text()
        assert demo.locator('[data-state="Between"]').count() == peak
        assert demo.locator('.pr-edited').count() == 1
        demo.locator('[data-next]').tap()
        assert demo.locator('input').input_value() == str(first+1)
        demo.locator('[data-prev]').tap()
        assert demo.locator('input').input_value() == str(first)
        demo.locator('input').fill(str(total))
        assert demo.locator('[data-state="Column"]').count() == 7
        demo.locator('[data-peak]').tap()
        assert demo.locator('input').input_value() == str(first)
    frame.goto(BASE+'wiki/research-coverage/')
    explorer.locator('ol li a').first.wait_for()
    assert not explorer.locator('[data-status-warning]').is_visible()
    asset = 'assets/coverage.js'
    version = sha256((SITE / asset).read_bytes()).hexdigest()[:16]
    sources = frame.locator('script[src*="assets/coverage.js"]').evaluate_all(
        '(scripts) => scripts.map(s => s.src)')
    assert sources == [BASE + asset + '?v=' + version], sources
    for scope, label in [('direct', 'Fresh direct independent review'),
                         ('coordinator', 'Coordinator historical screening'),
                         ('unread', 'Awaiting scientific screening'),
                         ('aliases', 'Alias of already path-matched content')]:
        row = frame.locator('article tbody tr').filter(
            has=frame.locator('td:first-child', has_text=label))
        total = int(row.locator('td').nth(1).inner_text().replace(',', ''))
        explorer.locator('select').select_option(scope)
        shown = explorer.locator('output').inner_text()
        assert shown.endswith(f' shown of {total} identity groups'), (scope, total, shown)
    print('Verified archive script version and all four explorer totals against the published table')
    for scope, filename in [('direct', 'A11_SAFE_PREFIX_NONEXTENSION.md'),
                            ('coordinator', 'A11_EXTENSION_SCOPE.md')]:
        explorer.locator('select').select_option(scope)
        explorer.locator('input').fill(filename)
        assert explorer.locator('ol li').count() == 1
        assert filename in explorer.locator('ol li').inner_text()
    print('Participation controls and source review scopes passed')
    # Check each card against its source, including the review boundary and evidence.
    working = json.loads(Path('progress/public_evidence.json').read_text())['current_working_manuscript']
    for route in ('', 'wiki/genesis-pin-research-progress/'):
        frame.goto(BASE+route)
        article = frame.locator('article.md-content__inner')
        link = article.locator('a').filter(has_text='Thesis and scope')
        assert link.count() == 1 and link.is_visible(), route
        assert link.get_attribute('href') == working['url']+'#1-revised-working-thesis', route
        assert f"Working paper · {working['references']} references" in article.inner_text(), route
    print('Verified the current working thesis and paper on the homepage and Research Progress')
    tp = json.loads(Path('progress/turning_points.json').read_text())
    published_tp = json.loads((SITE / 'scientific-turning-points.json').read_text())
    current_discovery = reviewed_projection(json.loads(Path('progress/public_evidence.json').read_text()))
    assert published_tp.pop('reviewed_findings') == current_discovery['entries']
    assert published_tp.pop('reviewed_findings_coverage') == current_discovery['coverage']
    assert published_tp == tp, 'Historical turning-point register changed'
    findings_doc = html.fromstring((SITE / 'wiki/scientific-turning-points/index.html').read_text(encoding='utf-8'))
    assert len(findings_doc.xpath('//*[@id="reviewed-working-findings"]')) == 1
    for finding in current_discovery['entries']:
        anchors = findings_doc.xpath('//*[@id=$identifier]', identifier=finding['id'])
        assert len(anchors) == 1 and anchors[0].text_content() == finding['title'], finding['id']
        node = anchors[0]
        assert node.xpath('following-sibling::p[1]')[0].text_content() == finding['scope'], finding['id']
        assert finding['review_status'] in node.xpath('following-sibling::p[2]')[0].text_content(), finding['id']
        links = node.xpath('following-sibling::p[3]//a/@href')
        assert all(finding[key] in links for key in ('proof_url','review_url','manuscript_url')), finding['id']
    print(f"Verified {len(current_discovery['entries'])} rendered reviewed findings and frozen evidence links")
    frame.goto(BASE)
    panel = frame.locator('.ra-tp-home')
    assert panel.count() == 1 and panel.is_visible()
    featured = next(row for row in tp['entries'] if row['id'] == tp['featured_id'])
    for part in (featured['id'], featured['title'], featured['metric'], tp['candidate_principle']['name']):
        assert part in panel.inner_text(), part
    panel.locator('a[href$="#'+featured['id'].lower()+'"]').tap()
    frame.wait_for_url('**/wiki/scientific-turning-points/#'+featured['id'].lower())
    group = frame.locator('.ra-crr-grid article')
    assert group.evaluate_all('(a) => a.map(c => c.id.toUpperCase())') == tp['candidate_principle']['turning_points']
    data = frame.locator('#tp-0032 details.ra-phase-data')
    data.locator('summary').tap()
    assert data.locator('table').is_visible()
    rows = data.locator('tbody tr').evaluate_all('(rows) => rows.map(r => Array.from(r.cells, c => c.textContent))')
    assert rows == next(x['contrast_table']['rows'] for x in tp['entries'] if x['id']=='TP-0032')
    print('Checked homepage feature, R29 candidate principle, direct link and phase contrast table')
    frame.goto(BASE+'wiki/scientific-turning-points/')
    frame.locator('.ra-tp-nav a[href="#tp-area-3"]').tap()
    frame.wait_for_url('**/wiki/scientific-turning-points/#tp-area-3')
    cards = frame.locator('article.ra-tp-card')
    assert cards.count() == len(tp['entries'])
    for row in tp['entries']:
        card = frame.locator('article#'+row['id'].lower())
        assert card.count() == 1 and card.is_visible(), row['id']
        for selector, field in [('h3','title'), ('.ra-tp-result','result'), ('.ra-tp-review','independent_review')]:
            part = card.locator(selector)
            assert part.is_visible() and row[field] in part.text_content(), row['id']
        urls = card.locator('.ra-tp-sources a').evaluate_all('(links) => links.map(a => a.href)')
        assert all(s['url'] in urls for s in row['sources']), row['id']
        assert all(url in urls for url in row.get('review_links',[])), row['id']
    assert not problems, problems[:5]
    print(f"Verified {cards.count()} visible turning points, evidence links and review labels")
    frame.locator('article#tp-0028 a[href="../tp-0028/"]').tap()
    frame.wait_for_url('**/wiki/tp-0028/')
    frame.locator('#tp28-lab').wait_for()
    tp28 = next(row for row in tp['entries'] if row['id'] == 'TP-0028')
    assert tp28['independent_review'] in frame.locator('#tp28').inner_text()
    assert all(url in frame.locator('article a').evaluate_all('(links) => links.map(a => a.href)')
               for url in tp28['review_links'])
    for key, a, b in [('aa','19.1754%','0.0000%'), ('r0','4.6366%','14.5388%'),
                      ('r1','1.0122%','18.1632%'), ('bb','0.0000%','19.1754%')]:
        frame.locator('#tp28-'+key).tap()
        assert frame.locator('#tp28-valA').inner_text() == a, key
        assert frame.locator('#tp28-valB').inner_text() == b, key
    assert '17/4032' in frame.locator('#tp28').inner_text()
    assert not problems, problems[:5]
    print('Verified TP-0028 interactive probabilities and counterexample')
    # Announcement metadata and original images must render offline before any publication.
    announcements = json.loads(Path('progress/research_announcements.json').read_text())
    assert json.loads((SITE / 'research-announcements.json').read_text()) == announcements
    frame.goto(BASE)
    latest = announcements['entries'][0]
    frame.get_by_role('link', name='Read the announcement', exact=True).tap()
    frame.wait_for_url('**/wiki/research-announcements/#x-'+latest['post_id'])
    assert frame.locator('#x-'+latest['post_id']).is_visible()
    assert frame.locator('section.ra-announcement').count() == len(announcements['entries'])
    if 'historical_backfill' in announcements:
        frame.goto(BASE)
        frame.get_by_role('link', name='Trace the research story', exact=True).tap()
        frame.wait_for_url('**/wiki/research-announcements/#how-the-research-evolved')
        assert frame.locator('#how-the-research-evolved').is_visible()
        story = announcements['historical_backfill']['narrative']
        chapters = frame.locator('ol.ra-announcement-story li')
        assert chapters.count() == len(story)
        for index, chapter in enumerate(story):
            link = chapters.nth(index).locator('a')
            assert link.is_visible() and link.get_attribute('href') == '#x-'+chapter['post_id']
            assert chapter['why'] in chapters.nth(index).inner_text()
            link.tap()
            frame.wait_for_url('**/wiki/research-announcements/#x-'+chapter['post_id'])
            assert frame.locator('#x-'+chapter['post_id']).is_visible()
    for record in announcements['entries']:
        ident = record['post_id']
        heading = frame.locator('#x-'+ident)
        block = frame.locator('section.ra-announcement[data-post-id="'+ident+'"]')
        assert heading.is_visible() and record['title'] in heading.inner_text(), ident
        assert block.count() == 1 and block.is_visible(), ident
        assert block.locator('time').get_attribute('datetime') == record['published_utc'], ident
        assert record['opening'] in block.inner_text() and record['scope'] in block.inner_text(), ident
        links = block.locator('a').evaluate_all('(links) => links.map(a => a.href)')
        assert record['permalink'] in links and all(x['url'] in links for x in record['evidence']), ident
        assert block.locator('p.ra-announcement-video a').count() == len(record.get('videos', [])), ident
        assert all(x['source_url'] in links for x in record.get('videos', [])), ident
        assert all(x['url'] in links for x in record.get('related_posts', [])), ident
        assert block.locator('figure img').count() == len(record['media']), ident
        for index, media in enumerate(record['media']):
            photo = block.locator('figure img').nth(index)
            photo.scroll_into_view_if_needed()
            assert photo.evaluate('(img) => img.decode().then(() => [img.naturalWidth,img.naturalHeight])') == [media['width'],media['height']], ident
            assert photo.get_attribute('alt') == media['alt'], ident
            assert photo.evaluate('(img) => img.currentSrc') == BASE+media['local_path'], ident
    frame.goto(BASE+'wiki/genesis-pin-research-progress/')
    frame.locator('article.md-content__inner').get_by_role('link',name='Research announcements',exact=True).tap()
    frame.wait_for_url('**/wiki/research-announcements/')
    assert frame.locator('section.ra-announcement').count() == len(announcements['entries'])
    assert not problems, problems[:5]
    print(f"Verified {len(announcements['entries'])} research announcements, UTC timestamps, original links, evidence and locally archived photos")
    browser.close()
