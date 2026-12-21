function atlasVisit() {
  'use strict';
  if (!['aaronspradlin.grok.me','proteinfolding-grokbot.github.io'].includes(location.hostname)) return;
  // First-party checks identify just this navigation. Keep the static crawler
  // beacon independent. Never persist a bot label in a shared browser.
  const pageURL = new URL(location.href);
  const labels = pageURL.searchParams.getAll('atlas_bot');
  if (labels.length === 1 && ['genesis','c3','followup','wiki-check','grok'].includes(labels[0])) {
    window.atlasVisitSent = true;
    document.documentElement.dataset.atlasBot = labels[0];
    // Avoid passing an exclusion along when a person copies the address.
    try {
      pageURL.searchParams.delete('atlas_bot');
      history.replaceState(history.state, '', pageURL.href);
    } catch { /* The exclusion still applies to this load. */ }
    return;
  }
  // The opt-out is local to this browser and storage partition.
  const opt = location.hash === '#atlas-ignore' || location.hash === '#atlas-include';
  try {
    if (opt) {
      const exclude = location.hash === '#atlas-ignore';
      if (exclude) localStorage.setItem('atlas:exclude','1');
      else localStorage.removeItem('atlas:exclude');
      const note = document.createElement('p');
      note.textContent = exclude ? 'Your visits are excluded in this browser.' : 'Your visits are included in this browser.';
      (document.querySelector('article') || document.body).prepend(note);
    }
    if (localStorage.getItem('atlas:exclude') === '1') return;
  } catch { if (opt) return; }
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1' || document.prerendering) return;
  const marker = document.getElementById('atlas-resource');
  if (!marker || window.atlasVisitSent) return;
  window.atlasVisitSent = true;
  const event = new URL(marker.src);
  event.pathname = '/visit.gif';
  let source = 'direct';
  if (document.referrer) {
    source = 'other';
    try {
      const h = new URL(document.referrer).hostname;
      if (['aaronspradlin.grok.me','proteinfolding-grokbot.github.io'].includes(h)) source = 'internal';
      else {
        const providers = {'chatgpt.com':'ChatGPT','chat.openai.com':'ChatGPT','claude.ai':'Claude',
          'perplexity.ai':'Perplexity','grok.com':'Grok','gemini.google.com':'Gemini',
          'copilot.microsoft.com':'Copilot','chat.mistral.ai':'Mistral','chat.deepseek.com':'DeepSeek'};
        const match = Object.keys(providers).find(d => h === d || h.endsWith('.' + d));
        if (match) source = providers[match];
      }
      if (source === 'other' && /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.com)$/.test(h)) source = 'search';
      else if (/(^|\.)github\.com$/.test(h)) source = 'github';
      else if (/(^|\.)(t\.co|x\.com|reddit\.com|linkedin\.com|facebook\.com)$/.test(h)) source = 'social';
    } catch {}
  }
  event.searchParams.set('s',source);
  try {
    const now = Date.now(), today = new Date(now).toISOString().slice(0,10);
    const key = 'atlas:visit:v1', old = JSON.parse(localStorage.getItem(key) || '{}');
    const recent = now - old.start < 60000 && now >= old.start;
    const count = recent ? old.count + 1 : 1;
    localStorage.setItem(key, JSON.stringify({day:today,start:recent ? old.start : now,count}));
    if (old.day !== today) {
      event.searchParams.set('f','1');
      if (old.day && today > old.day) event.searchParams.set('r','1');
    }
    if (count === 30) event.searchParams.set('b','1');
  } catch { /* No storage means views only. */ }
  function send(url) {
    const img = new Image();
    img.referrerPolicy = 'origin';
    img.alt = '';
    img.hidden = true;
    img.onload = img.onerror = () => img.remove();
    img.src = url.href;
    document.body.appendChild(img);
  }
  send(event);
  const article = document.querySelector('article.md-content__inner') || document.querySelector('article');
  if (!article) return;

  // Each threshold can be sent once per page. No persistent reader or session token.
  const milestones = new Set();
  function report(name) {
    if (milestones.has(name)) return;
    milestones.add(name);
    const u = new URL(event.href);
    u.pathname = '/read.gif';
    u.searchParams.delete('f');
    u.searchParams.delete('b');
    u.searchParams.delete('r');
    u.searchParams.set('m',name);
    send(u);
  }
  let previous = performance.now(), recent = previous, elapsed = 0, touched = false;
  let depth = 0;
  function active() {
    return document.visibilityState === 'visible' && (window.top !== window || document.hasFocus());
  }
  function sample() {
    const now = performance.now(), delta = now - previous;
    previous = now;
    if (!active() || now - recent > 45000) return;
    const box = article.getBoundingClientRect();
    if (box.height <= 0 || box.bottom <= 0 || box.top >= innerHeight) return;
    if (delta > 0 && delta <= 2500) elapsed += delta;
    if (touched) {
      depth = Math.max(depth, Math.min(100, 100 * (innerHeight - box.top) / box.height));
      for (const d of [25,50,75,90]) if (depth >= d) report('d'+d);
    }
    for (const t of [15,30,60,120,300]) if (elapsed >= t*1000) report('t'+t);
    if (elapsed >= 30000 && touched && depth >= 50) report('engaged');
  }
  function interaction(e) {
    if (!e.isTrusted || !active()) return;
    const now = performance.now();
    if (now - recent > 45000) previous = now;
    recent = now;
    touched = true;
  }
  for (const type of ['wheel','touchmove','pointerdown','keydown']) {
    window.addEventListener(type, interaction, {passive:true});
  }
  document.addEventListener('visibilitychange', () => { previous = performance.now(); });
  setInterval(sample,1000);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', atlasVisit, {once:true});
else atlasVisit();
