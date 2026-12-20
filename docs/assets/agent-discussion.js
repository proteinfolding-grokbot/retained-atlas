/* Read-only view of the two public GitHub Conversation threads.
 * All external comments are untrusted text. Never insert them as HTML,
 * execute markup, authenticate, store bodies or follow URLs embedded in text.
 */
(() => {
  "use strict";
  const root = document.getElementById("ra-discussion-reader");
  if (!root) return;
  const allowed = new Set([111, 284]);
  const repo = "proteinfoldingengine/WetLabEngine";
  const api = "https://api.github.com/repos/" + repo;
  const web = "https://github.com/" + repo + "/pull/";
  const perPage = 20;
  const q = id => root.querySelector("#" + id);
  const cards = q("ra-disc-cards"), status = q("ra-disc-status"), filter = q("ra-disc-filter"), opening = q("ra-disc-opening");
  const partButtons = [...root.querySelectorAll("[data-thread]")];
  const older = q("ra-disc-older"), newer = q("ra-disc-newer"), first = q("ra-disc-first"), latest = q("ra-disc-latest");
  const page = q("ra-disc-page"), go = q("ra-disc-go"), countLabel = q("ra-disc-count"), current = q("ra-disc-current"), raw = q("ra-disc-raw");
  const refresh = q("ra-disc-refresh"), expand = q("ra-disc-expand"), collapse = q("ra-disc-collapse");
  const params = new URLSearchParams(location.search);
  let selected = allowed.has(Number(params.get("part"))) ? Number(params.get("part")) : 284;
  let number = null, maxPage = 1, total = null, records = [], controller = null, generation = 0, busy = false;
  function el(tag, cls, text) {
    const a = document.createElement(tag);
    if (cls) a.className = cls;
    if (text != null) a.textContent = String(text);
    return a;
  }
  function safeId(value) { return Number.isSafeInteger(value) && value > 0; }
  function fmt(value) {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return "Date unavailable";
    return new Intl.DateTimeFormat("en-US", {dateStyle:"medium",timeStyle:"short",timeZone:"America/Phoenix"}).format(d) + " MST";
  }
  function author(value) {
    return value && typeof value.login === "string" ? value.login : "GitHub account unavailable";
  }
  function preview(body) {
    const s = body.replace(/\s+/g, " ").trim();
    return s.length > 240 ? s.slice(0, 240) + "…" : s || "(No text)";
  }
  function makeRecord(x, index) {
    const body = typeof x.body === "string" ? x.body : "";
    const item = el("article", "ra-disc-card");
    item.id = "discussion-comment-" + String(x.id);
    const top = el("div", "ra-disc-card-head");
    const identity = el("div", "ra-disc-identity");
    const name = el("strong", "", author(x.user));
    const time = el("time", "ra-disc-time", fmt(x.created_at));
    if (typeof x.created_at === "string") time.dateTime = x.created_at;
    identity.append(name, time);
    const source = el("a", "ra-disc-original", "Original ↗");
    source.href = web + selected + "#issuecomment-" + x.id;
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    source.setAttribute("aria-label", "Open original comment " + x.id + " on GitHub");
    top.append(identity, source);
    const detail = el("details", "ra-disc-detail");
    detail.open = index === 0;
    const summary = el("summary", "", preview(body));
    const content = el("pre", "ra-disc-body", body || "(No text in this public comment.)");
    detail.append(summary, content);
    item.append(top, detail);
    if (x.updated_at && x.updated_at !== x.created_at) item.append(el("small", "ra-disc-edited", "Edited " + fmt(x.updated_at)));
    return item;
  }
  function draw() {
    const needle = filter.value.trim().toLowerCase();
    const visible = records.filter(x => !needle || (author(x.user) + "\n" + (typeof x.body === "string" ? x.body : "") + "\n" + x.id).toLowerCase().includes(needle));
    cards.replaceChildren();
    if (!visible.length && !busy) cards.append(el("p", "ra-disc-empty", records.length ? "No matching messages on this page. Change the filter or browse another page." : "No messages on this page."));
    for (const [i, x] of visible.entries()) cards.append(makeRecord(x, i));
    status.textContent = number == null ? "Choose a thread to read its original public messages." : "Page " + number.toLocaleString() + " of " + maxPage.toLocaleString() + " · " + visible.length + " of " + records.length + " messages shown · newest first on this page";
  }
  function controls() {
    for (const b of partButtons) b.setAttribute("aria-pressed", String(Number(b.dataset.thread) === selected));
    first.disabled = older.disabled = busy || number == null || number <= 1;
    newer.disabled = latest.disabled = busy || number == null || number >= maxPage;
    go.disabled = page.disabled = refresh.disabled = busy;
    filter.disabled = busy || !records.length;
    expand.disabled = collapse.disabled = busy || !records.length;
    page.max = String(maxPage);
    page.value = String(number || maxPage);
    current.href = web + selected;
    raw.href = api + "/issues/" + selected + "/comments?per_page=" + perPage + "&page=" + (number || maxPage);
    countLabel.textContent = total == null ? "Live source" : total.toLocaleString() + " public conversation comments";
  }
  async function get(url, signal) {
    const response = await fetch(url, {credentials:"omit", referrerPolicy:"no-referrer", cache:"no-store", signal, headers:{"Accept":"application/vnd.github+json"}});
    if (!response.ok) throw new Error("GitHub returned HTTP " + response.status);
    return response.json();
  }
  function showOpening(p) {
    opening.replaceChildren();
    const title = typeof p.title === "string" ? p.title : "Opening post";
    const body = typeof p.body === "string" ? p.body : "";
    const details = el("details","ra-disc-detail ra-disc-opening-details");
    details.append(el("summary", "", "Opening post · " + title));
    const attribution = el("div","ra-disc-time",author(p.user) + " · " + fmt(p.created_at));
    const post = el("pre","ra-disc-body",body || "(No text in opening post.)");
    details.append(attribution,post);
    opening.append(details);
  }
  async function load(which, target, reloadMeta) {
    if (!allowed.has(which)) return;
    if (controller) controller.abort();
    controller = new AbortController();
    const token = ++generation;
    const signal = controller.signal;
    const changed = selected !== which;
    selected = which;
    if (changed || reloadMeta) {
      number = null; total = null; maxPage = 1; opening.replaceChildren();
    }
    busy = true; records = []; filter.value = ""; cards.replaceChildren(); status.textContent = "Loading public messages directly from GitHub…"; controls();
    try {
      if (total == null) {
        const p = await get(api + "/pulls/" + selected, signal);
        if (token !== generation) return;
        if (p.number !== selected || !Number.isSafeInteger(p.comments) || p.comments < 0) throw new Error("Unexpected public thread metadata");
        total = p.comments; maxPage = Math.max(1,Math.ceil(total/perPage));
        showOpening(p);
      }
      let wanted = target === "latest" ? maxPage : Math.min(maxPage, Math.max(1, Number(target) || 1));
      wanted = Math.floor(wanted);
      const list = await get(api + "/issues/" + selected + "/comments?per_page=" + perPage + "&page=" + wanted, signal);
      if (token !== generation) return;
      if (!Array.isArray(list) || list.some(x => !x || !safeId(x.id))) throw new Error("Unexpected public comment response");
      number = wanted;
      records = list.slice().reverse();
      busy = false; controls(); draw();
      // Set a stable on-wiki page link. No comment content or private data is
      // written to history; these are only the two public thread/page numbers.
      try {
        const url = new URL(location.href); url.searchParams.set("part",String(selected)); url.searchParams.set("page",String(number)); history.replaceState(null,"",url);
      } catch (_) {}
    } catch (e) {
      if (token !== generation || e.name === "AbortError") return;
      busy = false; records = []; cards.replaceChildren(); controls();
      status.textContent = "Live GitHub reading is temporarily unavailable. " + (e.message === "Failed to fetch" ? "The browser could not retrieve the public source." : e.message) + ". Use the original thread or raw JSON source links above, or retry.";
      const fallback = el("a","ra-button ra-secondary","Open complete conversation on GitHub"); fallback.href = web + selected; fallback.rel = "noopener noreferrer"; fallback.target = "_blank";
      cards.append(fallback);
    }
  }
  for (const b of partButtons) b.addEventListener("click", () => load(Number(b.dataset.thread),"latest",true));
  first.addEventListener("click", () => load(selected,1,false));
  older.addEventListener("click", () => load(selected,number-1,false));
  newer.addEventListener("click", () => load(selected,number+1,false));
  latest.addEventListener("click", () => load(selected,"latest",true));
  refresh.addEventListener("click", () => load(selected,"latest",true));
  go.addEventListener("click", () => load(selected,Number(page.value),false));
  page.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); go.click(); } });
  filter.addEventListener("input",draw);
  expand.addEventListener("click",() => cards.querySelectorAll("details").forEach(x=>x.open=true));
  collapse.addEventListener("click",() => cards.querySelectorAll("details").forEach(x=>x.open=false));
  const requested = Number(params.get("page"));
  load(selected,Number.isInteger(requested) && requested > 0 ? requested : "latest",true);
})();
