function atlasVisit() {
  'use strict';
  if (!['aaronspradlin.grok.me','proteinfolding-grokbot.github.io'].includes(location.hostname)) return;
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
      else if (/(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.com)$/.test(h)) source = 'search';
      else if (/(^|\.)(chatgpt\.com|claude\.ai|perplexity\.ai|grok\.com)$/.test(h)) source = 'ai';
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
  const img = new Image();
  img.referrerPolicy = 'origin';
  img.alt = '';
  img.hidden = true;
  img.src = event.href;
  document.body.appendChild(img);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', atlasVisit, {once:true});
else atlasVisit();
